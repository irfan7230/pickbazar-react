import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AllProductsIcon, FruitsVegIcon, MeatFishIcon, SnacksIcon,
  PetCareIcon, HomeCleaningIcon, DairyIcon, CookingIcon,
  BreakfastIcon, BeverageIcon, HealthBeautyIcon,
  ChevronDownIcon, CloseIcon, ArrowRightIcon, TagIcon,
} from '../Icons/Icons';
import './Sidebar.css';

interface SidebarCategory {
  id: string;
  name: string;
  /** UI slug used in URL params — mapped to real DummyJSON slug in api.ts */
  slug: string;
  Icon: React.FC<{ size?: number; className?: string }>;
  subItems?: string[];
}

const CATEGORIES: SidebarCategory[] = [
  {
    id: '1', name: 'Fruits & Vegetables', slug: 'fruits-vegetables',
    Icon: FruitsVegIcon,
    subItems: ['Organic', 'Fresh Seasonal', 'Exotic'],
  },
  {
    id: '2', name: 'Meat & Fish', slug: 'meat',
    Icon: MeatFishIcon,
    subItems: ['Beef & Lamb', 'Poultry', 'Seafood'],
  },
  {
    id: '3', name: 'Snacks', slug: 'snacks',
    Icon: SnacksIcon,
    subItems: ['Chips & Crisps', 'Nuts & Seeds', 'Biscuits'],
  },
  {
    id: '4', name: 'Pet Care', slug: 'pet-care',
    Icon: PetCareIcon,
    subItems: ['Dog Food', 'Cat Food', 'Accessories'],
  },
  {
    id: '5', name: 'Home & Cleaning', slug: 'home-care',
    Icon: HomeCleaningIcon,
    subItems: ['Detergents', 'Surface Care', 'Air Fresheners'],
  },
  {
    id: '6', name: 'Dairy', slug: 'dairy',
    Icon: DairyIcon,
    subItems: ['Milk & Cream', 'Cheese', 'Yogurt & Butter'],
  },
  {
    id: '7', name: 'Cooking', slug: 'cooking',
    Icon: CookingIcon,
    subItems: ['Spices & Herbs', 'Oils & Vinegar', 'Sauces'],
  },
  {
    id: '8', name: 'Breakfast', slug: 'breakfast',
    Icon: BreakfastIcon,
    subItems: ['Cereals & Oats', 'Jams & Spreads', 'Bread'],
  },
  {
    id: '9', name: 'Beverage', slug: 'beverages',
    Icon: BeverageIcon,
    subItems: ['Juices', 'Energy Drinks', 'Tea & Coffee'],
  },
  {
    id: '10', name: 'Health & Beauty', slug: 'health-beauty',
    Icon: HealthBeautyIcon,
    subItems: ['Vitamins', 'Skincare', 'Personal Care'],
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose?: () => void;
  activeCategory?: string;
  onCategorySelect?: (slug: string) => void;
}

export function Sidebar({
  isOpen,
  onClose,
  activeCategory = 'all',
  onCategorySelect,
}: SidebarProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const navigate = useNavigate();

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleCategoryClick = (slug: string) => {
    onCategorySelect?.(slug);
    navigate(slug === 'all' ? '/' : `/?category=${slug}`);
    if (window.innerWidth <= 768) {
      onClose?.();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="sidebar__overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}
        role="complementary"
        aria-label="Product categories"
      >
        {/* Mobile header */}
        <div className="sidebar__header">
          <h2 className="sidebar__title">Categories</h2>
          <button
            className="sidebar__close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <nav className="sidebar__nav" aria-label="Category navigation">

          {/* All Products */}
          <button
            className={`sidebar__item ${activeCategory === 'all' ? 'sidebar__item--active' : ''}`}
            onClick={() => handleCategoryClick('all')}
            aria-current={activeCategory === 'all' ? 'page' : undefined}
          >
            <span className="sidebar__item-icon">
              <AllProductsIcon size={18} />
            </span>
            <span className="sidebar__item-name">All Products</span>
          </button>

          {/* Category items */}
          {CATEGORIES.map(category => {
            const isActive   = activeCategory === category.slug;
            const isExpanded = expandedId === category.id;

            return (
              <div key={category.id} className="sidebar__category-group">
                <button
                  className={`sidebar__item ${isActive ? 'sidebar__item--active' : ''}`}
                  onClick={() => handleCategoryClick(category.slug)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="sidebar__item-icon">
                    <category.Icon size={18} />
                  </span>
                  <span className="sidebar__item-name">{category.name}</span>

                  {/* Expand toggle */}
                  <button
                    className={`sidebar__chevron ${isExpanded ? 'sidebar__chevron--open' : ''}`}
                    onClick={e => toggleExpand(category.id, e)}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${category.name} sub-categories`}
                    tabIndex={0}
                  >
                    <ChevronDownIcon size={13} />
                  </button>
                </button>

                {/* Sub-categories */}
                {isExpanded && (
                  <ul className="sidebar__subcategories" role="list">
                    {category.subItems?.map(sub => (
                      <li key={sub}>
                        <button
                          className="sidebar__sub-item"
                          onClick={() => handleCategoryClick(category.slug)}
                        >
                          <span className="sidebar__sub-dot" aria-hidden="true" />
                          {sub}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* Promo banner */}
        <div className="sidebar__promo">
          <div className="sidebar__promo-badge">
            <TagIcon size={13} />
            <span>Fresh Deal</span>
          </div>
          <p className="sidebar__promo-text">
            Get 20% off on all organic products this week!
          </p>
          <Link to="/offers" className="sidebar__promo-btn">
            Shop Now
            <ArrowRightIcon size={13} />
          </Link>
        </div>
      </aside>
    </>
  );
}
