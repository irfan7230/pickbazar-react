import type { Product, ApiResponse } from '../types';

const BASE_URL = 'https://dummyjson.com';

/**
 * Maps sidebar UI category slugs → actual DummyJSON API category slugs.
 * DummyJSON valid grocery-related categories:
 *   groceries, beauty, skin-care, home-decoration, kitchen-accessories, sports-accessories
 */
export const CATEGORY_API_MAP: Record<string, string> = {
  'fruits-vegetables': 'groceries',
  'meat':              'groceries',
  'snacks':            'groceries',
  'pet-care':          'sports-accessories',
  'home-care':         'home-decoration',
  'dairy':             'groceries',
  'cooking':           'kitchen-accessories',
  'breakfast':         'groceries',
  'beverages':         'groceries',
  'health-beauty':     'beauty',
};

// Grocery weight units for enriched display
const weightUnits = ['1lb', '2lb', '500g', '250g', '1kg', '200g', '750g', '100g'];

/**
 * Enrich product with grocery-specific display data
 */
function enrichProduct(product: Product, index: number): Product {
  const originalPrice = parseFloat(
    (product.price * (1 + product.discountPercentage / 100)).toFixed(2)
  );
  return {
    ...product,
    unit: weightUnits[index % weightUnits.length],
    originalPrice: product.discountPercentage > 0 ? originalPrice : undefined,
  };
}

/**
 * Resolve a UI category slug to the correct DummyJSON API slug.
 * Falls through to the raw slug if no mapping found.
 */
function resolveApiCategory(slug: string): string {
  return CATEGORY_API_MAP[slug] ?? slug;
}

/**
 * Fetch products — supports category filter and text search.
 * Category slugs are automatically resolved against the DummyJSON catalogue.
 */
export async function fetchProducts(
  limit = 20,
  skip = 0,
  category?: string,
  search?: string
): Promise<{ products: Product[]; total: number }> {
  let url: string;

  if (search) {
    url = `${BASE_URL}/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
  } else if (category && category !== 'all') {
    const apiSlug = resolveApiCategory(category);
    url = `${BASE_URL}/products/category/${encodeURIComponent(apiSlug)}?limit=${limit}&skip=${skip}`;
  } else {
    url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.statusText}`);
  }

  const data: ApiResponse<Product> = await response.json();
  const products = (data.products ?? []).map((p, i) => enrichProduct(p, i));

  return {
    products,
    total: data.total ?? 0,
  };
}

/**
 * Fetch a single product by ID
 */
export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.statusText}`);
  }
  const product: Product = await response.json();
  return enrichProduct(product, id);
}

/**
 * Fetch all available DummyJSON categories
 */
export async function fetchCategories(): Promise<Array<{ slug: string; name: string }>> {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.statusText}`);
  }
  return response.json();
}
