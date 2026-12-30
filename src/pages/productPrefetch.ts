import type { Product } from '../types';
import { productService } from '../services/productService';

const MAX_WAIT_MS = 3000;

let prefetched: Product | undefined;

export const getPrefetchedProduct = (slug: string | undefined): Product | undefined =>
  prefetched?.slug === slug ? prefetched : undefined;

/**
 * Loads a product before React replaces its prerendered page. Gives up waiting
 * after a few seconds so a slow database cannot keep the page from working.
 */
export const prefetchProduct = async (slug: string): Promise<void> => {
  const load = productService.getProductBySlug(slug).then(
    (product) => {
      prefetched = product;
    },
    () => undefined
  );
  await Promise.race([load, new Promise<void>((resolve) => setTimeout(resolve, MAX_WAIT_MS))]);
};
