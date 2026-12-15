'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { classifyReferral } from '@/utils/aiReferral';

const ga4Id = (process.env.NEXT_PUBLIC_GA4_ID || '').trim();

function emitEvent(eventName: string, params: Record<string, string>) {
  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, params);
  } else {
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ event: eventName, ...params });
  }
}

export function AnalyticsTracker() {
  useEffect(() => {
    try {
      const classified = classifyReferral({
        referrer: document.referrer,
        search: window.location.search,
      });
      if (classified.source !== 'unknown') {
        sessionStorage.setItem('nx_ai_source', classified.source);
        sessionStorage.setItem('nx_ai_via', classified.via);
        sessionStorage.setItem('nx_ai_landing', window.location.pathname);
        emitEvent('ai_referral_landing', {
          ai_source: classified.source,
          ai_confidence: classified.confidence,
          ai_via: classified.via,
          landing_path: window.location.pathname,
        });
      }
    } catch {
      // ignore storage errors
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (!href.includes('wa.me/') && !href.includes('api.whatsapp.com/send')) return;

      let aiSource = 'unknown';
      let aiLanding = '';
      try {
        aiSource = sessionStorage.getItem('nx_ai_source') || 'unknown';
        aiLanding = sessionStorage.getItem('nx_ai_landing') || '';
      } catch {
        // ignore
      }

      const ctaText = (anchor.textContent || anchor.getAttribute('aria-label') || 'whatsapp_cta')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80);

      emitEvent('whatsapp_click', {
        page_path: window.location.pathname,
        cta_text: ctaText,
        ai_source: aiSource,
        ai_landing_path: aiLanding,
        link_type: href.includes('api.whatsapp.com/send') ? 'share' : 'lead',
      });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!ga4Id) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
        strategy="afterInteractive"
      />
      <Script id="nexora-ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('js', new Date());
gtag('config', '${ga4Id}', { send_page_view: true });`}
      </Script>
    </>
  );
}
