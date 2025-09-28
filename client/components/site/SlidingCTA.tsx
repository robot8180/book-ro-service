import React, { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";

export default function SlidingCTA() {
  const [menuVisible, setMenuVisible] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) setMenuVisible(false);
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuVisible(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  function handleCall() {
    window.location.href = "tel:+911169314185";
  }

  return (
    <>
      <a
        href="tel:+911169314185"
        className="floating-cta"
        aria-label="Call Now +91 11 6934 185"
        role="button"
        onClick={(e) => {
          // keep default behavior, but also prevent accidental double actions
          e.currentTarget.blur();
        }}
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
      </a>

      {menuVisible && (
        <div
          ref={menuRef}
          className="fixed z-60 w-44 rounded-lg border bg-white p-2 shadow-lg"
          style={{ right: 56, bottom: 56 }}
          role="menu"
          aria-label="Call actions"
        >
          <button className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10" onClick={handleCall}>
            Call +91 11 6934 185
          </button>
          <button
            className="mt-1 w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10"
            onClick={() => {
              navigator.clipboard?.writeText("+911169314185");
              setMenuVisible(false);
            }}
          >
            Copy number
          </button>
        </div>
      )}
    </>
  );
}
