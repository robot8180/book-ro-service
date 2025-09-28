import React, { useEffect, useState } from "react";

import React, { useEffect, useState } from "react";

export default function PromoRibbon() {
  const [visible, setVisible] = useState(false); // controls whether the popup is shown
  const [mounted, setMounted] = useState(false);
  const [slots, setSlots] = useState<number>(5); // dynamic slots counter

  useEffect(() => {
    // avoid running during SSR
    setMounted(true);
    if (typeof window === "undefined") return;
    if (localStorage.getItem("promoDismissed") === "1") return; // don't auto-show if dismissed

    // inject animation CSS once
    const css = `@keyframes promoPop {0%{transform:translateY(12px) translateX(120%) scale(.98);opacity:0;}60%{transform:translateY(-6px) translateX(-6%) scale(1.02);opacity:1;}100%{transform:translateY(0) translateX(0) scale(1);opacity:1;}} .promo-visible{animation:promoPop 650ms cubic-bezier(.2,.9,.2,1);} @keyframes promoPulse{0%{transform:scale(1);}50%{transform:scale(1.04);}100%{transform:scale(1);} } .promo-call{animation:promoPulse 2200ms infinite;}`;
    const styleEl = document.createElement('style');
    styleEl.id = 'promo-ribbon-styles';
    styleEl.innerHTML = css;
    document.head.appendChild(styleEl);

    const id = window.setTimeout(() => setVisible(true), 5000); // show after 5s

    // decrement slots slowly to simulate limited availability (but never below 1)
    const slotsInterval = window.setInterval(() => {
      setSlots((s) => Math.max(1, s - (Math.random() > 0.78 ? 1 : 0)));
    }, 8000);

    return () => {
      window.clearTimeout(id);
      window.clearInterval(slotsInterval);
      const el = document.getElementById('promo-ribbon-styles');
      if (el) el.remove();
    };
  }, []);

  function closeAndDismiss() {
    setVisible(false);
    try {
      localStorage.setItem("promoDismissed", "1");
    } catch (e) {
      // ignore
    }
  }

  if (!mounted) return null; // don't render on server

  return (
    <div
      aria-hidden={!visible}
      style={{
        position: "fixed",
        right: 16,
        bottom: "calc(env(safe-area-inset-bottom, 12px) + 96px)",
        transform: visible ? "translateX(0)" : "translateX(120%)",
        transition: "transform 420ms cubic-bezier(.2,.9,.2,1), opacity 300ms ease",
        opacity: visible ? 1 : 0,
        zIndex: 140000,
        pointerEvents: visible ? "auto" : "none",
        width: "min(520px, calc(100% - 48px))",
        maxWidth: 520,
      }}
    >
      <div className="rounded-3xl overflow-visible" style={{ boxSizing: "border-box" }}>
        <div
          className={`relative bg-gradient-to-r from-amber-400 via-amber-300 to-sky-500 text-white rounded-3xl p-3 sm:p-4 shadow-2xl ring-1 ring-border flex items-center justify-between gap-4 ${visible ? 'promo-visible' : ''}`}
          style={{ minHeight: 72, transform: visible ? 'translateY(0)' : undefined }}
        >
          <button
            onClick={closeAndDismiss}
            aria-label="Close promo"
            className="absolute right-3 top-3 rounded-full bg-white/20 p-1 text-white hover:bg-white/30"
            style={{ zIndex: 2 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex items-center gap-4">
            <div className="h-14 w-14 flex items-center justify-center rounded-full bg-white/95 text-amber-500 shadow-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.56.37 1.46.8 2.6a1 1 0 0 1-.24 1L7.91 8.91a16 16 0 0 0 6 6l1.56-1.56a1 1 0 0 1 1-.24c1.13.43 2.03.68 2.59.8a1 1 0 0 1 .75 1V21z" fill="#f59e0b" />
              </svg>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-semibold leading-snug">Limited slots — <span className="underline decoration-white/30">Book a call now</span></div>
              <div className="text-sm sm:text-base opacity-95 mt-1">AMC plans from <span className="font-bold">Rs. 999</span>. <span className="ml-2 inline-block bg-white text-accent px-2 py-0.5 rounded text-xs font-semibold">{slots} slots left</span></div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+911169314185" className="rounded-full bg-white text-accent px-4 py-2 font-semibold shadow promo-call">Call</a>
            <a href="tel:+911169314185" className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-white font-semibold">Book</a>
          </div>
        </div>
      </div>
    </div>
  );
}
