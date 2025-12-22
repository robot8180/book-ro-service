import React, { useEffect, useRef, useState } from "react";
import { Phone, MessageCircle } from "lucide-react";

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
    window.location.href = "tel:02269621807";
  }

  return (
    <>
      <a
        href="tel:02269621807"
        className="floating-cta"
        aria-label="Call Now 022-6962-1807"
        role="button"
        onClick={(e) => {
          e.currentTarget.blur();
        }}
      >
        <span className="bg flex items-center justify-center">
          <span className="ring" aria-hidden />
          <Phone className="h-6 w-6 text-white" />
        </span>
        <span className="label">
          Call Now
          <br />
          <span className="text-xs font-medium hidden sm:inline">
            022-6962-1807
          </span>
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
          <button
            className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10"
            onClick={handleCall}
          >
            Call 022-6962-1807
          </button>
          <a
            href="https://wa.me/+912269621807"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center gap-2 w-full rounded-md px-3 py-2 text-left text-sm hover:bg-[#25D366]/10 hover:text-[#25D366] transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Booking
          </a>
          <button
            className="mt-1 w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10"
            onClick={() => {
              navigator.clipboard?.writeText("02269621807");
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
