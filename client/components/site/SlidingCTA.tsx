import React, { useEffect, useRef, useState } from "react";
import React, { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";

export default function SlidingCTA() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [highlight, setHighlight] = useState(false);
  const [promoVisible, setPromoVisible] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const promoTimer = useRef<number | null>(null);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) {
        setMenuVisible(false);
        setHighlight(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuVisible(false);
        setHighlight(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onEsc);

    // show promo briefly every 10s
    promoTimer.current = window.setInterval(() => {
      setPromoVisible(true);
      window.setTimeout(() => setPromoVisible(false), 4200);
    }, 10000) as unknown as number;

    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onEsc);
      if (promoTimer.current) window.clearInterval(promoTimer.current);
    };
  }, []);

  function onContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    setPos({ x: e.clientX, y: e.clientY });
    setMenuVisible(true);
    setHighlight(true);
  }

  function handleCall() {
    window.location.href = "tel:+911169314185";
  }

  return (
    <>
      <a
        href="tel:+911169314185"
        className={`floating-cta ${highlight ? "highlight" : ""}`}
        aria-label="Call Now +91 11 6934 185"
        role="button"
        onContextMenu={onContextMenu}
        onMouseEnter={() => { setHighlight(true); setPromoVisible(false); }}
        onMouseLeave={() => setHighlight(false)}
      >
        <span className="bg flex items-center justify-center">
          <span className="ring" aria-hidden />
          <Phone className="h-5 w-5 text-white" />
        </span>
        <span className="label">
          Call Now
          <br />
          <span className="text-xs font-medium">+91 11 6934 185</span>
        </span>
        <span className="click-badge">Click to call</span>

        {/* promo bubble */}
        <span className={`absolute -right-24 top-1/2 hidden sm:flex w-44 p-2 rounded-lg items-center justify-center text-sm font-semibold text-white transform -translate-y-1/2 transition-all ${promoVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} bg-gradient-to-r from-accent to-primary`}>AMC from ₹999 — Book Now</span>
      </a>

      {menuVisible && (
        <div
          ref={menuRef}
          className="fixed z-60 w-44 rounded-lg border bg-white p-2 shadow-lg"
          style={{ left: pos.x, top: pos.y }}
          role="menu"
          aria-label="Call actions"
        >
          <button
            className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10"
            onClick={handleCall}
          >
            Call +91 11 6934 185
          </button>
          <button
            className="mt-1 w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10"
            onClick={() => {
              // copy number
              navigator.clipboard?.writeText("+911169314185");
              setMenuVisible(false);
              setHighlight(false);
            }}
          >
            Copy number
          </button>
        </div>
      )}
    </>
  );
}
