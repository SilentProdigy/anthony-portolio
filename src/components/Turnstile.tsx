import { useEffect, useRef } from 'react';
type Widget = { render: (element: HTMLElement, options: { sitekey: string; action: string }) => string; remove: (id: string) => void };
export default function Turnstile({ siteKey }: { siteKey: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const getWidget = () => (window as Window & { turnstile?: Widget }).turnstile;
    let widgetId: string | undefined;
    const mount = () => {
      const widget = getWidget();
      if (widget && host.current && widgetId === undefined) widgetId = widget.render(host.current, { sitekey: siteKey, action: 'portfolio_inquiry' });
    };
    let script = document.querySelector<HTMLScriptElement>('script[data-portfolio-turnstile]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.dataset.portfolioTurnstile = 'true';
      document.head.appendChild(script);
    }
    script.addEventListener('load', mount);
    mount();
    return () => {
      script.removeEventListener('load', mount);
      if (widgetId !== undefined) getWidget()?.remove(widgetId);
    };
  }, [siteKey]);
  return <div ref={host} className="lead-verification" aria-label="Spam protection" />;
}
