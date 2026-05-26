'use client';

import {
  AMENITIES,
  BHK_TYPES,
  FURNISHED_STATUSES,
  PROPERTY_TYPES,
  PRICE_RANGE,
} from '@nestfinder/shared';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { usePropertyStore } from '@/stores/property-store';
import { debounce } from '@/lib/utils';
import { useMemo } from 'react';

export function PropertyFilters() {
  const { filters, setFilters, fetchProperties } = usePropertyStore();

  const debouncedSearch = useMemo(
    () =>
      debounce((search: string) => {
        setFilters({ search });
        fetchProperties(true);
      }, 400),
    [setFilters, fetchProperties]
  );

  return (
    <aside className="space-y-6 rounded-xl border bg-card p-5 h-fit sticky top-20">
      <h2 className="font-semibold text-lg">Filters</h2>

      <div>
        <label className="text-sm font-medium">Search</label>
        <Input
          placeholder="City, area, keyword..."
          defaultValue={filters.search}
          onChange={(e) => debouncedSearch(e.target.value)}
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">City</label>
        <Input
          placeholder="e.g. Bangalore"
          defaultValue={filters.city}
          onChange={(e) => {
            setFilters({ city: e.target.value });
          }}
          onBlur={() => fetchProperties(true)}
          className="mt-1"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-sm font-medium">Min price</label>
          <Input
            type="number"
            placeholder={String(PRICE_RANGE.min)}
            onChange={(e) => setFilters({ minPrice: Number(e.target.value) || undefined })}
            onBlur={() => fetchProperties(true)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Max price</label>
          <Input
            type="number"
            placeholder={String(PRICE_RANGE.max)}
            onChange={(e) => setFilters({ maxPrice: Number(e.target.value) || undefined })}
            onBlur={() => fetchProperties(true)}
            className="mt-1"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">BHK</label>
        <select
          className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={filters.bhkType ?? ''}
          onChange={(e) => {
            setFilters({ bhkType: e.target.value as never || undefined });
            fetchProperties(true);
          }}
        >
          <option value="">Any</option>
          {BHK_TYPES.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Property type</label>
        <select
          className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={filters.propertyType ?? ''}
          onChange={(e) => {
            setFilters({ propertyType: e.target.value as never || undefined });
            fetchProperties(true);
          }}
        >
          <option value="">Any</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Furnishing</label>
        <select
          className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={filters.furnishedStatus ?? ''}
          onChange={(e) => {
            setFilters({ furnishedStatus: e.target.value as never || undefined });
            fetchProperties(true);
          }}
        >
          <option value="">Any</option>
          {FURNISHED_STATUSES.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.verifiedOnly ?? false}
            onChange={(e) => {
              setFilters({ verifiedOnly: e.target.checked });
              fetchProperties(true);
            }}
          />
          Verified only
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.petFriendly ?? false}
            onChange={(e) => {
              setFilters({ petFriendly: e.target.checked || undefined });
              fetchProperties(true);
            }}
          />
          Pet friendly
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.parkingAvailable ?? false}
            onChange={(e) => {
              setFilters({ parkingAvailable: e.target.checked || undefined });
              fetchProperties(true);
            }}
          />
          Parking available
        </label>
      </div>

      <div>
        <label className="text-sm font-medium mb-2 block">Amenities</label>
        <div className="flex flex-wrap gap-1">
          {AMENITIES.slice(0, 6).map((a) => (
            <button
              key={a}
              type="button"
              className="text-xs rounded-full border px-2 py-1 hover:bg-accent"
              onClick={() => {
                const current = filters.amenities ?? [];
                const next = current.includes(a)
                  ? current.filter((x) => x !== a)
                  : [...current, a];
                setFilters({ amenities: next.length ? next : undefined });
                fetchProperties(true);
              }}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setFilters({ page: 1, limit: 12 });
          fetchProperties(true);
        }}
      >
        Reset filters
      </Button>
    </aside>
  );
}
