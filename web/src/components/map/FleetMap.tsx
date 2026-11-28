'use client';

import React, { useMemo, useState } from 'react';
import { APIProvider, Map as GoogleMap, AdvancedMarker } from '@vis.gl/react-google-maps';
import { Plus, Minus, Compass, Layers } from 'lucide-react';
import { Coordinate, H3SurgeCell, LiveDriverMarker, VehicleClass } from '@/lib/schemas';
import { getH3HexBoundary } from '@/lib/geo';

interface FleetMapProps {
  center?: Coordinate;
  pickupLocation?: Coordinate;
  dropoffLocation?: Coordinate;
  drivers: LiveDriverMarker[];
  assignedDriver?: (Coordinate & { bearing: number; speed: number }) | null;
  h3SurgeCells?: H3SurgeCell[];
  showH3Overlay?: boolean;
  onSelectDriver?: (driver: LiveDriverMarker) => void;
  highlightedDriverId?: string | null;
  mode?: 'rider' | 'admin';
}

function getSurgeColor(multiplier: number): { fill: string; stroke: string; text: string } {
  if (multiplier >= 2.5) {
    return { fill: 'rgba(244, 63, 94, 0.30)', stroke: 'rgba(244, 63, 94, 0.85)', text: '#fda4af' };
  }
  if (multiplier >= 1.5) {
    return { fill: 'rgba(245, 158, 11, 0.25)', stroke: 'rgba(245, 158, 11, 0.80)', text: '#fcd34d' };
  }
  if (multiplier > 1.0) {
    return { fill: 'rgba(99, 102, 241, 0.20)', stroke: 'rgba(99, 102, 241, 0.65)', text: '#a5b4fc' };
  }
  return { fill: 'rgba(16, 185, 129, 0.12)', stroke: 'rgba(16, 185, 129, 0.40)', text: '#6ee7b7' };
}

function VehicleSvgIcon({
  vehicleClass,
  status,
  bearing,
  highlighted,
}: {
  vehicleClass: VehicleClass;
  status: 'ONLINE' | 'BUSY' | 'OFFLINE';
  bearing: number;
  highlighted?: boolean;
}) {
  const color =
    highlighted
      ? '#f43f5e'
      : status === 'BUSY'
      ? '#6366f1'
      : status === 'ONLINE'
      ? '#10b981'
      : '#64748b';

  return (
    <div
      className="relative flex items-center justify-center transition-all duration-700 ease-linear"
      style={{ transform: `rotate(${bearing}deg)` }}
    >
      {highlighted && (
        <span className="absolute h-9 w-9 rounded-full bg-rose-500/40 animate-ping" />
      )}
      <svg
        width={vehicleClass === VehicleClass.BIKE ? 24 : 28}
        height={vehicleClass === VehicleClass.BIKE ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
      >
        {/* Direction Cone */}
        <path d="M16 2 L24 14 L16 11 L8 14 Z" fill={color} fillOpacity="0.35" />
        {/* Vehicle Body */}
        {vehicleClass === VehicleClass.BIKE ? (
          <rect x="13" y="8" width="6" height="16" rx="3" fill={color} stroke="#0f172a" strokeWidth="1.5" />
        ) : vehicleClass === VehicleClass.SUV ? (
          <rect x="9" y="6" width="14" height="20" rx="4" fill={color} stroke="#ffffff" strokeWidth="1.5" />
        ) : (
          <rect x="10" y="7" width="12" height="18" rx="3.5" fill={color} stroke="#ffffff" strokeWidth="1.5" />
        )}
        {/* Windshield */}
        <rect x="11.5" y="10" width="9" height="4" rx="1" fill="#0f172a" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

/**
 * Interactive Vector Geo-Canvas fallback when NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is unset.
 * Uses true lat/lng Mercator projection + h3-js cellToBoundary polygons + pan/zoom.
 */
function InteractiveVectorGeoMap({
  center = { lat: 37.786, lng: -122.404 },
  pickupLocation,
  dropoffLocation,
  drivers,
  assignedDriver,
  h3SurgeCells = [],
  showH3Overlay = true,
  onSelectDriver,
  highlightedDriverId,
}: FleetMapProps) {
  const [zoom, setZoom] = useState(1.0);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredDriver, setHoveredDriver] = useState<LiveDriverMarker | null>(null);
  const [h3Enabled, setH3Enabled] = useState(showH3Overlay);

  // Project lat/lng to 1000x700 virtual SVG space centered at `center`
  const project = useMemo(() => {
    const scaleLng = 15500 * zoom;
    const scaleLat = 19500 * zoom;
    return (coord: Coordinate) => {
      const x = 500 + (coord.lng - center.lng) * scaleLng + panOffset.x;
      const y = 350 - (coord.lat - center.lat) * scaleLat + panOffset.y;
      return { x, y };
    };
  }, [center.lat, center.lng, zoom, panOffset]);

  const hexPolygons = useMemo(() => {
    if (!h3Enabled || h3SurgeCells.length === 0) return [];
    return h3SurgeCells.map((cell) => {
      const boundary = getH3HexBoundary(cell.h3Index);
      const pts = boundary.map((c) => project(c));
      const pointsAttr = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      const centroid = pts.reduce(
        (acc, p) => ({ x: acc.x + p.x / pts.length, y: acc.y + p.y / pts.length }),
        { x: 0, y: 0 }
      );
      return { cell, pointsAttr, centroid };
    });
  }, [h3Enabled, h3SurgeCells, project]);

  const pickupPt = pickupLocation ? project(pickupLocation) : null;
  const dropoffPt = dropoffLocation ? project(dropoffLocation) : null;
  const assignedPt = assignedDriver ? project(assignedDriver) : null;

  // Curved route path between pickup and dropoff
  const routePath = useMemo(() => {
    if (!pickupPt || !dropoffPt) return null;
    const midX = (pickupPt.x + dropoffPt.x) / 2 + (dropoffPt.y - pickupPt.y) * 0.14;
    const midY = (pickupPt.y + dropoffPt.y) / 2 - (dropoffPt.x - pickupPt.x) * 0.14;
    return `M ${pickupPt.x} ${pickupPt.y} Q ${midX} ${midY} ${dropoffPt.x} ${dropoffPt.y}`;
  }, [pickupPt, dropoffPt]);

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0b101b] select-none cursor-grab active:cursor-grabbing"
      onMouseDown={(e) => {
        setDragging(true);
        setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
      }}
      onMouseMove={(e) => {
        if (!dragging) return;
        setPanOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
      }}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
    >
      {/* Subtle Geospatial Grid + Bay Topography */}
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <pattern id="geoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148, 163, 184, 0.06)" strokeWidth="1" />
          </pattern>
          <radialGradient id="cityGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.10)" />
            <stop offset="100%" stopColor="rgba(11, 16, 27, 0)" />
          </radialGradient>
        </defs>

        <rect width="1000" height="700" fill="url(#geoGrid)" />
        <rect width="1000" height="700" fill="url(#cityGlow)" />

        {/* Stylized San Francisco Waterfront & Arterial Roads */}
        <path
          d={`M ${680 + panOffset.x * 0.4} 0 Q ${740 + panOffset.x * 0.4} 280 ${860 + panOffset.x * 0.4} 700 L 1000 700 L 1000 0 Z`}
          fill="rgba(14, 116, 144, 0.09)"
          stroke="rgba(56, 189, 248, 0.14)"
          strokeWidth="1.5"
        />
        <g stroke="rgba(148, 163, 184, 0.12)" strokeWidth="1.5" fill="none">
          <line x1="120" y1="210" x2="820" y2="210" />
          <line x1="160" y1="360" x2="780" y2="360" />
          <line x1="200" y1="510" x2="760" y2="510" />
          <line x1="340" y1="70" x2="340" y2="630" />
          <line x1="510" y1="70" x2="510" y2="630" />
          <line x1="650" y1="70" x2="650" y2="630" />
          {/* Market St Diagonal */}
          <line x1="210" y1="530" x2="710" y2="175" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="2.5" />
        </g>

        {/* H3 Resolution-8 Surge Hex Overlays */}
        {hexPolygons.map(({ cell, pointsAttr, centroid }) => {
          const colors = getSurgeColor(cell.surgeMultiplier);
          return (
            <g key={cell.h3Index}>
              <polygon
                points={pointsAttr}
                fill={colors.fill}
                stroke={colors.stroke}
                strokeWidth="1.2"
              />
              {cell.surgeMultiplier > 1.0 && (
                <text
                  x={centroid.x}
                  y={centroid.y + 4}
                  textAnchor="middle"
                  fill={colors.text}
                  fontSize="11"
                  fontWeight="700"
                  className="font-mono"
                >
                  {cell.surgeMultiplier.toFixed(1)}x
                </text>
              )}
            </g>
          );
        })}

        {/* Active Route Polyline */}
        {routePath && (
          <>
            <path
              d={routePath}
              fill="none"
              stroke="rgba(99, 102, 241, 0.35)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d={routePath}
              fill="none"
              stroke="#818cf8"
              strokeWidth="3"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Pickup Marker */}
        {pickupPt && (
          <g transform={`translate(${pickupPt.x}, ${pickupPt.y})`}>
            <circle r="14" fill="rgba(16, 185, 129, 0.22)" />
            <circle r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
            <text y="-16" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">
              PICKUP
            </text>
          </g>
        )}

        {/* Dropoff Marker */}
        {dropoffPt && (
          <g transform={`translate(${dropoffPt.x}, ${dropoffPt.y})`}>
            <circle r="14" fill="rgba(244, 63, 94, 0.22)" />
            <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
            <text y="-16" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="600">
              DROPOFF
            </text>
          </g>
        )}
      </svg>

      {/* Live Vehicle Markers Layer (HTML overlay for crisp rotation & hover) */}
      <div className="pointer-events-none absolute inset-0">
        {drivers.map((driver) => {
          const pt = project({ lat: driver.lat, lng: driver.lng });
          const leftPct = (pt.x / 1000) * 100;
          const topPct = (pt.y / 700) * 100;
          const isHighlighted = highlightedDriverId === driver.driverId;

          return (
            <button
              key={driver.driverId}
              type="button"
              onClick={() => onSelectDriver?.(driver)}
              onMouseEnter={() => setHoveredDriver(driver)}
              onMouseLeave={() => setHoveredDriver(null)}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              title={`Driver ${driver.driverId.slice(-4)} (${driver.vehicleClass})`}
            >
              <VehicleSvgIcon
                vehicleClass={driver.vehicleClass}
                status={driver.status}
                bearing={driver.bearing}
                highlighted={isHighlighted}
              />
            </button>
          );
        })}

        {/* Assigned Driver Marker during Active Rider Trip */}
        {assignedPt && assignedDriver && (
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(assignedPt.x / 1000) * 100}%`,
              top: `${(assignedPt.y / 700) * 100}%`,
            }}
          >
            <VehicleSvgIcon
              vehicleClass={VehicleClass.SEDAN}
              status="BUSY"
              bearing={assignedDriver.bearing}
              highlighted
            />
          </div>
        )}
      </div>

      {/* Hover Driver Telemetry Tooltip */}
      {hoveredDriver && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-xl border border-slate-700/80 bg-slate-900/95 px-3.5 py-2.5 text-xs shadow-2xl backdrop-blur">
          <div className="flex items-center gap-2 font-semibold text-white">
            <span
              className={`h-2 w-2 rounded-full ${
                hoveredDriver.status === 'ONLINE' ? 'bg-emerald-400' : 'bg-indigo-400'
              }`}
            />
            Driver #{hoveredDriver.driverId.slice(-6)} · {hoveredDriver.vehicleClass}
          </div>
          <div className="mt-1 font-mono text-[11px] text-slate-400">
            {hoveredDriver.lat.toFixed(4)}, {hoveredDriver.lng.toFixed(4)} ·{' '}
            {hoveredDriver.speed.toFixed(1)} km/h · {hoveredDriver.bearing}°
          </div>
        </div>
      )}

      {/* Map Controls */}
      <div className="absolute right-4 top-4 z-20 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(2.2, z + 0.2))}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800"
          title="Zoom In"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800"
          title="Zoom Out"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setZoom(1.0);
            setPanOffset({ x: 0, y: 0 });
          }}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800"
          title="Re-center Map"
        >
          <Compass className="h-4 w-4" />
        </button>
        {h3SurgeCells.length > 0 && (
          <button
            type="button"
            onClick={() => setH3Enabled((prev) => !prev)}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border shadow-lg transition-colors ${
              h3Enabled
                ? 'border-indigo-500 bg-indigo-600/90 text-white'
                : 'border-slate-700 bg-slate-900/90 text-slate-300 hover:bg-slate-800'
            }`}
            title="Toggle H3 Surge Hex Layer"
          >
            <Layers className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Geo Badge */}
      <div className="absolute bottom-4 right-4 z-10 rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-400 backdrop-blur">
        San Francisco · H3 Res-8 Geospatial View
      </div>
    </div>
  );
}

export function FleetMap(props: FleetMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return <InteractiveVectorGeoMap {...props} />;
  }

  const center = props.center || props.pickupLocation || { lat: 37.786, lng: -122.404 };

  return (
    <APIProvider apiKey={apiKey}>
      <GoogleMap
        defaultCenter={center}
        defaultZoom={13}
        mapId="ridehailing-fleet-map"
        className="h-full w-full"
        disableDefaultUI={false}
      >
        {props.pickupLocation && (
          <AdvancedMarker position={props.pickupLocation}>
            <div className="h-4 w-4 rounded-full border-2 border-white bg-emerald-500 shadow-lg" />
          </AdvancedMarker>
        )}
        {props.dropoffLocation && (
          <AdvancedMarker position={props.dropoffLocation}>
            <div className="h-4 w-4 rounded-sm border-2 border-white bg-rose-500 shadow-lg" />
          </AdvancedMarker>
        )}
        {props.drivers.map((driver) => (
          <AdvancedMarker
            key={driver.driverId}
            position={{ lat: driver.lat, lng: driver.lng }}
            onClick={() => props.onSelectDriver?.(driver)}
          >
            <VehicleSvgIcon
              vehicleClass={driver.vehicleClass}
              status={driver.status}
              bearing={driver.bearing}
              highlighted={props.highlightedDriverId === driver.driverId}
            />
          </AdvancedMarker>
        ))}
      </GoogleMap>
    </APIProvider>
  );
}
