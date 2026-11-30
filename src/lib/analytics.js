const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

let initialized = false;

export function initAnalytics() {
  if (initialized || !measurementId || typeof window === 'undefined') return false;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  return true;
}

export function trackEvent(name, parameters = {}) {
  if (!initialized || typeof window.gtag !== 'function') return;
  window.gtag('event', name, parameters);
}
