import React, { useEffect, useState } from 'react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { QuantityController } from '../QuantityController/QuantityController';
import { CloseIcon, StarIcon } from '../Icons/Icons';
import './ProductModal.css';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart, isInCart, getItemQuantity, updateQuantity, removeFromCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  const inCart = product ? isInCart(product.id) : false;
  const quantity = product ? getItemQuantity(product.id) : 0;

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent background scroll
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  if (!product) return null;

  const discountPct = Math.round(product.discountPercentage);
  const hasDiscount = discountPct > 0;
  const images = product.images?.length ? product.images : [product.thumbnail];

  const handleIncrease = () => updateQuantity(product.id, quantity + 1);
  const handleDecrease = () => {
    if (quantity <= 1) removeFromCart(product.id);
    else updateQuantity(product.id, quantity - 1);
  };

  return (
    <div
      className="product-modal__overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="product-modal__content"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="product-modal__close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <CloseIcon size={18} />
        </button>

        {/* Left: Image Gallery */}
        <div className="product-modal__gallery">
          <div className="product-modal__main-image">
            {hasDiscount && (
              <div className="product-modal__badge">{discountPct}% OFF</div>
            )}
            <img
              src={images[selectedImage] || product.thumbnail}
              alt={product.title}
              className="product-modal__image"
              onError={(e) => {
                (e.target as HTMLImageElement).src = product.thumbnail;
              }}
            />
          </div>

          {images.length > 1 && (
            <div className="product-modal__thumbnails">
              {images.slice(0, 4).map((img, idx) => (
                <button
                  key={idx}
                  className={`product-modal__thumb ${selectedImage === idx ? 'product-modal__thumb--active' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={img} alt={`${product.title} - view ${idx + 1}`} onError={(e) => {
                    (e.target as HTMLImageElement).src = product.thumbnail;
                  }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="product-modal__details">
          <span className="product-modal__category">{product.category}</span>
          <h1 id="modal-product-title" className="product-modal__title">{product.title}</h1>

          {/* Rating */}
          <div className="product-modal__rating">
            <div className="product-modal__stars" aria-label={`Rating: ${product.rating} out of 5`}>
              {[1, 2, 3, 4, 5].map(star => (
                <span
                  key={star}
                  className={`product-modal__star ${star <= Math.round(product.rating) ? 'product-modal__star--filled' : ''}`}
                  aria-hidden="true"
                >
                  <StarIcon size={14} filled={star <= Math.round(product.rating)} />
                </span>
              ))}
            </div>
            <span className="product-modal__rating-value">{product.rating.toFixed(1)}</span>
            <span className="product-modal__stock">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {/* Pricing */}
          <div className="product-modal__pricing">
            <span className="product-modal__price">${product.price.toFixed(2)}</span>
            {hasDiscount && product.originalPrice && (
              <>
                <span className="product-modal__original">${product.originalPrice.toFixed(2)}</span>
                <span className="product-modal__discount-badge">{discountPct}% off</span>
              </>
            )}
          </div>

          {/* Unit */}
          <p className="product-modal__unit">
            <strong>Weight:</strong> {product.unit || '1lb'}
          </p>

          {/* Description */}
          <p className="product-modal__description">{product.description}</p>

          {/* Cart Action */}
          <div className="product-modal__cart-action">
            {inCart ? (
              <div className="product-modal__qty-wrap">
                <QuantityController
                  quantity={quantity}
                  onIncrease={handleIncrease as any}
                  onDecrease={handleDecrease as any}
                  productId={product.id}
                  size="lg"
                />
                <span className="product-modal__qty-total">
                  Total: ${(product.price * quantity).toFixed(2)}
                </span>
              </div>
            ) : (
              <button
                className="product-modal__add-btn"
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : '+ Add to Cart'}
              </button>
            )}
          </div>

          {/* Meta */}
          <div className="product-modal__meta">
            <div className="product-modal__meta-row">
              <span className="product-modal__meta-label">Brand:</span>
              <span className="product-modal__meta-value">{product.brand || 'Generic'}</span>
            </div>
            <div className="product-modal__meta-row">
              <span className="product-modal__meta-label">Category:</span>
              <span className="product-modal__meta-value">{product.category}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
