import { create } from 'zustand';
import type { PaginatedResponse, Property, PropertyFilters } from '@nestfinder/shared';
import { api, buildQuery } from '@/lib/api';
import { MOCK_PROPERTIES } from '@/lib/mock-data';

interface PropertyState {
  properties: Property[];
  meta: PaginatedResponse<Property>['meta'] | null;
  filters: PropertyFilters;
  isLoading: boolean;
  hasMore: boolean;
  setFilters: (filters: Partial<PropertyFilters>) => void;
  fetchProperties: (reset?: boolean) => Promise<void>;
  loadMore: () => Promise<void>;
}

export const usePropertyStore = create<PropertyState>((set, get) => ({
  properties: [],
  meta: null,
  filters: { page: 1, limit: 12 },
  isLoading: false,
  hasMore: true,

  setFilters: (filters) => {
    set((s) => ({ filters: { ...s.filters, ...filters, page: 1 } }));
  },

  fetchProperties: async (reset = true) => {
    set({ isLoading: true });
    const filters = reset ? { ...get().filters, page: 1 } : get().filters;
    if (reset) set({ filters });

    try {
      const result = await api<PaginatedResponse<Property>>(
        `/properties${buildQuery(filters as Record<string, unknown>)}`
      );
      set({
        properties: result.data,
        meta: result.meta,
        hasMore: result.meta.hasNext,
        isLoading: false,
      });
    } catch {
      set({
        properties: MOCK_PROPERTIES,
        meta: {
          page: 1,
          limit: 12,
          total: MOCK_PROPERTIES.length,
          totalPages: 1,
          hasNext: false,
          hasPrev: false,
        },
        hasMore: false,
        isLoading: false,
      });
    }
  },

  loadMore: async () => {
    const { meta, filters, properties, hasMore, isLoading } = get();
    if (!hasMore || isLoading || !meta) return;

    const nextPage = (filters.page ?? 1) + 1;
    set({ isLoading: true, filters: { ...filters, page: nextPage } });

    try {
      const result = await api<PaginatedResponse<Property>>(
        `/properties${buildQuery({ ...filters, page: nextPage } as Record<string, unknown>)}`
      );
      set({
        properties: [...properties, ...result.data],
        meta: result.meta,
        hasMore: result.meta.hasNext,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false, hasMore: false });
    }
  },
}));
