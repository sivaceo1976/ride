'use client';

import React, { useEffect } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  ArrowUpDown,
  Bike,
  Car,
  CarFront,
  Flame,
  Loader2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { haversineDistanceKm } from '@/lib/geo';
import { PricingEstimate, Ride, RideStatus, VehicleClass } from '@/lib/schemas';
import { useRiderStore } from '@/store/useRiderStore';
import { AddressAutocompleteInput } from './AddressAutocompleteInput';

const VEHICLE_OPTIONS: Array<{
  type: VehicleClass;
  label: string;
  subtitle: string;
  etaMin: number;
  rates: { base: number; perKm: number; perMin: number };
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    type: VehicleClass.BIKE,
    label: 'Moto Bike',
    subtitle: 'Fastest through city traffic',
    etaMin: 2,
    rates: { base: 2.0, perKm: 0.8, perMin: 0.15 },
    Icon: Bike,
  },
  {
    type: VehicleClass.SEDAN,
    label: 'Comfort Sedan',
    subtitle: '4 seats · Everyday rides',
    etaMin: 4,
    rates: { base: 4.0, perKm: 1.5, perMin: 0.25 },
    Icon: Car,
  },
  {
    type: VehicleClass.SUV,
    label: 'Executive SUV',
    subtitle: '6 seats · Extra luggage space',
    etaMin: 6,
    rates: { base: 7.0, perKm: 2.5, perMin: 0.4 },
    Icon: CarFront,
  },
];

function computeLocalFallbackEstimate(
  pickup: { lat: number; lng: number },
  dropoff: { lat: number; lng: number },
  vehicleClass: VehicleClass,
  weather: 'CLEAR' | 'RAIN' | 'SNOW' | 'STORM',
  nearbyCount: number,
  routeMetrics?: { distanceKm: number; durationMinutes: number } | null
): PricingEstimate {
  const distanceKm = routeMetrics
    ? Math.max(0.1, routeMetrics.distanceKm)
    : Math.max(0.5, haversineDistanceKm(pickup, dropoff));
  const estDurationMins = routeMetrics
    ? Math.max(1, routeMetrics.durationMinutes)
    : Math.max(4, Math.round((distanceKm / 28) * 60));
  const opt = VEHICLE_OPTIONS.find((v) => v.type === vehicleClass) || VEHICLE_OPTIONS[1];

  const weatherMult =
    weather === 'STORM' ? 1.45 : weather === 'SNOW' ? 1.3 : weather === 'RAIN' ? 1.15 : 1.0;
  const demand = 5;
  const supply = Math.max(1, nearbyCount);
  const rawElast = demand > supply ? 1.0 + 0.5 * ((demand - supply) / (supply + 1)) : 1.0;
  const surgeMultiplier = Math.min(3.5, Math.max(1.0, Math.round(rawElast * weatherMult * 100) / 100));

  const distanceFare = Math.round(opt.rates.perKm * distanceKm * 100) / 100;
  const timeFare = Math.round(opt.rates.perMin * estDurationMins * 100) / 100;
  const rawFare = opt.rates.base + distanceFare + timeFare;
  const finalFare = Math.round(rawFare * surgeMultiplier * 100) / 100;

  return {
    distanceKm: Math.round(distanceKm * 100) / 100,
    estimatedDurationMinutes: estDurationMins,
    vehicleClass,
    baseFare: opt.rates.base,
    distanceFare,
    timeFare,
    surgeMultiplier,
    isSurgeActive: surgeMultiplier > 1.0,
    surgeJustification:
      surgeMultiplier > 1.0
        ? `High demand in H3 cell (${weather.toLowerCase()} conditions)`
        : 'Normal supply-demand balance',
    finalFare,
    currency: 'USD',
  };
}

interface BookingPanelProps {
  onRideCreated: (ride: Ride) => void;
  canBook?: boolean;
}

export function BookingPanel({ onRideCreated, canBook = true }: BookingPanelProps) {
  const {
    riderId,
    pickupAddress,
    pickupLocation,
    dropoffAddress,
    dropoffLocation,
    vehicleClass,
    weather,
    nearbyDrivers,
    routeInfo,
    setPickup,
    setDropoff,
    swapLocations,
    setVehicleClass,
    setWeather,
    setFareEstimate,
    setActiveRide,
  } = useRiderStore();

  const nearbyCount = Object.keys(nearbyDrivers).length;

  const { data: estimate, isFetching: estimating } = useQuery({
    queryKey: [
      'pricing-estimate',
      pickupLocation,
      dropoffLocation,
      vehicleClass,
      weather,
      routeInfo?.distanceKm ?? null,
      routeInfo?.durationMinutes ?? null,
    ],
    queryFn: async () => {
      try {
        const res = await apiClient.estimatePricing({
          pickupLocation,
          dropoffLocation,
          vehicleClass,
          weather,
          distanceKm: routeInfo?.distanceKm,
          durationMinutes: routeInfo?.durationMinutes,
        });

        // Apply OSRM road distance & duration to fare breakdown when available
        if (routeInfo) {
          const opt = VEHICLE_OPTIONS.find((v) => v.type === vehicleClass) || VEHICLE_OPTIONS[1];
          const distanceKm = Math.max(0.1, routeInfo.distanceKm);
          const durationMinutes = Math.max(1, routeInfo.durationMinutes);
          const distanceFare = Math.round(opt.rates.perKm * distanceKm * 100) / 100;
          const timeFare = Math.round(opt.rates.perMin * durationMinutes * 100) / 100;
          const finalFare =
            Math.round((res.baseFare + distanceFare + timeFare) * res.surgeMultiplier * 100) / 100;
          return {
            ...res,
            distanceKm,
            estimatedDurationMinutes: durationMinutes,
            distanceFare,
            timeFare,
            finalFare,
          };
        }

        return res;
      } catch {
        return computeLocalFallbackEstimate(
          pickupLocation,
          dropoffLocation,
          vehicleClass,
          weather,
          nearbyCount,
          routeInfo
        );
      }
    },
  });

  useEffect(() => {
    if (estimate) {
      setFareEstimate(estimate);
    }
  }, [estimate, setFareEstimate]);

  const requestMutation = useMutation({
    mutationFn: async () => {
      try {
        return await apiClient.requestRide({
          riderId,
          pickupAddress,
          pickupLocation,
          dropoffAddress,
          dropoffLocation,
          vehicleClass,
        });
      } catch {
        // Fallback local simulation if backend is offline
        const est =
          estimate ||
          computeLocalFallbackEstimate(
            pickupLocation,
            dropoffLocation,
            vehicleClass,
            weather,
            nearbyCount,
            routeInfo
          );
        const simRide: Ride = {
          id: crypto.randomUUID(),
          riderId,
          driverId: null,
          status: RideStatus.SEARCHING_DRIVER,
          pickupAddress,
          pickupLocation,
          dropoffAddress,
          dropoffLocation,
          vehicleClass,
          otp: String(Math.floor(1000 + Math.random() * 9000)),
          fareBreakdown: {
            baseFare: est.baseFare,
            perKmRate: 1.5,
            distanceKm: est.distanceKm,
            distanceFare: est.distanceFare,
            perMinRate: 0.25,
            durationMin: est.estimatedDurationMinutes,
            timeFare: est.timeFare,
            surgeMultiplier: est.surgeMultiplier,
            totalFare: est.finalFare,
            currency: 'USD',
          },
          createdAt: new Date().toISOString(),
        };
        return simRide;
      }
    },
    onSuccess: (ride) => {
      setActiveRide(ride);
      onRideCreated(ride);
    },
  });

  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto p-5">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-white">Book a Ride</h1>
            <p className="text-xs text-slate-400">
              Real-time Redlock dispatch & H3 dynamic pricing
            </p>
          </div>
          {estimate?.isSurgeActive && (
            <div
              className="flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300"
              title={estimate.surgeJustification}
            >
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              {estimate.surgeMultiplier.toFixed(2)}x Surge
            </div>
          )}
        </div>

        {/* Route Inputs */}
        <div className="relative space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <AddressAutocompleteInput
            label="Pickup Location"
            value={pickupAddress}
            onSelect={setPickup}
            dotColor="emerald"
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={swapLocations}
              className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white"
            >
              <ArrowUpDown className="h-3 w-3" />
              Swap
            </button>
          </div>

          <AddressAutocompleteInput
            label="Dropoff Destination"
            value={dropoffAddress}
            onSelect={setDropoff}
            dotColor="rose"
          />
        </div>

        {/* Weather / Elasticity Signal */}
        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/40 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>H3 Weather Signal</span>
          </div>
          <div className="flex gap-1">
            {(['CLEAR', 'RAIN', 'STORM'] as const).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeather(w)}
                className={`rounded-md px-2 py-1 text-[10px] font-semibold transition ${
                  weather === w
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Class Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Select Vehicle Class
            </span>
            <span className="text-[11px] text-slate-400">
              {nearbyCount} active drivers nearby
            </span>
          </div>

          <div className="space-y-2">
            {VEHICLE_OPTIONS.map((opt) => {
              const selected = vehicleClass === opt.type;
              const Icon = opt.Icon;
              // Preview fare for each option based on current estimate distance
              const dist = estimate?.distanceKm ?? 2.4;
              const mins = estimate?.estimatedDurationMinutes ?? 7;
              const mult = estimate?.surgeMultiplier ?? 1.0;
              const previewFare =
                Math.round(
                  (opt.rates.base + opt.rates.perKm * dist + opt.rates.perMin * mins) *
                    mult *
                    100
                ) / 100;

              return (
                <button
                  key={opt.type}
                  type="button"
                  onClick={() => setVehicleClass(opt.type)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/40'
                      : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        selected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{opt.label}</span>
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-slate-300">
                          {opt.etaMin} min
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{opt.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">
                      ${(selected && estimate ? estimate.finalFare : previewFare).toFixed(2)}
                    </div>
                    {mult > 1.0 && (
                      <div className="text-[10px] font-medium text-amber-400">
                        incl. {mult.toFixed(2)}x surge
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Upfront Fare Breakdown */}
        {estimate && (
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 text-xs">
            <div className="mb-2 flex items-center justify-between font-semibold text-slate-200">
              <span>Upfront Fare Breakdown</span>
              <span className="font-mono text-slate-400">
                {estimate.distanceKm} km · ~{estimate.estimatedDurationMinutes} min
              </span>
            </div>
            <div className="space-y-1 text-slate-400">
              <div className="flex justify-between">
                <span>Base Fare</span>
                <span>${estimate.baseFare.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Distance & Time</span>
                <span>${(estimate.distanceFare + estimate.timeFare).toFixed(2)}</span>
              </div>
              {estimate.isSurgeActive && (
                <div className="flex justify-between text-amber-300">
                  <span>Dynamic Surge ({estimate.surgeMultiplier.toFixed(2)}x)</span>
                  <span>{estimate.surgeJustification}</span>
                </div>
              )}
              <div className="mt-2 flex justify-between border-t border-slate-800 pt-2 text-sm font-bold text-white">
                <span>Total Estimate</span>
                <span>${estimate.finalFare.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Request Action */}
      <div className="mt-5 border-t border-slate-800 pt-4">
        <button
          type="button"
          disabled={!canBook || requestMutation.isPending || estimating}
          onClick={() => requestMutation.mutate()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {requestMutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Dispatching via Redlock...
            </>
          ) : !canBook ? (
            <>
              <ShieldCheck className="h-4 w-4" />
              Rider Account Required to Book
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              Request {vehicleClass} · ${estimate?.finalFare.toFixed(2) ?? '--'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
