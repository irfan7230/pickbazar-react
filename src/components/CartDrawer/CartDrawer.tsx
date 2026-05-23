import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartItem } from '../CartItem/CartItem';
import { CloseIcon, CartIcon, TrashIcon } from '../Icons/Icons';
import './CartDrawer.css';


interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, getTotalItems, getTotalPrice, clearCart } = useCart();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="cart-drawer__overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="cart-drawer__header">
          <div className="cart-drawer__title-wrap">
            <h2 className="cart-drawer__title">Your Cart</h2>
            {totalItems > 0 && (
              <span className="cart-drawer__count">{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
            )}
          </div>
          <button
            className="cart-drawer__close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <CloseIcon size={17} />
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">
                <CartIcon size={56} />
              </div>
              <h3 className="cart-drawer__empty-title">Your cart is empty</h3>
              <p className="cart-drawer__empty-message">
                Add items to your cart to start shopping!
              </p>
              <button
                className="cart-drawer__continue-btn"
                onClick={onClose}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__items" aria-label="Cart items">
              {items.map(item => (
                <li key={item.product.id}>
                  <CartItem cartItem={item} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            {/* Subtotal */}
            <div className="cart-drawer__summary">
              <div className="cart-drawer__summary-row">
                <span className="cart-drawer__summary-label">Subtotal</span>
                <span className="cart-drawer__summary-value">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="cart-drawer__summary-row">
                <span className="cart-drawer__summary-label">Delivery</span>
                <span className="cart-drawer__summary-free">FREE</span>
              </div>
              <div className="cart-drawer__divider" />
              <div className="cart-drawer__summary-row cart-drawer__total">
                <span className="cart-drawer__total-label">Total</span>
                <span className="cart-drawer__total-value">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <Link
              to="/checkout"
              className="cart-drawer__checkout-btn"
              onClick={onClose}
            >
              Proceed to Checkout
            </Link>

            <button
              className="cart-drawer__clear-btn"
              onClick={clearCart}
            >
              <TrashIcon size={14} />
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
