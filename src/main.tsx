import React, { startTransition, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { initClarity } from './lib/clarity';
import { preloadPageFor } from './routes/publicPages';

// Initialize Microsoft Clarity behavioral analytics & heatmaps
initClarity();

// Safely remove pre-render critical FOUC guard styles ONLY after React has mounted and painted
const HydrationGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // requestAnimationFrame ensures browser has completed first paint of React DOM
    requestAnimationFrame(() => {
      const guardStyle = document.getElementById('akira-critical-fouc-guard');
      if (guardStyle) {
        guardStyle.remove();
      }
    });
  }, []);

  return <>{children}</>;
};

const mount = () => {
  ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
      <HydrationGuard>
        <App />
      </HydrationGuard>
    </React.StrictMode>
  );
};

// Keep the prerendered page on screen until its code is ready, so visitors never
// see it swapped for a loading screen. On failure, mount anyway: React retries the
// download and the error boundary handles it.
const pendingPage = preloadPageFor(window.location.pathname);
if (pendingPage) {
  // As a transition, React renders in small slices instead of blocking taps and scrolling
  pendingPage.catch(() => undefined).then(() => startTransition(mount));
} else {
  mount();
}
