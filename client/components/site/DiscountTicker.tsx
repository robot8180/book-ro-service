import React, { useEffect, useState } from "react";

export default function DiscountTicker({ days = 3 }: { days?: number }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const deadline = Date.now() + days * 24 * 60 * 60 * 1000;
    return Math.max(0, deadline - Date.now());
  });

  useEffect(() => {
    const deadline = Date.now() + days * 24 * 60 * 60 * 1000;
    function tick() {
      setTimeLeft(Math.max(0, deadline - Date.now()));
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [days]);

  const daysLeft = Math.floor(timeLeft / (24 * 60 * 60 * 1000));
  const hoursLeft = Math.floor((timeLeft % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const minsLeft = Math.floor((timeLeft % (60 * 60 * 1000)) / (60 * 1000));
  const secsLeft = Math.floor((timeLeft % (60 * 1000)) / 1000);

  // small helper to format
  function two(n: number) {
    return String(n).padStart(2, "0");
  }

  return (
    <div className="mx-auto discount-ticker mt-4 max-w-4xl rounded-xl p-4 shadow-lg ring-1 ring-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-gradient-to-r from-sky-50 to-violet-50 animate-[pulse_6s_ease-in-out_infinite]" style={{ backgroundBlendMode: 'multiply' }}>
      <div className="flex items-start sm:items-center gap-3">
        <div className="rounded-full bg-accent/20 p-2 text-accent inline-flex items-center justify-center shadow-md animate-pulse">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div>
          <div className="text-sm sm:text-base font-semibold">Limited time: <span className="text-accent">Premium AMC</span> — Free health check & priority support</div>
          <div className="text-xs text-muted-foreground mt-1">Book technician visit at <span className="font-extrabold text-accent">₹ 299</span> only — <span className="ml-1 inline-block bg-white text-accent px-2 py-0.5 rounded text-xs font-semibold">Limited slots</span></div>
        </div>
      </div>

      <div className="mt-3 sm:mt-0 ml-0 sm:ml-auto flex items-center gap-3 font-mono text-sm">
        <div className="inline-flex items-center gap-2 rounded-md bg-white/95 px-2 py-1 text-foreground shadow-sm animate-pulse animate-pulse">
          <span className="ticker-number" key={daysLeft}>{two(daysLeft)}</span>
          <span className="text-xs text-muted-foreground">d</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-md bg-white/95 px-2 py-1 text-foreground shadow-sm animate-pulse">
          <span className="ticker-number" key={hoursLeft}>{two(hoursLeft)}</span>
          <span className="text-xs text-muted-foreground">h</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-md bg-white/95 px-2 py-1 text-foreground shadow-sm animate-pulse">
          <span className="ticker-number" key={minsLeft}>{two(minsLeft)}</span>
          <span className="text-xs text-muted-foreground">m</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-md bg-white/95 px-2 py-1 text-foreground shadow-sm animate-pulse">
          <span className="ticker-number" key={secsLeft}>{two(secsLeft)}</span>
          <span className="text-xs text-muted-foreground">s</span>
        </div>
        <a href="tel:+911169314185" className="ml-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-amber-400 px-4 py-2 text-white font-semibold shadow-lg transform transition-transform hover:scale-105">Book Now</a>
      </div>
    </div>
  );
}
