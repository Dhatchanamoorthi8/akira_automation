import { describe, it, expect, vi, afterEach } from 'vitest';
import * as pages from './publicPages';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('preloadPageFor', () => {
  it.each([
    ['/about', pages.About],
    ['/products', pages.Products],
    ['/products/air-plug-gauge', pages.ProductDetail],
    ['/contact/', pages.Contact],
  ])('preloads the page for %s', async (path, page) => {
    const preload = vi.spyOn(page, 'preload').mockResolvedValue();
    await pages.preloadPageFor(path);

    expect(preload).toHaveBeenCalledTimes(1);
  });

  it.each(['/', '/admin/login', '/unknown'])('has nothing to wait for on %s', (path) => {
    expect(pages.preloadPageFor(path)).toBeNull();
  });
});
