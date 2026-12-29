import '@testing-library/jest-dom/vitest'
import { configure } from '@testing-library/react'

// The theme and mobile menus load as separate chunks. On a busy machine that
// import can pass the default 1 s wait, so findBy and waitFor get longer.
configure({ asyncUtilTimeout: 4000 })

// jsdom does not implement window.matchMedia. Stub it so code that reads
// prefers-color-scheme (src/lib/theme.ts's resolveTheme, and anything that
// consumes it, e.g. ThemeMenu) can run under test. Defaults to
// "no preference" (matches: false) since jsdom has no real OS theme.
if (typeof window.matchMedia !== 'function') {
  window.matchMedia = function matchMedia(query: string): MediaQueryList {
    return {
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    } as MediaQueryList
  }
}
