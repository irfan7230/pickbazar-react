import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from '../services/api';
import type { Product, FilterOptions } from '../types';

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  total: number;
  loadMore: () => void;
  hasMore: boolean;
  refetch: (filters?: FilterOptions) => void;
}

const PAGE_SIZE = 12;

export function useProducts(initialFilters?: FilterOptions): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [filters, setFilters] = useState<FilterOptions>(initialFilters || {});

  const loadProducts = useCallback(
    async (currentSkip: number, currentFilters: FilterOptions, append = false) => {
      setLoading(true);
      setError(null);

      try {
        const { products: fetched, total: fetchedTotal } = await fetchProducts(
          PAGE_SIZE,
          currentSkip,
          currentFilters.category,
          currentFilters.search
        );

        setProducts(prev => (append ? [...prev, ...fetched] : fetched));
        setTotal(fetchedTotal);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Initial load and filter changes
  useEffect(() => {
    setSkip(0);
    loadProducts(0, filters, false);
  }, [filters, loadProducts]);

  const loadMore = useCallback(() => {
    const nextSkip = skip + PAGE_SIZE;
    setSkip(nextSkip);
    loadProducts(nextSkip, filters, true);
  }, [skip, filters, loadProducts]);

  const refetch = useCallback((newFilters?: FilterOptions) => {
    const merged = { ...filters, ...newFilters };
    setFilters(merged);
  }, [filters]);

  const hasMore = products.length < total;

  return { products, loading, error, total, loadMore, hasMore, refetch };
}
