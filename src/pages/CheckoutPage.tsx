import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { useCart } from '../context/CartContext';
import { CartItem } from '../components/CartItem/CartItem';
import { PartyPopperIcon, CartIcon, CreditCardIcon, WalletIcon, BanknoteIcon, LockIcon, TruckIcon, ReturnIcon } from '../components/Icons/Icons';
import './CheckoutPage.css';

interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
  paymentMethod: 'card' | 'cash' | 'paypal';
}

export function CheckoutPage() {
  const { items, getTotalItems, getTotalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    paymentMethod: 'card',
  });

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const deliveryFee = 0;
  const tax = parseFloat((totalPrice * 0.08).toFixed(2));
  const grandTotal = parseFloat((totalPrice + deliveryFee + tax).toFixed(2));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <MainLayout>
        <div className="checkout__success">
          <div className="checkout__success-icon">
            <PartyPopperIcon size={48} />
          </div>
          <h1 className="checkout__success-title">Order Placed Successfully!</h1>
          <p className="checkout__success-message">
            Thank you for your purchase. Your order will be delivered soon.
          </p>
          <div className="checkout__success-actions">
            <Link to="/" className="checkout__btn checkout__btn--primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (items.length === 0) {
    return (
      <MainLayout>
        <div className="checkout__empty">
          <div className="checkout__empty-icon">
            <CartIcon size={48} />
          </div>
          <h1 className="checkout__empty-title">Your cart is empty</h1>
          <p className="checkout__empty-message">Add some products before checking out.</p>
          <Link to="/" className="checkout__btn checkout__btn--primary">
            Shop Now
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="checkout">
        <div className="checkout__header">
          <h1 className="checkout__title">Checkout</h1>
          <Link to="/" className="checkout__back">← Continue Shopping</Link>
        </div>

        <div className="checkout__layout">
          {/* Left: Form */}
          <div className="checkout__form-section">
            <form onSubmit={handleSubmit} id="checkout-form">
              {/* Contact Info */}
              <div className="checkout__card">
                <h2 className="checkout__card-title">Contact Information</h2>
                <div className="checkout__form-grid">
                  <div className="checkout__field">
                    <label htmlFor="firstName" className="checkout__label">First Name</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="checkout__input"
                      placeholder="John"
                      required
                      autoComplete="given-name"
                    />
                  </div>
                  <div className="checkout__field">
                    <label htmlFor="lastName" className="checkout__label">Last Name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="checkout__input"
                      placeholder="Doe"
                      required
                      autoComplete="family-name"
                    />
                  </div>
                  <div className="checkout__field checkout__field--full">
                    <label htmlFor="email" className="checkout__label">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="checkout__input"
                      placeholder="john@example.com"
                      required
                      autoComplete="email"
                    />
                  </div>
                  <div className="checkout__field checkout__field--full">
                    <label htmlFor="phone" className="checkout__label">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="checkout__input"
                      placeholder="+1 (555) 000-0000"
                      required
                      autoComplete="tel"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="checkout__card">
                <h2 className="checkout__card-title">Delivery Address</h2>
                <div className="checkout__form-grid">
                  <div className="checkout__field checkout__field--full">
                    <label htmlFor="address" className="checkout__label">Street Address</label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      value={formData.address}
                      onChange={handleChange}
                      className="checkout__input"
                      placeholder="123 Main Street, Apt 4B"
                      required
                      autoComplete="street-address"
                    />
                  </div>
                  <div className="checkout__field">
                    <label htmlFor="city" className="checkout__label">City</label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      className="checkout__input"
                      placeholder="New York"
                      required
                      autoComplete="address-level2"
                    />
                  </div>
                  <div className="checkout__field">
                    <label htmlFor="zip" className="checkout__label">ZIP Code</label>
                    <input
                      id="zip"
                      name="zip"
                      type="text"
                      value={formData.zip}
                      onChange={handleChange}
                      className="checkout__input"
                      placeholder="10001"
                      required
                      autoComplete="postal-code"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="checkout__card">
                <h2 className="checkout__card-title">Payment Method</h2>
                <div className="checkout__payment-options">
                  {[
                    { value: 'card', label: 'Credit / Debit Card', icon: <CreditCardIcon size={24} /> },
                    { value: 'paypal', label: 'PayPal', icon: <WalletIcon size={24} /> },
                    { value: 'cash', label: 'Cash on Delivery', icon: <BanknoteIcon size={24} /> },
                  ].map(option => (
                    <label
                      key={option.value}
                      className={`checkout__payment-option ${formData.paymentMethod === option.value ? 'checkout__payment-option--active' : ''}`}
                      htmlFor={`payment-${option.value}`}
                    >
                      <input
                        type="radio"
                        id={`payment-${option.value}`}
                        name="paymentMethod"
                        value={option.value}
                        checked={formData.paymentMethod === option.value}
                        onChange={handleChange}
                        className="checkout__radio"
                      />
                      <span className="checkout__payment-icon">{option.icon}</span>
                      <span className="checkout__payment-label">{option.label}</span>
                      <span className="checkout__payment-check" aria-hidden="true" />
                    </label>
                  ))}
                </div>
              </div>
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="checkout__summary-section">
            <div className="checkout__card checkout__summary-card">
              <h2 className="checkout__card-title">Order Summary</h2>

              {/* Cart Items */}
              <ul className="checkout__items" aria-label="Order items">
                {items.map(item => (
                  <li key={item.product.id}>
                    <CartItem cartItem={item} />
                  </li>
                ))}
              </ul>

              {/* Totals */}
              <div className="checkout__totals">
                <div className="checkout__total-row">
                  <span className="checkout__total-label">Subtotal ({totalItems} items)</span>
                  <span className="checkout__total-value">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="checkout__total-row">
                  <span className="checkout__total-label">Delivery</span>
                  <span className="checkout__total-free">FREE</span>
                </div>
                <div className="checkout__total-row">
                  <span className="checkout__total-label">Tax (8%)</span>
                  <span className="checkout__total-value">${tax.toFixed(2)}</span>
                </div>
                <div className="checkout__divider" />
                <div className="checkout__total-row checkout__grand-total">
                  <span className="checkout__grand-label">Total</span>
                  <span className="checkout__grand-value">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                form="checkout-form"
                className="checkout__submit-btn"
              >
                Place Order — ${grandTotal.toFixed(2)}
              </button>

              {/* Trust Signals */}
              <div className="checkout__trust">
                <span className="checkout__trust-item"><LockIcon /> Secure Checkout</span>
                <span className="checkout__trust-item"><TruckIcon /> Free Delivery</span>
                <span className="checkout__trust-item"><ReturnIcon /> Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
