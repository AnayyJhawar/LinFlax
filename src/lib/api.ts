import { SHOP_PRODUCTS } from '../data/catalog.ts';
import type {
  ContactResponse,
  NewsletterResponse,
  ShopColour,
  ShopProduct,
  ShopSegment,
  ShopSize,
} from '../types/product.ts';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export async function fetchShopProducts(filters?: {
  segment?: ShopSegment;
  colours?: ShopColour[];
  sizes?: ShopSize[];
}): Promise<ShopProduct[]> {
  try {
    const params = new URLSearchParams();
    if (filters?.segment) params.set('segment', filters.segment);
    if (filters?.colours?.length) params.set('colours', filters.colours.join(','));
    if (filters?.sizes?.length) params.set('sizes', filters.sizes.join(','));

    const qs = params.toString();
    const response = await fetch(`${API_BASE}/api/products${qs ? `?${qs}` : ''}`, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = (await response.json()) as { products?: ShopProduct[] };
    if (Array.isArray(data.products)) {
      return data.products;
    }
    return SHOP_PRODUCTS;
  } catch {
    return SHOP_PRODUCTS.filter((product) => {
      if (filters?.segment && product.segment !== filters.segment) return false;
      if (filters?.colours?.length && !filters.colours.includes(product.colour)) return false;
      if (filters?.sizes?.length && !filters.sizes.some((s) => product.sizes.includes(s))) {
        return false;
      }
      return true;
    });
  }
}

export async function subscribeNewsletterApi(email: string): Promise<NewsletterResponse> {
  const response = await fetch(`${API_BASE}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  const data = (await response.json()) as NewsletterResponse;
  if (!response.ok) {
    return {
      ok: false,
      message: data.message || 'Unable to process your request right now. Please try again.',
    };
  }
  return data;
}

export async function submitContactApi(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ContactResponse> {
  const response = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await response.json()) as ContactResponse;
  if (!response.ok) {
    return {
      ok: false,
      message: data.message || 'Unable to send your note right now. Please try again.',
    };
  }
  return data;
}
