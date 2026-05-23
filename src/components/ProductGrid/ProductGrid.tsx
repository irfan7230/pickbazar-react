import React from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import { SkeletonGrid } from '../SkeletonCard/SkeletonCard';
import { AlertIcon, CartIcon } from '../Icons/Icons';
import type { Product } from '../../types';
import './ProductGrid.css';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onProductClick?: (product: Product) => void;
  total?: number;
}

export function ProductGrid({
  products,
  loading,
  error,
  hasMore,
  onLoadMore,
  onProductClick,
  total,
}: ProductGridProps) {
  if (error) {
    return (
      <div className="product-grid__error" role="alert">
        <div className="product-grid__error-icon">
          <AlertIcon size={48} />
        </div>
        <h3 className="product-grid__error-title">Failed to load products</h3>
        <p className="product-grid__error-message">{error}</p>
        <button
          className="product-grid__retry-btn"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <section className="product-grid" aria-label="Products">
      {/* Results header */}
      {!loading && products.length > 0 && total !== undefined && (
        <div className="product-grid__header">
          <p className="product-grid__count">
            Showing <strong>{products.length}</strong> of <strong>{total}</strong> products
          </p>
        </div>
      )}

      {/* Grid */}
      <div className="product-grid__items" role="list">
        {products.map(product => (
          <div key={product.id} role="listitem">
            <ProductCard
              product={product}
              onProductClick={onProductClick}
            />
          </div>
        ))}

        {/* Loading skeletons */}
        {loading && <SkeletonGrid count={8} />}
      </div>

      {/* Empty state */}
      {!loading && products.length === 0 && (
        <div className="product-grid__empty">
          <div className="product-grid__empty-icon">
            <CartIcon size={48} />
          </div>
          <h3 className="product-grid__empty-title">No products found</h3>
          <p className="product-grid__empty-message">
            Try adjusting your search or filter to find what you're looking for.
          </p>
        </div>
      )}

      {/* Load More */}
      {!loading && hasMore && (
        <div className="product-grid__load-more">
          <button
            className="product-grid__load-btn"
            onClick={onLoadMore}
          >
            Load More Products
          </button>
        </div>
      )}
    </section>
  );
}
