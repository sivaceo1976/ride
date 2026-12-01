'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Coordinate } from '@/lib/schemas';

interface DriverMapProps {
  driverLocation: Coordinate;
  isOnline: boolean;
  pickupLocation?: Coordinate | null;
  dropoffLocation?: Coordinate | null;
}

export default function DriverMap({
  driverLocation,
  isOnline,
  pickupLocation,
  dropoffLocation,
}: DriverMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const driverMarkerRef = useRef<L.Marker | null>(null);
  const pickupMarkerRef = useRef<L.Marker | null>(null);
  const dropoffMarkerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [driverLocation.lat, driverLocation.lng],
      zoom: 14,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      driverMarkerRef.current = null;
      pickupMarkerRef.current = null;
      dropoffMarkerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const icon = L.divIcon({
      className: 'driver-self-pin',
      html: `<div style="width:20px;height:20px;border-radius:9999px;background:${
        isOnline ? '#10b981' : '#64748b'
      };border:3px solid #ffffff;box-shadow:0 0 12px ${
        isOnline ? 'rgba(16,185,129,0.75)' : 'rgba(15,23,42,0.7)'
      };"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    if (!driverMarkerRef.current) {
      driverMarkerRef.current = L.marker([driverLocation.lat, driverLocation.lng], { icon }).addTo(
        map
      );
    } else {
      driverMarkerRef.current.setLatLng([driverLocation.lat, driverLocation.lng]);
      driverMarkerRef.current.setIcon(icon);
    }

    map.panTo([driverLocation.lat, driverLocation.lng], { animate: true });
  }, [driverLocation.lat, driverLocation.lng, isOnline]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (pickupLocation) {
      const pickupIcon = L.divIcon({
        className: 'pickup-pin',
        html: `<div style="padding:2px 6px;border-radius:6px;background:#4f46e5;color:#fff;font-size:10px;font-weight:700;border:2px solid #fff;white-space:nowrap;">PICKUP</div>`,
        iconSize: [56, 22],
        iconAnchor: [28, 11],
      });
      if (!pickupMarkerRef.current) {
        pickupMarkerRef.current = L.marker([pickupLocation.lat, pickupLocation.lng], {
          icon: pickupIcon,
        }).addTo(map);
      } else {
        pickupMarkerRef.current.setLatLng([pickupLocation.lat, pickupLocation.lng]);
      }
    } else if (pickupMarkerRef.current) {
      pickupMarkerRef.current.remove();
      pickupMarkerRef.current = null;
    }

    if (dropoffLocation) {
      const dropIcon = L.divIcon({
        className: 'dropoff-pin',
        html: `<div style="padding:2px 6px;border-radius:6px;background:#e11d48;color:#fff;font-size:10px;font-weight:700;border:2px solid #fff;white-space:nowrap;">DROPOFF</div>`,
        iconSize: [64, 22],
        iconAnchor: [32, 11],
      });
      if (!dropoffMarkerRef.current) {
        dropoffMarkerRef.current = L.marker([dropoffLocation.lat, dropoffLocation.lng], {
          icon: dropIcon,
        }).addTo(map);
      } else {
        dropoffMarkerRef.current.setLatLng([dropoffLocation.lat, dropoffLocation.lng]);
      }
    } else if (dropoffMarkerRef.current) {
      dropoffMarkerRef.current.remove();
      dropoffMarkerRef.current = null;
    }
  }, [pickupLocation, dropoffLocation]);

  return <div ref={containerRef} className="h-full w-full min-h-[280px]" />;
}
