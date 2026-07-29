import { useEffect, useId, useRef } from 'react';

const TURNSTILE_SCRIPT =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA';

let scriptPromise: Promise<void> | null = null;

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${TURNSTILE_SCRIPT}"]`,
    );
    const script = existing ?? document.createElement('script');

    const handleLoad = () => resolve();
    const handleError = () => {
      scriptPromise = null;
      reject(new Error('Verification could not be loaded.'));
    };

    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });
    if (!existing) {
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });

  return scriptPromise;
}

export function TurnstileChallenge({
  onTokenChange,
  resetKey,
}: {
  onTokenChange: (token: string | null) => void;
  resetKey: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const callbackRef = useRef(onTokenChange);
  const labelId = useId();
  const configuredSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const siteKey = configuredSiteKey
    || (!import.meta.env.PROD ? TURNSTILE_TEST_SITE_KEY : '');

  useEffect(() => {
    callbackRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    if (!siteKey || !containerRef.current) return;
    let cancelled = false;

    loadTurnstile()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          action: 'generate_itinerary',
          appearance: 'interaction-only',
          theme: 'auto',
          size: 'flexible',
          callback: (token) => callbackRef.current(token),
          'expired-callback': () => callbackRef.current(null),
          'timeout-callback': () => callbackRef.current(null),
          'error-callback': () => {
            callbackRef.current(null);
            return true;
          },
        });
      })
      .catch(() => callbackRef.current(null));

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
      callbackRef.current(null);
    };
  }, [siteKey]);

  useEffect(() => {
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      callbackRef.current(null);
    }
  }, [resetKey]);

  if (!siteKey) {
    return (
      <div className="turnstile-status turnstile-unavailable" role="alert">
        Trip verification is not configured. Please contact the site owner.
      </div>
    );
  }

  return (
    <div className="turnstile-panel" aria-labelledby={labelId}>
      <div>
        <strong id={labelId}>One quick security check</strong>
        <span>This helps us prevent automated itinerary requests.</span>
      </div>
      <div ref={containerRef} className="turnstile-widget" />
    </div>
  );
}
