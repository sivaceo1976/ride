'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Loader2, MapPin, Search } from 'lucide-react';
import { NOMINATIM_USER_AGENT, PlaceSuggestion } from '@/lib/places';
import { Coordinate } from '@/lib/schemas';

interface AddressAutocompleteInputProps {
  label: string;
  value: string;
  onSelect: (address: string, location: Coordinate) => void;
  dotColor: 'emerald' | 'rose';
}

interface NominatimSearchItem {
  place_id: number | string;
  display_name: string;
  lat: string;
  lon: string;
  name?: string;
}

const DEBOUNCE_MS = 350;

export function AddressAutocompleteInput({
  label,
  value,
  onSelect,
  dotColor,
}: AddressAutocompleteInputProps) {
  const [query, setQuery] = useState(value);
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const skipSearchRef = useRef(true);

  useEffect(() => {
    skipSearchRef.current = true;
    setQuery(value);
    setSuggestions([]);
    setSearchError(null);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (skipSearchRef.current) {
      skipSearchRef.current = false;
      return;
    }

    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setIsLoading(false);
      setSearchError(null);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      setSearchError(null);

      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          trimmed
        )}&limit=5&addressdetails=1`;

        const res = await fetch(url, {
          signal: controller.signal,
          headers: {
            'User-Agent': NOMINATIM_USER_AGENT,
            Accept: 'application/json',
          },
        });

        if (!res.ok) {
          throw new Error(`Geocoding request failed (${res.status})`);
        }

        const data = (await res.json()) as NominatimSearchItem[];
        const mapped: PlaceSuggestion[] = [];

        for (const item of data) {
          const lat = parseFloat(item.lat);
          const lng = parseFloat(item.lon);
          if (Number.isNaN(lat) || Number.isNaN(lng) || !item.display_name) {
            continue;
          }

          const primaryName =
            item.name?.trim() ||
            item.display_name.split(',')[0]?.trim() ||
            item.display_name;

          mapped.push({
            id: String(item.place_id),
            name: primaryName,
            address: item.display_name,
            location: { lat, lng },
          });
        }

        setSuggestions(mapped);
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return;
        }
        setSuggestions([]);
        setSearchError('Unable to fetch locations right now.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleChoose = (place: PlaceSuggestion) => {
    skipSearchRef.current = true;
    setQuery(place.address);
    setSuggestions([]);
    setSearchError(null);
    setOpen(false);
    onSelect(place.address, place.location);
  };

  const trimmedQuery = query.trim();
  const showDropdown =
    open &&
    (isLoading ||
      searchError !== null ||
      suggestions.length > 0 ||
      trimmedQuery.length >= 2);

  return (
    <div ref={containerRef} className="relative">
      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </label>
      <div className="relative flex items-center">
        <span
          className={`absolute left-3 h-2.5 w-2.5 rounded-full ${
            dotColor === 'emerald'
              ? 'bg-emerald-400 ring-4 ring-emerald-400/20'
              : 'bg-rose-400 ring-4 ring-rose-400/20'
          }`}
        />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            skipSearchRef.current = false;
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder={`Search ${label.toLowerCase()}...`}
          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 py-2.5 pl-9 pr-9 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />
        {isLoading ? (
          <Loader2 className="pointer-events-none absolute right-3 h-4 w-4 animate-spin text-indigo-400" />
        ) : (
          <Search className="pointer-events-none absolute right-3 h-4 w-4 text-slate-500" />
        )}
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-slate-700 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur">
          {isLoading && (
            <div className="flex items-center gap-2 px-2.5 py-2 text-xs text-slate-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
              Searching OpenStreetMap...
            </div>
          )}

          {!isLoading && searchError && (
            <div className="px-2.5 py-2 text-xs text-rose-400">{searchError}</div>
          )}

          {!isLoading && !searchError && suggestions.length === 0 && trimmedQuery.length >= 2 && (
            <div className="px-2.5 py-2 text-xs text-slate-400">
              No matching locations found.
            </div>
          )}

          {suggestions.map((place) => (
            <button
              key={place.id}
              type="button"
              onClick={() => handleChoose(place)}
              className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-slate-800"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-white">{place.name}</div>
                <div className="truncate text-[11px] text-slate-400">{place.address}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
