'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type * as LeafletNS from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Polyline,
} from '@vis.gl/react-google-maps';
import { Plus, Minus, Compass, Layers, MapPin, Loader2, Map as MapIcon, Globe } from 'lucide-react';
import { Coordinate, H3SurgeCell, LiveDriverMarker, VehicleClass } from '@/lib/schemas';
import { getH3HexBoundary } from '@/lib/geo';

interface FleetMapProps {
  center?: Coordinate;
  defaultZoom?: number;
  pickupLocation?: Coordinate;
  dropoffLocation?: Coordinate;
  routeCoordinates?: Coordinate[];
  drivers: LiveDriverMarker[];
  assignedDriver?: (Coordinate & { bearing: number; speed: number }) | null;
  h3SurgeCells?: H3SurgeCell[];
  showH3Overlay?: boolean;
  onSelectDriver?: (driver: LiveDriverMarker) => void;
  highlightedDriverId?: string | null;
  mode?: 'rider' | 'admin';
  onMapClick?: (coord: Coordinate) => void;
  onRegionChangeComplete?: (center: Coordinate) => void;
  pinMode?: 'pickup' | 'dropoff';
  onPinModeChange?: (mode: 'pickup' | 'dropoff') => void;
  isReverseGeocoding?: boolean;
}

function getSurgeColor(multiplier: number): {
  fill: string;
  fillOpacity: number;
  stroke: string;
  text: string;
} {
  if (multiplier >= 2.5) {
    return { fill: '#f43f5e', fillOpacity: 0.3, stroke: '#f43f5e', text: '#fda4af' };
  }
  if (multiplier >= 1.5) {
    return { fill: '#f59e0b', fillOpacity: 0.25, stroke: '#f59e0b', text: '#fcd34d' };
  }
  if (multiplier > 1.0) {
    return { fill: '#6366f1', fillOpacity: 0.2, stroke: '#6366f1', text: '#a5b4fc' };
  }
  return { fill: '#10b981', fillOpacity: 0.12, stroke: '#10b981', text: '#6ee7b7' };
}

function getVehicleColor(status: 'ONLINE' | 'BUSY' | 'OFFLINE', highlighted?: boolean): string {
  if (highlighted) return '#f43f5e';
  if (status === 'BUSY') return '#6366f1';
  if (status === 'ONLINE') return '#10b981';
  return '#64748b';
}

type MapTileStyle = 'street' | 'satellite';

const TILE_LAYERS: Record<
  MapTileStyle,
  { url: string; attribution: string; maxZoom: number; label: string }
> = {
  street: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
    label: 'OpenStreetMap',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19,
    label: 'Esri Satellite',
  },
};

function buildVehicleSvgMarkup(
  vehicleClass: VehicleClass,
  status: 'ONLINE' | 'BUSY' | 'OFFLINE',
  bearing: number,
  highlighted?: boolean
): string {
  const color = getVehicleColor(status, highlighted);
  const size = vehicleClass === VehicleClass.BIKE ? 26 : 30;
  const bodyMarkup =
    vehicleClass === VehicleClass.BIKE
      ? `<rect x="13" y="8" width="6" height="16" rx="3" fill="${color}" stroke="#ffffff" stroke-width="1.75" />`
      : vehicleClass === VehicleClass.SUV
      ? `<rect x="9" y="6" width="14" height="20" rx="4" fill="${color}" stroke="#ffffff" stroke-width="1.75" />`
      : `<rect x="10" y="7" width="12" height="18" rx="3.5" fill="${color}" stroke="#ffffff" stroke-width="1.75" />`;

  const pingMarkup = highlighted
    ? `<span class="absolute h-10 w-10 rounded-full bg-rose-500/45 animate-ping"></span>`
    : '';

  return `
    <div class="relative flex items-center justify-center" style="width: 38px; height: 38px; transform: rotate(${bearing}deg); transition: transform 0.6s linear;">
      ${pingMarkup}
      <svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="filter: drop-shadow(0 2px 5px rgba(0,0,0,0.85)) drop-shadow(0 0 2px rgba(15,23,42,0.9));">
        <path d="M16 2 L24 14 L16 11 L8 14 Z" fill="${color}" fill-opacity="0.45" stroke="#ffffff" stroke-opacity="0.7" stroke-width="0.75" />
        ${bodyMarkup}
        <rect x="11.5" y="10" width="9" height="4" rx="1" fill="#0f172a" fill-opacity="0.9" />
      </svg>
    </div>
  `;
}

function buildPinMarkup(kind: 'pickup' | 'dropoff'): string {
  if (kind === 'pickup') {
    return `
      <div class="relative flex flex-col items-center" style="transform: translate(-50%, -50%);">
        <span style="position:absolute; top:-22px; white-space:nowrap; font-size:10px; font-weight:700; letter-spacing:0.04em; color:#6ee7b7; background:rgba(15,23,42,0.92); border:1px solid rgba(16,185,129,0.7); border-radius:6px; padding:1px 6px; box-shadow:0 3px 10px rgba(0,0,0,0.65);">PICKUP</span>
        <div style="display:flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:9999px; background:rgba(16,185,129,0.28); box-shadow:0 2px 8px rgba(0,0,0,0.45);">
          <div style="width:15px; height:15px; border-radius:9999px; background:#10b981; border:2.5px solid #ffffff; box-shadow:0 2px 8px rgba(0,0,0,0.75);"></div>
        </div>
      </div>
    `;
  }

  return `
    <div class="relative flex flex-col items-center" style="transform: translate(-50%, -50%);">
      <span style="position:absolute; top:-22px; white-space:nowrap; font-size:10px; font-weight:700; letter-spacing:0.04em; color:#fda4af; background:rgba(15,23,42,0.92); border:1px solid rgba(244,63,94,0.7); border-radius:6px; padding:1px 6px; box-shadow:0 3px 10px rgba(0,0,0,0.65);">DROPOFF</span>
      <div style="display:flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:9999px; background:rgba(244,63,94,0.28); box-shadow:0 2px 8px rgba(0,0,0,0.45);">
        <div style="width:14px; height:14px; border-radius:3px; background:#f43f5e; border:2.5px solid #ffffff; box-shadow:0 2px 8px rgba(0,0,0,0.75);"></div>
      </div>
    </div>
  `;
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
  const color = getVehicleColor(status, highlighted);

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
          <rect x="13" y="8" width="6" height="16" rx="3" fill={color} stroke="#ffffff" strokeWidth="1.75" />
        ) : vehicleClass === VehicleClass.SUV ? (
          <rect x="9" y="6" width="14" height="20" rx="4" fill={color} stroke="#ffffff" strokeWidth="1.75" />
        ) : (
          <rect x="10" y="7" width="12" height="18" rx="3.5" fill={color} stroke="#ffffff" strokeWidth="1.75" />
        )}
        {/* Windshield */}
        <rect x="11.5" y="10" width="9" height="4" rx="1" fill="#0f172a" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

function PinDropOverlay({
  pinMode,
  onPinModeChange,
  isReverseGeocoding,
}: {
  pinMode: 'pickup' | 'dropoff';
  onPinModeChange?: (mode: 'pickup' | 'dropoff') => void;
  isReverseGeocoding?: boolean;
}) {
  return (
    <div
      data-map-control="true"
      className="absolute left-4 top-4 z-[1000] flex flex-wrap items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 p-1.5 text-xs shadow-xl backdrop-blur"
    >
      <span className="flex items-center gap-1.5 px-2 text-[11px] font-medium text-slate-300">
        <MapPin className="h-3.5 w-3.5 text-indigo-400" />
        Click map to pin:
      </span>
      <button
        type="button"
        onClick={() => onPinModeChange?.('pickup')}
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
          pinMode === 'pickup'
            ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/50'
            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Pickup
      </button>
      <button
        type="button"
        onClick={() => onPinModeChange?.('dropoff')}
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
          pinMode === 'dropoff'
            ? 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/50'
            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
        }`}
      >
        <span className="h-2 w-2 rounded-sm bg-rose-400" />
        Dropoff
      </button>
      {isReverseGeocoding && (
        <span className="flex items-center gap-1 px-2 text-[11px] text-indigo-300">
          <Loader2 className="h-3 w-3 animate-spin" />
          Resolving...
        </span>
      )}
    </div>
  );
}

/**
 * Interactive Leaflet tile map fallback when NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is unset.
 * Supports full-color OpenStreetMap street tiles and Esri World Imagery satellite tiles.
 */
function OpenStreetMapTileMap({
  center = { lat: 12.3712, lng: 78.0067 },
  defaultZoom,
  pickupLocation,
  dropoffLocation,
  routeCoordinates,
  drivers,
  assignedDriver,
  h3SurgeCells = [],
  showH3Overlay = true,
  onSelectDriver,
  highlightedDriverId,
  mode,
  onMapClick,
  onRegionChangeComplete,
  pinMode = 'pickup',
  onPinModeChange,
  isReverseGeocoding = false,
}: FleetMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const tileLayerRef = useRef<LeafletNS.TileLayer | null>(null);
  const h3LayerRef = useRef<LeafletNS.LayerGroup | null>(null);
  const routeLayerRef = useRef<LeafletNS.LayerGroup | null>(null);
  const pinsLayerRef = useRef<LeafletNS.LayerGroup | null>(null);
  const driversLayerRef = useRef<LeafletNS.LayerGroup | null>(null);
  const driverMarkersRef = useRef<Map<string, LeafletNS.Marker>>(new Map());
  const assignedMarkerRef = useRef<LeafletNS.Marker | null>(null);

  const onMapClickRef = useRef(onMapClick);
  const onRegionChangeCompleteRef = useRef(onRegionChangeComplete);
  const onSelectDriverRef = useRef(onSelectDriver);
  const isProgrammaticMoveRef = useRef(false);
  const resolvedZoom = defaultZoom ?? (mode === 'admin' ? 11 : 13);
  const initialCenterRef = useRef(center);
  const resolvedZoomRef = useRef(resolvedZoom);
  const lastFittedKeyRef = useRef<string>('');

  const [mapReady, setMapReady] = useState(false);
  const [tileStyle, setTileStyle] = useState<MapTileStyle>('street');
  const [hoveredDriver, setHoveredDriver] = useState<LiveDriverMarker | null>(null);
  const [h3Enabled, setH3Enabled] = useState(showH3Overlay);

  useEffect(() => {
    onMapClickRef.current = onMapClick;
  }, [onMapClick]);

  useEffect(() => {
    onRegionChangeCompleteRef.current = onRegionChangeComplete;
  }, [onRegionChangeComplete]);

  useEffect(() => {
    onSelectDriverRef.current = onSelectDriver;
  }, [onSelectDriver]);

  const snappedRouteCoordinates = useMemo(() => {
    if (!routeCoordinates || routeCoordinates.length < 2) return null;
    return [
      ...(pickupLocation ? [pickupLocation] : []),
      ...routeCoordinates,
      ...(dropoffLocation ? [dropoffLocation] : []),
    ];
  }, [routeCoordinates, pickupLocation, dropoffLocation]);

  // Initialize Leaflet map client-side
  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;

    const init = async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !containerRef.current) return;

      leafletRef.current = L;

      const map = L.map(containerRef.current, {
        center: [initialCenterRef.current.lat, initialCenterRef.current.lng],
        zoom: resolvedZoomRef.current,
        zoomControl: false,
        attributionControl: true,
      });

      h3LayerRef.current = L.layerGroup().addTo(map);
      routeLayerRef.current = L.layerGroup().addTo(map);
      pinsLayerRef.current = L.layerGroup().addTo(map);
      driversLayerRef.current = L.layerGroup().addTo(map);

      map.on('click', (e: LeafletNS.LeafletMouseEvent) => {
        onMapClickRef.current?.({
          lat: e.latlng.lat,
          lng: e.latlng.lng,
        });
      });

      map.on('moveend', () => {
        if (isProgrammaticMoveRef.current) {
          isProgrammaticMoveRef.current = false;
          return;
        }
        const c = map.getCenter();
        onRegionChangeCompleteRef.current?.({
          lat: c.lat,
          lng: c.lng,
        });
      });

      mapRef.current = map;
      setMapReady(true);
    };

    void init();

    return () => {
      cancelled = true;
      setMapReady(false);
      driverMarkersRef.current.clear();
      assignedMarkerRef.current = null;
      tileLayerRef.current = null;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      leafletRef.current = null;
      h3LayerRef.current = null;
      routeLayerRef.current = null;
      pinsLayerRef.current = null;
      driversLayerRef.current = null;
    };
  }, []);

  // Sync active Street / Satellite tile layer
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!mapReady || !L || !map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    const cfg = TILE_LAYERS[tileStyle];
    const nextLayer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);
    nextLayer.bringToBack();
    tileLayerRef.current = nextLayer;
  }, [mapReady, tileStyle]);

  const fitMapToBounds = useCallback(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map) return;

    if (pickupLocation && dropoffLocation) {
      const samePoint =
        Math.abs(pickupLocation.lat - dropoffLocation.lat) < 1e-5 &&
        Math.abs(pickupLocation.lng - dropoffLocation.lng) < 1e-5;

      if (samePoint) {
        isProgrammaticMoveRef.current = true;
        map.setView([pickupLocation.lat, pickupLocation.lng], 15, { animate: true });
        return;
      }

      const points: [number, number][] = snappedRouteCoordinates
        ? snappedRouteCoordinates.map((c) => [c.lat, c.lng])
        : [
            [pickupLocation.lat, pickupLocation.lng],
            [dropoffLocation.lat, dropoffLocation.lng],
          ];

      const bounds = L.latLngBounds(points);
      if (bounds.isValid()) {
        isProgrammaticMoveRef.current = true;
        map.fitBounds(bounds, { padding: [64, 64], maxZoom: 16, animate: true });
      }
      return;
    }

    if (pickupLocation) {
      isProgrammaticMoveRef.current = true;
      map.setView([pickupLocation.lat, pickupLocation.lng], 14, { animate: true });
      return;
    }

    if (dropoffLocation) {
      isProgrammaticMoveRef.current = true;
      map.setView([dropoffLocation.lat, dropoffLocation.lng], 14, { animate: true });
      return;
    }

    isProgrammaticMoveRef.current = true;
    map.setView([center.lat, center.lng], resolvedZoomRef.current, { animate: true });
  }, [pickupLocation, dropoffLocation, snappedRouteCoordinates, center.lat, center.lng]);

  // Auto-fit bounds whenever pickup/dropoff or route endpoints update
  useEffect(() => {
    if (!mapReady) return;
    const routeTag = snappedRouteCoordinates ? `r:${snappedRouteCoordinates.length}` : 'r:0';
    const key = pickupLocation || dropoffLocation
      ? `${pickupLocation?.lat.toFixed(5) ?? ''},${pickupLocation?.lng.toFixed(5) ?? ''}|${dropoffLocation?.lat.toFixed(5) ?? ''},${dropoffLocation?.lng.toFixed(5) ?? ''}|${routeTag}`
      : `c:${center.lat.toFixed(5)},${center.lng.toFixed(5)}`;

    if (lastFittedKeyRef.current !== key) {
      lastFittedKeyRef.current = key;
      fitMapToBounds();
    }
  }, [mapReady, pickupLocation, dropoffLocation, snappedRouteCoordinates, center.lat, center.lng, fitMapToBounds]);

  // Sync H3 Surge Hex Overlays
  useEffect(() => {
    const L = leafletRef.current;
    const layer = h3LayerRef.current;
    if (!mapReady || !L || !layer) return;

    layer.clearLayers();
    if (!h3Enabled || h3SurgeCells.length === 0) return;

    for (const cell of h3SurgeCells) {
      const boundary = getH3HexBoundary(cell.h3Index);
      if (boundary.length === 0) continue;

      const colors = getSurgeColor(cell.surgeMultiplier);
      const latLngs = boundary.map((c) => [c.lat, c.lng] as [number, number]);

      L.polygon(latLngs, {
        color: colors.stroke,
        weight: 1.5,
        opacity: 0.85,
        fillColor: colors.fill,
        fillOpacity: colors.fillOpacity,
        interactive: false,
      }).addTo(layer);

      if (cell.surgeMultiplier > 1.0) {
        const centroid = boundary.reduce(
          (acc, c) => ({
            lat: acc.lat + c.lat / boundary.length,
            lng: acc.lng + c.lng / boundary.length,
          }),
          { lat: 0, lng: 0 }
        );

        L.marker([centroid.lat, centroid.lng], {
          interactive: false,
          icon: L.divIcon({
            className: 'leaflet-div-icon',
            iconSize: [48, 22],
            iconAnchor: [24, 11],
            html: `<div style="text-align:center; font-family:ui-monospace,monospace; font-size:11px; font-weight:700; color:${colors.text}; background:rgba(15,23,42,0.78); border-radius:4px; padding:1px 4px; text-shadow:0 1px 3px rgba(0,0,0,0.95);">${cell.surgeMultiplier.toFixed(1)}x</div>`,
          }),
        }).addTo(layer);
      }
    }
  }, [mapReady, h3Enabled, h3SurgeCells]);

  // Sync OSRM Route Polyline with crisp white casing for daylight & satellite contrast
  useEffect(() => {
    const L = leafletRef.current;
    const layer = routeLayerRef.current;
    if (!mapReady || !L || !layer) return;

    layer.clearLayers();

    if (snappedRouteCoordinates && snappedRouteCoordinates.length >= 2) {
      const latLngs = snappedRouteCoordinates.map((c) => [c.lat, c.lng] as [number, number]);
      L.polyline(latLngs, {
        color: '#ffffff',
        weight: 8,
        opacity: 0.9,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false,
      }).addTo(layer);

      L.polyline(latLngs, {
        color: '#2563eb',
        weight: 4.5,
        opacity: 0.96,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false,
      }).addTo(layer);
      return;
    }

    if (pickupLocation && dropoffLocation) {
      const latLngs: [number, number][] = [
        [pickupLocation.lat, pickupLocation.lng],
        [dropoffLocation.lat, dropoffLocation.lng],
      ];
      L.polyline(latLngs, {
        color: '#ffffff',
        weight: 6,
        opacity: 0.75,
        lineCap: 'round',
        interactive: false,
      }).addTo(layer);

      L.polyline(latLngs, {
        color: '#4f46e5',
        weight: 3,
        opacity: 0.9,
        dashArray: '8 6',
        lineCap: 'round',
        interactive: false,
      }).addTo(layer);
    }
  }, [mapReady, snappedRouteCoordinates, pickupLocation, dropoffLocation]);

  // Sync Pickup & Dropoff Markers
  useEffect(() => {
    const L = leafletRef.current;
    const layer = pinsLayerRef.current;
    if (!mapReady || !L || !layer) return;

    layer.clearLayers();

    if (pickupLocation) {
      L.marker([pickupLocation.lat, pickupLocation.lng], {
        interactive: false,
        zIndexOffset: 500,
        icon: L.divIcon({
          className: 'leaflet-div-icon',
          iconSize: [0, 0],
          iconAnchor: [0, 0],
          html: buildPinMarkup('pickup'),
        }),
      }).addTo(layer);
    }

    if (dropoffLocation) {
      L.marker([dropoffLocation.lat, dropoffLocation.lng], {
        interactive: false,
        zIndexOffset: 500,
        icon: L.divIcon({
          className: 'leaflet-div-icon',
          iconSize: [0, 0],
          iconAnchor: [0, 0],
          html: buildPinMarkup('dropoff'),
        }),
      }).addTo(layer);
    }
  }, [mapReady, pickupLocation, dropoffLocation]);

  // Sync Live Drivers & Assigned Driver Markers
  useEffect(() => {
    const L = leafletRef.current;
    const layer = driversLayerRef.current;
    if (!mapReady || !L || !layer) return;

    const activeIds = new Set(drivers.map((d) => d.driverId));

    // Remove departed drivers
    for (const [driverId, marker] of driverMarkersRef.current.entries()) {
      if (!activeIds.has(driverId)) {
        layer.removeLayer(marker);
        driverMarkersRef.current.delete(driverId);
      }
    }

    // Upsert active drivers
    for (const driver of drivers) {
      const isHighlighted = highlightedDriverId === driver.driverId;
      const icon = L.divIcon({
        className: 'leaflet-div-icon',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        html: buildVehicleSvgMarkup(driver.vehicleClass, driver.status, driver.bearing, isHighlighted),
      });

      const existing = driverMarkersRef.current.get(driver.driverId);
      if (existing) {
        existing.setLatLng([driver.lat, driver.lng]);
        existing.setIcon(icon);
        existing.setZIndexOffset(isHighlighted ? 700 : 300);
        existing.off('click mouseover mouseout');
        existing.on('click', () => onSelectDriverRef.current?.(driver));
        existing.on('mouseover', () => setHoveredDriver(driver));
        existing.on('mouseout', () =>
          setHoveredDriver((curr) => (curr?.driverId === driver.driverId ? null : curr))
        );
      } else {
        const marker = L.marker([driver.lat, driver.lng], {
          icon,
          zIndexOffset: isHighlighted ? 700 : 300,
        });
        marker.on('click', () => onSelectDriverRef.current?.(driver));
        marker.on('mouseover', () => setHoveredDriver(driver));
        marker.on('mouseout', () =>
          setHoveredDriver((curr) => (curr?.driverId === driver.driverId ? null : curr))
        );
        marker.addTo(layer);
        driverMarkersRef.current.set(driver.driverId, marker);
      }
    }

    // Upsert assigned driver marker during active trip
    if (assignedDriver) {
      const assignedIcon = L.divIcon({
        className: 'leaflet-div-icon',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        html: buildVehicleSvgMarkup(VehicleClass.SEDAN, 'BUSY', assignedDriver.bearing, true),
      });

      if (assignedMarkerRef.current) {
        assignedMarkerRef.current.setLatLng([assignedDriver.lat, assignedDriver.lng]);
        assignedMarkerRef.current.setIcon(assignedIcon);
      } else {
        assignedMarkerRef.current = L.marker([assignedDriver.lat, assignedDriver.lng], {
          icon: assignedIcon,
          zIndexOffset: 800,
          interactive: false,
        }).addTo(layer);
      }
    } else if (assignedMarkerRef.current) {
      layer.removeLayer(assignedMarkerRef.current);
      assignedMarkerRef.current = null;
    }
  }, [mapReady, drivers, assignedDriver, highlightedDriverId]);

  const hasOsrmRoute = Boolean(snappedRouteCoordinates && snappedRouteCoordinates.length >= 2);

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#0b101b] select-none ${
        onMapClick ? 'fleet-map-crosshair' : ''
      }`}
    >
      {onMapClick && (
        <PinDropOverlay
          pinMode={pinMode}
          onPinModeChange={onPinModeChange}
          isReverseGeocoding={isReverseGeocoding}
        />
      )}

      {/* Leaflet Tile Map Canvas */}
      <div ref={containerRef} className="relative z-0 h-full w-full" />

      {/* Hover Driver Telemetry Tooltip */}
      {hoveredDriver && (
        <div className="pointer-events-none absolute bottom-16 left-4 z-[1000] rounded-xl border border-slate-700/80 bg-slate-900/95 px-3.5 py-2.5 text-xs shadow-2xl backdrop-blur">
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

      {/* Street / Satellite Map Layer Switcher */}
      <div
        data-map-control="true"
        className="absolute bottom-4 left-4 z-[1000] flex items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-900/90 p-1 text-xs shadow-xl backdrop-blur"
      >
        <button
          type="button"
          onClick={() => setTileStyle('street')}
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
            tileStyle === 'street'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <MapIcon className="h-3.5 w-3.5" />
          Street
        </button>
        <button
          type="button"
          onClick={() => setTileStyle('satellite')}
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
            tileStyle === 'satellite'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Globe className="h-3.5 w-3.5" />
          Satellite
        </button>
      </div>

      {/* Map Controls */}
      <div
        data-map-control="true"
        className="absolute right-4 top-4 z-[1000] flex flex-col gap-2"
      >
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800"
          title="Zoom In"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800"
          title="Zoom Out"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={fitMapToBounds}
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
      <div className="pointer-events-none absolute bottom-8 right-4 z-[1000] rounded-lg border border-slate-800 bg-slate-950/85 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur">
        {center.lat.toFixed(3)}, {center.lng.toFixed(3)} · {TILE_LAYERS[tileStyle].label}
        {hasOsrmRoute ? ' · OSRM Route' : ''}
      </div>
    </div>
  );
}

export function FleetMap(props: FleetMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return <OpenStreetMapTileMap {...props} />;
  }

  const center =
    props.center ||
    props.pickupLocation ||
    (props.mode === 'admin'
      ? { lat: 12.3712, lng: 78.0067 }
      : { lat: 37.786, lng: -122.404 });

  return (
    <div className="relative h-full w-full">
      {props.onMapClick && (
        <PinDropOverlay
          pinMode={props.pinMode ?? 'pickup'}
          onPinModeChange={props.onPinModeChange}
          isReverseGeocoding={props.isReverseGeocoding}
        />
      )}
      <APIProvider apiKey={apiKey}>
        <GoogleMap
          defaultCenter={center}
          defaultZoom={props.defaultZoom ?? (props.mode === 'admin' ? 11 : 13)}
          mapId="ridehailing-fleet-map"
          className="h-full w-full"
          disableDefaultUI={false}
          onClick={(e) => {
            if (e.detail.latLng && props.onMapClick) {
              props.onMapClick({
                lat: e.detail.latLng.lat,
                lng: e.detail.latLng.lng,
              });
            }
          }}
        >
          {props.routeCoordinates && props.routeCoordinates.length >= 2 && (
            <Polyline
              path={[
                ...(props.pickupLocation ? [props.pickupLocation] : []),
                ...props.routeCoordinates,
                ...(props.dropoffLocation ? [props.dropoffLocation] : []),
              ]}
              strokeColor="#818cf8"
              strokeOpacity={0.95}
              strokeWeight={4}
            />
          )}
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
    </div>
  );
}
