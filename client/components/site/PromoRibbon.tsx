import React from "react";

export default function PromoRibbon() {
  return (
    <div className="mx-auto mt-8 w-full max-w-6xl px-4">
      <div className="rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-sky-500 text-white p-4 shadow-md ring-1 ring-border flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-white/90 text-amber-500 shadow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.56.37 1.46.8 2.6a1 1 0 0 1-.24 1L7.91 8.91a16 16 0 0 0 6 6l1.56-1.56a1 1 0 0 1 1-.24c1.13.43 2.03.68 2.59.8a1 1 0 0 1 .75 1V21z" fill="#f59e0b" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold">Limited slots — Book a call now</div>
            <div className="text-xs opacity-90">AMC plans from <span className="font-bold">Rs. 999</span>. <span className="ml-2 inline-block bg-white/20 px-2 py-0.5 rounded text-xs">Only few slots left</span></div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a href="tel:+911169314185" className="rounded-full bg-white text-accent px-4 py-2 font-semibold shadow">Call</a>
          <a href="tel:+911169314185" className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-white font-semibold">Book</a>
        </div>
      </div>
    </div>
  );
}
