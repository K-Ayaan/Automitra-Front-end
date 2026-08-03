import { useLayoutEffect } from 'react';

let lockCount = 0;

/**
 * Prevents the page behind a modal from scrolling. Reference-counted so nested
 * or stacked modals don't unlock the body early.
 */
export function useLockBodyScroll(active: boolean): void {
  useLayoutEffect(() => {
    if (!active) return;

    if (lockCount === 0) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.dataset.scrollLocked = '';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    }
    lockCount += 1;

    return () => {
      lockCount -= 1;
      if (lockCount === 0) {
        delete document.body.dataset.scrollLocked;
        document.body.style.paddingRight = '';
      }
    };
  }, [active]);
}
