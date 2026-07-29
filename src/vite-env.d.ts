/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TURNSTILE_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  turnstile?: {
    render: (
      container: HTMLElement,
      options: {
        sitekey: string;
        action: string;
        appearance: string;
        theme: string;
        size: string;
        callback: (token: string) => void;
        'expired-callback': () => void;
        'timeout-callback': () => void;
        'error-callback': () => boolean;
      },
    ) => string;
    reset: (widgetId: string) => void;
    remove: (widgetId: string) => void;
  };
}
