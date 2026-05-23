import React, { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { ProductGrid } from '../components/ProductGrid/ProductGrid';
import { ProductModal } from '../components/ProductModal/ProductModal';
import { useProducts } from '../hooks/useProducts';
import { FruitsVegIcon, CloseIcon } from '../components/Icons/Icons';
import type { Product } from '../types';
import './HomePage.css';


export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const { products, loading, error, hasMore, loadMore, total, refetch } = useProducts({
    category: activeCategory !== 'all' ? activeCategory : undefined,
    search: searchParams.get('search') || undefined,
  });

  // Sync URL params to state
  useEffect(() => {
    const category = searchParams.get('category') || 'all';
    const search = searchParams.get('search') || '';
    setActiveCategory(category);
    refetch({
      category: category !== 'all' ? category : undefined,
      search: search || undefined,
    });
  }, [searchParams]);

  const handleCategorySelect = useCallback(
    (slug: string) => {
      setActiveCategory(slug);
      const params: Record<string, string> = {};
      if (slug !== 'all') params.category = slug;
      setSearchParams(params);
    },
    [setSearchParams]
  );

  const handleSearch = useCallback(
    (query: string) => {
      setSearchParams({ search: query });
    },
    [setSearchParams]
  );

  const handleProductClick = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const currentSearch = searchParams.get('search');
  const currentCategory = searchParams.get('category');

  return (
    <MainLayout
      activeCategory={activeCategory}
      onCategorySelect={handleCategorySelect}
      onSearch={handleSearch}
    >
      {/* Hero Banner */}
      <section className="homepage__hero" aria-label="Promotional banner">
        <div className="homepage__hero-content">
          <span className="homepage__hero-badge">
            <FruitsVegIcon size={13} />
            Fresh &amp; Organic
          </span>
          <h1 className="homepage__hero-title">
            Get Your Daily<br />
            <span className="homepage__hero-highlight">Fresh Groceries</span>
          </h1>
          <p className="homepage__hero-subtitle">
            Shop farm-fresh produce, quality meats, and everyday essentials — delivered to your door.
          </p>
          <div className="homepage__hero-actions">
            <button
              className="homepage__hero-btn homepage__hero-btn--primary"
              onClick={() => handleCategorySelect('fruits-vegetables')}
            >
              Shop Fresh Produce
            </button>
            <button
              className="homepage__hero-btn homepage__hero-btn--outline"
              onClick={() => handleCategorySelect('all')}
            >
              View All Products
            </button>
          </div>
        </div>
        {/* Decorative visual — pure CSS/SVG, no emoji */}
        <div className="homepage__hero-visual" aria-hidden="true">
          <div className="homepage__hero-icon-wrap homepage__hero-icon-wrap--main">
            <FruitsVegIcon size={56} />
          </div>
          <div className="homepage__hero-icon-wrap homepage__hero-icon-wrap--sm1">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="10" stroke="#009E7F" strokeWidth="1.5" />
              <path d="M8 14C8 11 11 8 14 8C17 8 20 11 20 14" stroke="#009E7F" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="homepage__hero-icon-wrap homepage__hero-icon-wrap--sm2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 3L14 9H20L15 13L17 19L12 15L7 19L9 13L4 9H10L12 3Z" stroke="#F3AE13" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="homepage__hero-circle" />
        </div>
      </section>

      {/* Search / Filter Result Indicator */}
      {(currentSearch || (currentCategory && currentCategory !== 'all')) && (
        <div className="homepage__filter-bar">
          {currentSearch && (
            <span className="homepage__filter-tag">
              Search: "<strong>{currentSearch}</strong>"
              <button
                className="homepage__filter-clear"
                onClick={() => setSearchParams({})}
                aria-label="Clear search filter"
              >
                <CloseIcon size={11} />
              </button>
            </span>
          )}
          {currentCategory && currentCategory !== 'all' && (
            <span className="homepage__filter-tag">
              Category: <strong>{currentCategory.replace(/-/g, ' ')}</strong>
              <button
                className="homepage__filter-clear"
                onClick={() => setSearchParams({})}
                aria-label="Clear category filter"
              >
                <CloseIcon size={11} />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Product Grid */}
      <ProductGrid
        products={products}
        loading={loading}
        error={error}
        hasMore={hasMore}
        onLoadMore={loadMore}
        onProductClick={handleProductClick}
        total={total}
      />

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={handleCloseModal}
      />
    </MainLayout>
  );
}
