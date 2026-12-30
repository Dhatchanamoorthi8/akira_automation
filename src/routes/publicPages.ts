import { matchPath } from 'react-router-dom';
import { lazyPage, type LazyPage } from './lazyPage';

export const About = lazyPage(() => import('../pages/About').then(m => m.About));
export const Solutions = lazyPage(() => import('../pages/Solutions').then(m => m.Solutions));
export const Products = lazyPage(() => import('../pages/Products').then(m => m.Products));
export const ProductDetail = lazyPage(() => import('../pages/ProductDetail').then(m => m.ProductDetail));
export const Industries = lazyPage(() => import('../pages/Industries').then(m => m.Industries));
export const Services = lazyPage(() => import('../pages/Services').then(m => m.Services));
export const WhyChooseUs = lazyPage(() => import('../pages/WhyChooseUs').then(m => m.WhyChooseUs));
export const Contact = lazyPage(() => import('../pages/Contact').then(m => m.Contact));
export const PrivacyPolicy = lazyPage(() => import('../pages/PrivacyPolicy').then(m => m.PrivacyPolicy));
export const Terms = lazyPage(() => import('../pages/Terms').then(m => m.Terms));

// Pages with prerendered HTML (scripts/prerender.mjs). Keep paths in step with App.tsx.
const prerenderedPages: [path: string, page: LazyPage, prefetchData?: (slug: string) => Promise<void>][] = [
  ['/about', About],
  ['/solutions', Solutions],
  ['/solutions/:category', Solutions],
  ['/products', Products],
  // Imported on demand to keep the database client out of the main bundle
  ['/products/:slug', ProductDetail, slug => import('../pages/productPrefetch').then(m => m.prefetchProduct(slug))],
  ['/industries', Industries],
  ['/services', Services],
  ['/why-choose-us', WhyChooseUs],
  ['/contact', Contact],
  ['/privacy-policy', PrivacyPolicy],
  ['/terms', Terms],
];

/** Preloads the page for a URL, or returns null when there is nothing to wait for. */
export const preloadPageFor = (pathname: string): Promise<void> | null => {
  for (const [path, page, prefetchData] of prerenderedPages) {
    const match = matchPath(path, pathname);
    if (match) {
      const slug = match.params.slug;
      return Promise.all([page.preload(), slug && prefetchData?.(slug)]).then(() => undefined);
    }
  }
  return null;
};
