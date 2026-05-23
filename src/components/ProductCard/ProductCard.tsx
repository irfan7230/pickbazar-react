import React, { useState } from 'react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { QuantityController } from '../QuantityController/QuantityController';
import { CartIcon } from '../Icons/Icons';
import './ProductCard.css';


interface ProductCardProps {
  product: Product;
  onProductClick?: (product: Product) => void;
}

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  const { addToCart, isInCart, getItemQuantity, updateQuantity, removeFromCart } = useCart();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const inCart = isInCart(product.id);
  const quantity = getItemQuantity(product.id);

  const discountPct = Math.round(product.discountPercentage);
  const hasDiscount = discountPct > 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleIncrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (quantity <= 1) {
      removeFromCart(product.id);
    } else {
      updateQuantity(product.id, quantity - 1);
    }
  };

  const fallbackImage = `https://via.placeholder.com/280x220/f9fafb/009E7F?text=${encodeURIComponent(product.title.slice(0, 15))}`;

  return (
    <article
      className="product-card"
      onClick={() => onProductClick?.(product)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onProductClick?.(product)}
      aria-label={`${product.title}, $${product.price.toFixed(2)}`}
    >
      {/* Discount Badge */}
      {hasDiscount && (
        <div className="product-card__badge" aria-label={`${discountPct}% discount`}>
          {discountPct}%
        </div>
      )}

      {/* Product Image */}
      <div className="product-card__image-wrap">
        {imageLoading && <div className="product-card__image-skeleton" aria-hidden="true" />}
        <img
          src={imageError ? fallbackImage : product.thumbnail}
          alt={product.title}
          className={`product-card__image ${imageLoading ? 'product-card__image--loading' : ''}`}
          onLoad={() => setImageLoading(false)}
          onError={() => {
            setImageError(true);
            setImageLoading(false);
          }}
          loading="lazy"
        />
      </div>

      {/* Card Body */}
      <div className="product-card__body">
        {/* Title */}
        <h3 className="product-card__title">{product.title}</h3>

        {/* Weight / Unit */}
        <p className="product-card__unit">{product.unit || '1lb'}</p>

        {/* Prices */}
        <div className="product-card__pricing">
          <div className="product-card__prices">
            {hasDiscount && product.originalPrice && (
              <span className="product-card__original-price">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="product-card__price">${product.price.toFixed(2)}</span>
          </div>

          {/* Cart Control */}
          <div className="product-card__cart-control" onClick={e => e.stopPropagation()}>
            {inCart ? (
              <QuantityController
                quantity={quantity}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                productId={product.id}
              />
            ) : (
              <button
                className="product-card__add-btn"
                onClick={handleAddToCart}
                aria-label={`Add ${product.title} to cart`}
              >
                <CartIcon size={15} />
                <span>Cart</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
