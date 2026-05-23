import React from 'react';
import { CartProvider } from './context/CartContext';
import { AppRouter } from './routes/AppRouter';

/**
 * Root application component.
 * Wraps everything in CartProvider for global cart state.
 */
function App() {
  return (
    <CartProvider>
      <AppRouter />
    </CartProvider>
  );
}

export default App;
