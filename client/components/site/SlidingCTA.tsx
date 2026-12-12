import React, { useEffect, useRef, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import BookingForm from "./BookingForm";

export default function SlidingCTA() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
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
    window.location.href = "tel:+917676096406";
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setBookingOpen(true)}
        className={`fixed right-4 top-[calc(50%-40px)] z-[60] ${bookingOpen ? "hidden" : "flex"} h-14 w-14 flex-col items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg hover:bg-orange-600 transition-transform duration-200 hover:scale-105 active:scale-95 touch-manipulation sm:h-16 sm:w-16`}
        aria-label="Book a service"
        data-track="Floating Book"
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <CalendarCheck className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-wide sm:text-[9px]">Book</span>
      </button>

      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl border-0 bg-transparent p-0 text-white shadow-none">
          <DialogTitle className="sr-only">Book an RO service</DialogTitle>
          <div className="text-foreground">
            <BookingForm onSuccess={() => setBookingOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>

      <a
        href="tel:+917676096406"
        className={`fixed right-4 top-[calc(50%-128px)] z-[60] ${bookingOpen ? "hidden" : "flex"} h-14 w-14 flex-col items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 touch-manipulation sm:h-16 sm:w-16`}
        aria-label="Call Now"
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ring-icon h-5 w-5 sm:h-6 sm:w-6"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-wide sm:text-[9px]">Call</span>
      </a>



      {menuVisible && (
        <div
          ref={menuRef}
          className="fixed z-60 w-44 rounded-lg border bg-white p-2 shadow-lg"
          style={{ right: 56, bottom: 56 }}
          role="menu"
          aria-label="Call actions"
        >
          <button className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10" onClick={handleCall} data-event="call">
            Call +91 76760 96406
          </button>
          <button
            className="mt-1 w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted/10"
            onClick={() => {
              navigator.clipboard?.writeText("+91 76760 96406");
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
