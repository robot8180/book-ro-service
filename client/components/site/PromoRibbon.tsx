import React, { useState } from "react";

export default function PromoRibbon() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div style={{ position: 'fixed', left: 12, right: 12, bottom: 'calc(env(safe-area-inset-bottom, 12px) + 12px)', zIndex: 140000, display: 'flex', justifyContent: 'center', pointerEvents: 'auto', transform: 'translateY(-4px)' }}>
      <div className="mx-auto w-full max-w-[980px] rounded-3xl overflow-visible" style={{ boxSizing: 'border-box', paddingLeft: 6, paddingRight: 6 }}>
        <div className="relative bg-gradient-to-r from-amber-400 via-amber-300 to-sky-500 text-white rounded-3xl p-3 sm:p-4 shadow-2xl ring-1 ring-border flex items-center justify-between gap-4" style={{ minHeight: 64 }}>
          <button onClick={() => setVisible(false)} className="absolute right-3 top-3 rounded-full bg-white/20 p-1 text-white hover:bg-white/30">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>

          <div className="flex items-center gap-4">
            <div className="h-14 w-14 flex items-center justify-center rounded-full bg-white/95 text-amber-500 shadow-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.56.37 1.46.8 2.6a1 1 0 0 1-.24 1L7.91 8.91a16 16 0 0 0 6 6l1.56-1.56a1 1 0 0 1 1-.24c1.13.43 2.03.68 2.59.8a1 1 0 0 1 .75 1V21z" fill="#f59e0b" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-semibold">Limited slots — Book a call now</div>
              <div className="text-xs opacity-95 mt-1">AMC plans from <span className="font-bold">Rs. 999</span>. <span className="ml-2 inline-block bg-white/20 px-2 py-0.5 rounded text-xs">Only few slots left</span></div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+911169314185" className="rounded-full bg-white text-accent px-4 py-2 font-semibold shadow">Call</a>
            <a href="tel:+911169314185" className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-white font-semibold">Book</a>
          </div>
        </div>
      </div>
    </div>
  );
}
