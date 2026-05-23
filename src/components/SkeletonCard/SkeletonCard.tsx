import React from 'react';
import './SkeletonCard.css';

export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true" role="presentation">
      <div className="skeleton-card__image" />
      <div className="skeleton-card__body">
        <div className="skeleton-card__line skeleton-card__line--title" />
        <div className="skeleton-card__line skeleton-card__line--unit" />
        <div className="skeleton-card__footer">
          <div className="skeleton-card__price" />
          <div className="skeleton-card__btn" />
        </div>
      </div>
    </div>
  );
}

interface SkeletonGridProps {
  count?: number;
}

export function SkeletonGrid({ count = 8 }: SkeletonGridProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </>
  );
}
