// Page counter (GoatCounter). Off unless VITE_GOATCOUNTER_URL is set at build
// time. Sends only a route name and the referring site: never the hash
// payload, a build, prices, results or a local build id. No cookies, no
// storage, no third-party script. Skipped on localhost and when the browser
// asks not to be tracked.
import { useEffect } from 'react';
import type { Route } from './route';

const endpoint = import.meta.env.VITE_GOATCOUNTER_URL;

export function routePath(route: Route): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'mission':
      return `/mission/${route.id}`;
    case 'concept':
      return `/concept/${route.id}`;
    case 'builds':
      return '/build';
    case 'build':
      return '/build/edit';
    case 'buildImport':
      return '/build/import';
    default:
      return `/${route.name}`;
  }
}

function optedOut(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === '1';
}

function isLocal(): boolean {
  return location.protocol === 'file:' || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname);
}

// Only the referring site's origin, never its full URL.
function referrerOrigin(): string {
  try {
    const ref = new URL(document.referrer);
    return ref.origin === location.origin ? '' : ref.origin;
  } catch {
    return '';
  }
}

export function countPage(path: string): void {
  if (!endpoint || isLocal() || optedOut()) return;
  const params = new URLSearchParams({ p: path, r: referrerOrigin(), rnd: Math.random().toString(36).slice(2, 7) });
  try {
    navigator.sendBeacon(`${endpoint}?${params.toString()}`);
  } catch {
    // Counting is best effort and never affects the app.
  }
}

export function usePageCounter(route: Route): void {
  const path = routePath(route);
  useEffect(() => {
    countPage(path);
  }, [path]);
}
