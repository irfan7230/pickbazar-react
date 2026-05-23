import React from 'react';
import './QuantityController.css';

interface QuantityControllerProps {
  quantity: number;
  onIncrease: (e: React.MouseEvent) => void;
  onDecrease: (e: React.MouseEvent) => void;
  productId: number;
  size?: 'sm' | 'md' | 'lg';
}

export function QuantityController({
  quantity,
  onIncrease,
  onDecrease,
  productId,
  size = 'sm',
}: QuantityControllerProps) {
  return (
    <div
      className={`qty-controller qty-controller--${size}`}
      role="group"
      aria-label={`Quantity: ${quantity}`}
    >
      <button
        className="qty-controller__btn qty-controller__btn--decrease"
        onClick={onDecrease}
        aria-label="Decrease quantity"
        id={`qty-decrease-${productId}`}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 7H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <span
        className="qty-controller__count"
        aria-live="polite"
        aria-atomic="true"
      >
        {quantity}
      </span>

      <button
        className="qty-controller__btn qty-controller__btn--increase"
        onClick={onIncrease}
        aria-label="Increase quantity"
        id={`qty-increase-${productId}`}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 2V12M2 7H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
