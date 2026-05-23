import React, { useState } from 'react';
import type { CartItem as CartItemType } from '../../types';
import { useCart } from '../../context/CartContext';
import { QuantityController } from '../QuantityController/QuantityController';
import './CartItem.css';

interface CartItemProps {
  cartItem: CartItemType;
}

export function CartItem({ cartItem }: CartItemProps) {
  const { product, quantity } = cartItem;
  const { removeFromCart, updateQuantity } = useCart();
  const [imageError, setImageError] = useState(false);

  const subtotal = (product.price * quantity).toFixed(2);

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

  return (
    <div className="cart-item">
      {/* Product Image */}
      <div className="cart-item__image-wrap">
        <img
          src={imageError ? '/placeholder.png' : product.thumbnail}
          alt={product.title}
          className="cart-item__image"
          onError={() => setImageError(true)}
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="cart-item__info">
        <h4 className="cart-item__title">{product.title}</h4>
        <p className="cart-item__unit">{product.unit || '1lb'}</p>
        <p className="cart-item__price-unit">${product.price.toFixed(2)} / unit</p>

        <div className="cart-item__footer">
          <QuantityController
            quantity={quantity}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            productId={product.id}
            size="sm"
          />
          <span className="cart-item__subtotal">${subtotal}</span>
        </div>
      </div>

      {/* Remove Button */}
      <button
        className="cart-item__remove"
        onClick={() => removeFromCart(product.id)}
        aria-label={`Remove ${product.title} from cart`}
        title="Remove item"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
