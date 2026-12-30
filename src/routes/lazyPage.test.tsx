import React, { Suspense } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { lazyPage } from './lazyPage';

const renderPage = (Page: React.ComponentType) =>
  render(
    <Suspense fallback={<p>Loading</p>}>
      <Page />
    </Suspense>
  );

describe('lazyPage', () => {
  it('shows the fallback, then the page, when not preloaded', async () => {
    renderPage(lazyPage(async () => () => <h1>About</h1>));

    expect(screen.getByText('Loading')).toBeInTheDocument();
    expect(await screen.findByText('About')).toBeInTheDocument();
  });

  it('renders immediately without the fallback once preloaded', async () => {
    const Page = lazyPage(async () => () => <h1>About</h1>);
    await Page.preload();
    renderPage(Page);

    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.queryByText('Loading')).not.toBeInTheDocument();
  });

  it('keeps the page mounted when a preload finishes after it is shown', async () => {
    const mounted = vi.fn();
    const Body = () => {
      React.useEffect(mounted, []);
      return <h1>About</h1>;
    };
    const Page = lazyPage(async () => Body);
    const { rerender } = renderPage(Page);
    await screen.findByText('About');
    await Page.preload();
    rerender(
      <Suspense fallback={<p>Loading</p>}>
        <Page />
      </Suspense>
    );

    expect(mounted).toHaveBeenCalledTimes(1);
  });
});
