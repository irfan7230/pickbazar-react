import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import {
  SearchIcon, CartIcon, ChevronDownIcon, CloseIcon, MenuIcon,
  FruitsVegIcon, MeatFishIcon, SnacksIcon, PetCareIcon,
  HomeCleaningIcon, DairyIcon, CookingIcon, BreakfastIcon,
  BeverageIcon, HealthBeautyIcon, AllProductsIcon, ShoppingBagIcon,
} from '../Icons/Icons';
import './Navbar.css';

interface NavbarProps {
  onSearchSubmit?: (query: string) => void;
  onMenuToggle?: () => void;
}

/* Grocery dropdown items — synced with Sidebar CATEGORIES */
const GROCERY_ITEMS = [
  { slug: 'all',               name: 'All Products',       Icon: AllProductsIcon },
  { slug: 'fruits-vegetables', name: 'Fruits & Vegetables', Icon: FruitsVegIcon },
  { slug: 'meat',              name: 'Meat & Fish',         Icon: MeatFishIcon },
  { slug: 'snacks',            name: 'Snacks',              Icon: SnacksIcon },
  { slug: 'pet-care',          name: 'Pet Care',            Icon: PetCareIcon },
  { slug: 'home-care',         name: 'Home & Cleaning',     Icon: HomeCleaningIcon },
  { slug: 'dairy',             name: 'Dairy',               Icon: DairyIcon },
  { slug: 'cooking',           name: 'Cooking',             Icon: CookingIcon },
  { slug: 'breakfast',         name: 'Breakfast',           Icon: BreakfastIcon },
  { slug: 'beverages',         name: 'Beverage',            Icon: BeverageIcon },
  { slug: 'health-beauty',     name: 'Health & Beauty',     Icon: HealthBeautyIcon },
];

export function Navbar({ onSearchSubmit, onMenuToggle }: NavbarProps) {
  const { getTotalItems } = useCart();
  const [searchQuery, setSearchQuery]   = useState('');
  const [searchOpen, setSearchOpen]     = useState(false);
  const [groceryOpen, setGroceryOpen]   = useState(false);
  const navigate = useNavigate();
  const groceryRef = useRef<HTMLDivElement>(null);
  const searchRef  = useRef<HTMLDivElement>(null);

  /* Close grocery dropdown when clicking outside */
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (groceryRef.current && !groceryRef.current.contains(e.target as Node)) {
        setGroceryOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /* Close grocery dropdown on Escape */
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setGroceryOpen(false);
        setSearchOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit?.(searchQuery.trim());
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleGrocerySelect = (slug: string) => {
    setGroceryOpen(false);
    const params = slug === 'all' ? '/' : `/?category=${slug}`;
    navigate(params);
  };

  const totalItems = getTotalItems();

  return (
    <header className="navbar" role="banner">
      <div className="navbar__inner">

        {/* ── Left ─────────────────────────── */}
        <div className="navbar__left">
          {/* Hamburger (mobile only) */}
          <button
            className="navbar__hamburger"
            onClick={onMenuToggle}
            aria-label="Toggle menu"
            aria-expanded="false"
          >
            <MenuIcon size={20} />
          </button>

          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="PickBazar Home">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
              xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="30" height="30" rx="7" fill="#009E7F" />
              <path d="M9 21L13 8L15 15L17 10L19 21"
                stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="21" cy="9" r="2.2" fill="#F3AE13" />
            </svg>
            <span className="navbar__logo-text">
              Pick<strong>Bazar</strong>
            </span>
          </Link>

          {/* ── Grocery Dropdown Pill ── */}
          <div
            className={`navbar__grocery-wrap ${groceryOpen ? 'navbar__grocery-wrap--open' : ''}`}
            ref={groceryRef}
          >
            <button
              className="navbar__category-pill"
              onClick={() => setGroceryOpen(prev => !prev)}
              aria-haspopup="listbox"
              aria-expanded={groceryOpen}
              aria-label="Select product category"
            >
              <ShoppingBagIcon size={16} className="navbar__category-icon" />
              <span>Grocery</span>
              <ChevronDownIcon size={14} className={`navbar__pill-chevron ${groceryOpen ? 'navbar__pill-chevron--open' : ''}`} />
            </button>

            {/* Dropdown panel */}
            {groceryOpen && (
              <div
                className="navbar__grocery-dropdown"
                role="listbox"
                aria-label="Grocery categories"
              >
                <div className="navbar__grocery-dropdown-header">
                  <span className="navbar__grocery-dropdown-title">Browse Categories</span>
                </div>
                <ul className="navbar__grocery-list">
                  {GROCERY_ITEMS.map(item => (
                    <li key={item.slug}>
                      <button
                        className="navbar__grocery-item"
                        role="option"
                        aria-selected="false"
                        onClick={() => handleGrocerySelect(item.slug)}
                      >
                        <span className="navbar__grocery-item-icon">
                          <item.Icon size={18} />
                        </span>
                        <span className="navbar__grocery-item-name">{item.name}</span>
                        <ChevronDownIcon size={12}
                          className="navbar__grocery-item-arrow" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* ── Center Nav Links ─────────────── */}
        <nav className="navbar__nav" role="navigation" aria-label="Main navigation">
          <Link to="/shops"   className="navbar__nav-link">Shops</Link>
          <Link to="/offers"  className="navbar__nav-link">Offers</Link>
          <Link to="/contact" className="navbar__nav-link">Contact</Link>
          <div className="navbar__nav-link navbar__pages-link">
            Pages
            <ChevronDownIcon size={13} />
          </div>
        </nav>

        {/* ── Right Actions ─────────────────── */}
        <div className="navbar__right">
          {/* Search */}
          <div
            className={`navbar__search ${searchOpen ? 'navbar__search--open' : ''}`}
            ref={searchRef}
          >
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="navbar__search-form">
                <SearchIcon size={16} className="navbar__search-icon-inline" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="navbar__search-input"
                  autoFocus
                  aria-label="Search products"
                />
                <button
                  type="button"
                  className="navbar__search-close"
                  onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                  aria-label="Close search"
                >
                  <CloseIcon size={15} />
                </button>
              </form>
            ) : (
              <button
                className="navbar__icon-btn"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
              >
                <SearchIcon size={18} />
              </button>
            )}
          </div>

          {/* Cart Icon (mobile only) */}
          <Link
            to="/checkout"
            className="navbar__icon-btn navbar__cart-icon"
            aria-label={`Cart with ${totalItems} items`}
          >
            <CartIcon size={20} />
            {totalItems > 0 && (
              <span className="navbar__cart-badge" aria-live="polite">{totalItems}</span>
            )}
          </Link>

          {/* Join */}
          <Link to="/login" className="navbar__btn navbar__btn--outline">Join</Link>

          {/* Become a Seller */}
          <Link to="/seller" className="navbar__btn navbar__btn--filled">
            Become a Seller
          </Link>
        </div>
      </div>
    </header>
  );
}
