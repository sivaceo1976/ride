'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Search } from 'lucide-react';
import { PlaceSuggestion, searchPlaces } from '@/lib/places';
import { Coordinate } from '@/lib/schemas';

interface AddressAutocompleteInputProps {
  label: string;
  value: string;
  onSelect: (address: string, location: Coordinate) => void;
  dotColor: 'emerald' | 'rose';
}

export function AddressAutocompleteInput({
  label,
  value,
  onSelect,
  dotColor,
}: AddressAutocompleteInputProps) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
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

  const suggestions = searchPlaces(query);

  const handleChoose = (place: PlaceSuggestion) => {
    setQuery(place.address);
    setOpen(false);
    onSelect(place.address, place.location);
  };

  return (
    <div ref={containerRef} className="relative">
      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </label>
      <div className="relative flex items-center">
        <span
          className={`absolute left-3 h-2.5 w-2.5 rounded-full ${
            dotColor === 'emerald' ? 'bg-emerald-400 ring-4 ring-emerald-400/20' : 'bg-rose-400 ring-4 ring-rose-400/20'
          }`}
        />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder={`Search ${label.toLowerCase()}...`}
          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 py-2.5 pl-9 pr-9 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />
        <Search className="pointer-events-none absolute right-3 h-4 w-4 text-slate-500" />
      </div>

      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-56 overflow-y-auto rounded-xl border border-slate-700 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur">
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
