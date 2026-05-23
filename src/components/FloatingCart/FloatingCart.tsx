import React from 'react';
import { CartIcon } from '../Icons/Icons';
import { useCart } from '../../context/CartContext';
import './FloatingCart.css';

interface FloatingCartProps {
  onOpenCart: () => void;
}

export function FloatingCart({ onOpenCart }: FloatingCartProps) {
  const { getTotalItems, getTotalPrice } = useCart();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  if (totalItems === 0) return null;

  return (
    <button
      className="floating-cart"
      onClick={onOpenCart}
      aria-label={`View cart: ${totalItems} item${totalItems !== 1 ? 's' : ''}, $${totalPrice.toFixed(2)}`}
    >
      {/* Cart Icon with badge */}
      <div className="floating-cart__icon">
        <CartIcon size={20} />
        <span className="floating-cart__badge">{totalItems}</span>
      </div>

      {/* Info */}
      <div className="floating-cart__info">
        <span className="floating-cart__label">
          {totalItems} Item{totalItems !== 1 ? 's' : ''}
        </span>
        <span className="floating-cart__price">${totalPrice.toFixed(2)}</span>
      </div>
    </button>
  );
}
