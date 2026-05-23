import React, { useState, useCallback } from 'react';
import { Navbar } from '../components/Navbar/Navbar';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { CartDrawer } from '../components/CartDrawer/CartDrawer';
import { FloatingCart } from '../components/FloatingCart/FloatingCart';
import '../styles/global.css';

interface MainLayoutProps {
  children: React.ReactNode;
  activeCategory?: string;
  onCategorySelect?: (slug: string) => void;
  onSearch?: (query: string) => void;
}

export function MainLayout({
  children,
  activeCategory = 'all',
  onCategorySelect,
  onSearch,
}: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const handleOpenCart = useCallback(() => setCartOpen(true), []);
  const handleCloseCart = useCallback(() => setCartOpen(false), []);
  const handleToggleSidebar = useCallback(() => setSidebarOpen(prev => !prev), []);
  const handleCloseSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <>
      <Navbar
        onSearchSubmit={onSearch}
        onMenuToggle={handleToggleSidebar}
      />

      <div className="page-layout">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={handleCloseSidebar}
          activeCategory={activeCategory}
          onCategorySelect={onCategorySelect}
        />

        <main className="page-content" id="main-content" role="main">
          {children}
        </main>
      </div>

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={handleCloseCart} />

      {/* Floating Cart Widget */}
      <FloatingCart onOpenCart={handleOpenCart} />
    </>
  );
}
