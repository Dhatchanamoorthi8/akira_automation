import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProductDetail } from './ProductDetail';
import { prefetchProduct, getPrefetchedProduct } from './productPrefetch';
import { productService } from '../services/productService';
import { products } from '../data/products';
import { EnquiryProvider } from '../context/EnquiryContext';
import { ImageViewerProvider } from '../context/ImageViewerContext';

const renderProduct = (slug: string) =>
  render(
    <EnquiryProvider>
      <ImageViewerProvider>
        <MemoryRouter initialEntries={[`/products/${slug}`]}>
          <Routes>
            <Route path="/products/:slug" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </ImageViewerProvider>
    </EnquiryProvider>
  );

const never = () => new Promise<never>(() => {});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('ProductDetail loading', () => {
  it('renders a prefetched product at once, without the loading screen or a second fetch', async () => {
    await prefetchProduct(products[0].slug);
    const fetchProduct = vi.spyOn(productService, 'getProductBySlug');
    renderProduct(products[0].slug);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(products[0].title);
    expect(screen.queryByLabelText('Loading page content')).not.toBeInTheDocument();
    expect(fetchProduct).not.toHaveBeenCalled();
  });

  it('shows the product without waiting for related products', async () => {
    vi.spyOn(productService, 'getRelatedProducts').mockImplementation(never);
    renderProduct(products[1].slug);

    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(products[1].title);
  });

  it('still reports a product that does not exist', async () => {
    renderProduct('no-such-product');

    expect(await screen.findByText('Product Not Found')).toBeInTheDocument();
  });

  it('stops waiting for a slow database after 3 seconds', async () => {
    vi.useFakeTimers();
    vi.spyOn(productService, 'getProductBySlug').mockImplementation(never);
    const done = vi.fn();
    prefetchProduct(products[2].slug).then(done);
    await vi.advanceTimersByTimeAsync(2900);
    expect(done).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(200);

    expect(done).toHaveBeenCalled();
    expect(getPrefetchedProduct(products[2].slug)).toBeUndefined();
  });
});
