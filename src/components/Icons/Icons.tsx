/**
 * Professional SVG Icon Components
 * Consistent style: 20×20 viewport, 1.6–1.8px stroke, round caps/joins
 * All icons are aria-hidden by default (decorative)
 */

import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
  strokeWidth?: number;
}

/* ── UI / Navigation Icons ─────────────────────────── */

export function SearchIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <circle cx="8.5" cy="8.5" r="5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M13 13L17.5 17.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function CartIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M1.5 2H3.5L4.5 7M4.5 7H18L15.5 13H6.5M4.5 7L6.5 13"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="16.5" r="1.5" fill="currentColor" />
      <circle cx="14" cy="16.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function MenuIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M2.5 5H17.5M2.5 10H17.5M2.5 15H17.5"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M4 4L16 16M16 4L4 16"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M3 6L8 11L13 6"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M6 3L11 8L6 13"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlusIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M7 2V12M2 7H12"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MinusIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M2 7H12"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function StarIcon({ size = 16, filled = false, className }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M8 1.5L9.7 5.8L14.3 6.2L11 9.2L12.1 13.8L8 11.4L3.9 13.8L5 9.2L1.7 6.2L6.3 5.8L8 1.5Z"
        stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"
        fill={filled ? 'currentColor' : 'none'} />
    </svg>
  );
}

export function TrashIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M2.5 4H13.5M6 4V2.5H10V4M5.5 4L6 13H10L10.5 4"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GridIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="1" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TagIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M2 2H7.5L14 8.5L8.5 14L2 7.5V2Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="5.5" cy="5.5" r="1" fill="currentColor" />
    </svg>
  );
}

/* ── Category Icons ─────────────────────────────────── */

/** Fruits & Vegetables — leaf */
export function FruitsVegIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M10 17C10 17 3 13 3 8C3 5.2 5.2 3 8 3C9.1 3 10.1 3.4 10.9 4.1"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 17C10 17 17 13 17 8C17 5.2 14.8 3 12 3C10.9 3 9.9 3.4 9.1 4.1"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 4V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Meat & Fish — fish */
export function MeatFishIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M14 10C14 10 16.5 6 18 6C18 6 18 8.5 16 10C18 11.5 18 14 18 14C16.5 14 14 10 14 10Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 10C11.5 10 5 7 2 10C5 13 11.5 10 14 10Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="5.5" cy="10" r="0.75" fill="currentColor" />
    </svg>
  );
}

/** Snacks — cookie / biscuit */
export function SnacksIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="8" r="1" fill="currentColor" />
      <circle cx="12" cy="9.5" r="1" fill="currentColor" />
      <circle cx="9" cy="12.5" r="1" fill="currentColor" />
      <circle cx="13" cy="13" r="0.75" fill="currentColor" />
    </svg>
  );
}

/** Pet Care — paw print */
export function PetCareIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <ellipse cx="6.5" cy="5" rx="1.5" ry="2" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="13.5" cy="5" rx="1.5" ry="2" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="4" cy="9" rx="1.25" ry="1.75" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="16" cy="9" rx="1.25" ry="1.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 13.5C7 11.5 13 11.5 13 13.5C13 15.5 11.5 17 10 17C8.5 17 7 15.5 7 13.5Z"
        stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Home & Cleaning — house */
export function HomeCleaningIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M3 9L10 3L17 9V17H13V13H7V17H3V9Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Dairy — milk bottle */
export function DairyIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M7 2H13V5.5L15.5 8V17C15.5 17.6 15 18 14.5 18H5.5C5 18 4.5 17.6 4.5 17V8L7 5.5V2Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 2H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 12C6.5 11 8.5 11 10 12C11.5 13 13.5 13 15 12"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Cooking — flame */
export function CookingIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M10 17C13.3 17 16 14.3 16 11C16 8 14 6 12 4C12 6 11 7.5 10 7.5C10 5.5 9 3 8 2C7 4 4 6 4 11C4 14.3 6.7 17 10 17Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 14C8 12.5 9 11.5 10 11.5C11 11.5 12 12.5 12 14"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Breakfast — coffee cup */
export function BreakfastIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M3 7H14V13.5C14 15.4 12.4 17 10.5 17H6.5C4.6 17 3 15.4 3 13.5V7Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 8.5H15.5C16.9 8.5 18 9.6 18 11C18 12.4 16.9 13.5 15.5 13.5H14"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 7H14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 4V6M10 3V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Beverage — wine glass / cup */
export function BeverageIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M5 2H15L13 10C12.5 12 10.5 13 10 13C9.5 13 7.5 12 7 10L5 2Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 13V17M7 17H13"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5 6H15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="2 1" />
    </svg>
  );
}

/** Health & Beauty — heart + plus */
export function HealthBeautyIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M10 16L3.5 9.5C2.5 8.5 2.5 7 3.5 6C4.5 5 6 5 7 6L10 9L13 6C14 5 15.5 5 16.5 6C17.5 7 17.5 8.5 16.5 9.5L10 16Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "All Products" — grid of dots */
export function AllProductsIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** ShoppingBag for Grocery dropdown pill */
export function ShoppingBagIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M3 5H15L14 15H4L3 5Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 5C6.5 3.1 7.3 2 9 2C10.7 2 11.5 3.1 11.5 5"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Check mark */
export function CheckIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M2.5 8L6 11.5L13.5 4.5"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** External link / arrow right */
export function ArrowRightIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M3 8H13M9 4L13 8L9 12"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Sparkle / Offers */
export function SparkleIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M9 2L10 6.5L14.5 7.5L10 8.5L9 13L8 8.5L3.5 7.5L8 6.5L9 2Z"
        stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Checkout Icons ─────────────────────────────────── */

export function CreditCardIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <rect x="2" y="5" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2 9H18" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 13H8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function WalletIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M16 6V4C16 3.4 15.6 3 15 3H3C2.4 3 2 3.4 2 4V14C2 14.6 2.4 15 3 15H15C15.6 15 16 14.6 16 14V12"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="13" y="6" width="5" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="15.5" cy="9" r="0.5" fill="currentColor" />
    </svg>
  );
}

export function BanknoteIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <rect x="2" y="5" width="16" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 10H6M14 10H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function LockIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 7V4.5C5 3.1 6.3 2 8 2C9.7 2 11 3.1 11 4.5V7"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="10.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function TruckIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M2 3H9V12H2V3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 5H12L14 8V12H9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="4.5" cy="12.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="11.5" cy="12.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ReturnIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M5 6L2 9L5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 9H10.5C12.4 9 14 7.4 14 5.5C14 3.6 12.4 2 10.5 2H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PartyPopperIcon({ size = 32, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M4 20L9 15M4 20C4 20 5.5 21 8 18.5C10.5 16 9 15 9 15L4 20Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 9L15 6M16 13L19 10M19 16L21 14M8 12L5 9M13 16L10 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="17" cy="5" r="1" fill="currentColor" />
      <circle cx="20" cy="8" r="1" fill="currentColor" />
      <circle cx="6" cy="5" r="1" fill="currentColor" />
    </svg>
  );
}

export function AlertIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M12 9V14M12 17.5V18M12 3L2 21H22L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
