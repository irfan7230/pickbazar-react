import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load pages for code splitting
const HomePage = lazy(() =>
  import('../pages/HomePage').then(m => ({ default: m.HomePage }))
);
const CheckoutPage = lazy(() =>
  import('../pages/CheckoutPage').then(m => ({ default: m.CheckoutPage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then(m => ({ default: m.NotFoundPage }))
);

// Fallback loader while lazy chunks load
function PageLoader() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        flexDirection: 'column',
        gap: '16px',
        fontFamily: 'Inter, sans-serif',
        color: '#009E7F',
      }}
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          border: '3px solid #E6F7F3',
          borderTop: '3px solid #009E7F',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <p style={{ color: '#6B7280', fontSize: '14px' }}>Loading...</p>
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Product Listing (same layout, filtered) */}
          <Route path="/products" element={<HomePage />} />

          {/* Checkout */}
          <Route path="/checkout" element={<CheckoutPage />} />

          {/* Stub pages for navbar links */}
          <Route path="/shops" element={<HomePage />} />
          <Route path="/offers" element={<HomePage />} />
          <Route path="/contact" element={<HomePage />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
