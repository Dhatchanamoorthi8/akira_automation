import React, { lazy, useState } from 'react';

export interface LazyPage extends React.FC {
  /** Downloads the page's code so its next mount skips the loading screen. */
  preload: () => Promise<void>;
}

/**
 * React.lazy always suspends on first render, even if the code is already
 * downloaded. This renders a preloaded page directly instead.
 */
export function lazyPage(load: () => Promise<React.ComponentType>): LazyPage {
  let loaded: React.ComponentType | null = null;
  const Lazy = lazy(async () => ({ default: await load() }));

  const Page: React.FC = () => {
    // Chosen once per mount: switching component type later would remount the page.
    const [Component] = useState<React.ComponentType>(() => loaded ?? Lazy);
    return <Component />;
  };

  return Object.assign(Page, {
    preload: async () => {
      loaded = await load();
    },
  });
}
