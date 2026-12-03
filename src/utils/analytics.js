const STORAGE_KEY = 'wf_portfolio_metrics_v1';

function isDoNotTrackEnabled() {
  if (typeof navigator === 'undefined') return false;
  return navigator.doNotTrack === '1' || window.doNotTrack === '1';
}

function readMetrics() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore storage read failures
  }
  return { pageViews: 0, interactions: 0, routes: {}, events: {} };
}

function writeMetrics(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota failures
  }
}

export function trackPageView(pathname) {
  if (isDoNotTrackEnabled()) return;
  const route = pathname || '/';
  const data = readMetrics();
  data.pageViews += 1;
  data.routes[route] = (data.routes[route] || 0) + 1;
  writeMetrics(data);

  if (typeof window !== 'undefined' && typeof window.va === 'function') {
    window.va('pageview', { path: route });
  }
}

export function trackEvent(name, detail = '') {
  if (isDoNotTrackEnabled()) return;
  const data = readMetrics();
  data.interactions += 1;
  const key = detail ? `${name}:${detail}` : name;
  data.events[key] = (data.events[key] || 0) + 1;
  writeMetrics(data);

  if (typeof window !== 'undefined' && typeof window.va === 'function') {
    window.va('event', { name, detail });
  }
}

export function getAnalyticsSnapshot() {
  const data = readMetrics();
  return {
    pageViews: data.pageViews,
    interactions: data.interactions,
    uniqueSectionsVisited: Object.keys(data.routes).length
  };
}
