import React, { useEffect, useRef, useState } from "react";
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

      {/* WhatsApp floating button on the right */}
      <a
        href="https://wa.me/918519958180"
        className="floating-wa"
        aria-label="Chat on WhatsApp 08519958180"
        role="button"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.currentTarget.blur()}
      >
        <span className="bg flex items-center justify-center">
          <span className="ring" aria-hidden />
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
            <path d="M21.7 20.3l-4.2-1.1a8.9 8.9 0 0 1-4.3-2.4 8.9 8.9 0 0 1-2.4-4.3L9 8.5 4.8 9.6A9 9 0 1 0 21.7 20.3z" fill="#25D366" opacity="0"/>
            <path d="M20.52 3.48A11 11 0 1 0 3.9 17.2L3 21.5l4.38-1.15A11 11 0 0 0 20.52 3.48z" fill="currentColor" />
            <path d="M17.6 14.2c-.3-.15-1.76-.86-2.04-.95-.28-.1-.48-.15-.69.15-.2.3-.8.95-.98 1.14-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.8-1.67-2.1-.17-.3-.02-.46.13-.6.13-.12.3-.32.45-.48.15-.15.2-.25.3-.42.1-.17.05-.32-.02-.46-.07-.15-.69-1.66-.95-2.27-.25-.58-.5-.5-.69-.5-.18 0-.38-.02-.58-.02-.2 0-.52.07-.8.32-.28.25-1.06 1.03-1.06 2.5 0 1.46 1.09 2.87 1.24 3.07.15.2 2.14 3.46 5.18 4.85 3.04 1.4 3.04.93 3.59.88.55-.05 1.76-.72 2.01-1.4.25-.68.25-1.26.18-1.4-.07-.14-.28-.22-.58-.37z" fill="#fff" />
          </svg>
        </span>
        <span className="label">
          WhatsApp
          <br />
          <span className="text-xs font-medium">08519958180</span>
        </span>
        <span className="click-badge">Chat on WhatsApp</span>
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
