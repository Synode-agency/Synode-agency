'use client';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    NexusShowcase?: {
      mount: (el: HTMLElement, opts?: { logo?: string; controls?: boolean; autoplay?: boolean }) => {
        play(): void; pause(): void; restart(): void; destroy(): void;
      };
    };
  }
}

const BASE = '/nexus';

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    if (window.NexusShowcase) return resolve();
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) { existing.addEventListener('load', () => resolve()); return; }
    const s = document.createElement('script');
    s.src = src; s.async = true; s.onload = () => resolve(); s.onerror = reject;
    document.body.appendChild(s);
  });
}

export default function NexusShowcase({ controls = false, className }: { controls?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let inst: { destroy(): void } | undefined;
    let cancelled = false;
    if (!document.querySelector(`link[href="${BASE}/nexus-showcase.css"]`)) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `${BASE}/nexus-showcase.css`; document.head.appendChild(l);
    }
    loadScript(`${BASE}/nexus-showcase.js`).then(() => {
      if (!cancelled && ref.current && window.NexusShowcase) {
        inst = window.NexusShowcase.mount(ref.current, { logo: `${BASE}/assets/nexus-logo-silver.png`, controls });
      }
    });
    return () => { cancelled = true; inst?.destroy(); };
  }, [controls]);
  return <div ref={ref} className={className} aria-label="Démonstration animée du logiciel Nexus" role="img" />;
}
