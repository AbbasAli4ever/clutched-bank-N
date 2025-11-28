"use client";

import { useEffect } from 'react';

export default function PerformanceOptimizer() {
  useEffect(() => {
    // Disable passive event listeners for better scroll performance
    const addPassiveEventListener = () => {
      if (typeof window !== 'undefined') {
        // Override passive listeners
        const supportsPassive = (() => {
          let passive = false;
          try {
            const opts = Object.defineProperty({}, 'passive', {
              get: () => { passive = true; return passive; }
            });
            window.addEventListener('test', null as any, opts);
            window.removeEventListener('test', null as any, opts);
          } catch (e) {}
          return passive;
        })();

        if (supportsPassive) {
          // Make scroll events passive
          const originalAddEventListener = EventTarget.prototype.addEventListener;
          EventTarget.prototype.addEventListener = function (
            type: string,
            listener: any,
            options?: any
          ) {
            if (type === 'touchstart' || type === 'touchmove' || type === 'wheel' || type === 'mousewheel') {
              const opts = typeof options === 'object' ? { ...options } : {};
              opts.passive = opts.passive !== false;
              return originalAddEventListener.call(this, type, listener, opts);
            }
            return originalAddEventListener.call(this, type, listener, options);
          };
        }
      }
    };

    addPassiveEventListener();

    // Request idle callback for non-critical tasks
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        // Prefetch critical resources
        const links = document.querySelectorAll('link[rel="stylesheet"]');
        links.forEach((link) => {
          if (link instanceof HTMLLinkElement) {
            link.setAttribute('importance', 'high');
          }
        });
      });
    }

    // Enable GPU rasterization
    if (document.body) {
      document.body.style.transform = 'translateZ(0)';
    }
  }, []);

  return null;
}
