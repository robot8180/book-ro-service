import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, CalendarCheck } from "lucide-react";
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
        className={`fixed right-4 top-[calc(50%+48px)] z-[60] ${bookingOpen ? "hidden" : "flex"} h-14 w-14 flex-col items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg hover:bg-orange-600 transition-transform duration-200 hover:scale-105 active:scale-95 touch-manipulation sm:h-16 sm:w-16`}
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

      <a
        href="https://wa.me/917676096406?text=Hello%2C%20I%20need%20my%20water%20purifier%20repaired.%20Please%20schedule%20a%20technician%20visit%20at%20my%20location.%20Thank%20you!"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed right-4 top-[calc(50%-40px)] z-[60] ${bookingOpen ? "hidden" : "flex"} h-14 w-14 flex-col items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 touch-manipulation sm:h-16 sm:w-16`}
        aria-label="Chat on WhatsApp"
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <span className="absolute inset-0 rounded-2xl bg-[#25D366] opacity-50 animate-ping" aria-hidden />
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 sm:h-6 sm:w-6">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-wide sm:text-[9px]">Chat</span>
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
          <a
            href="https://wa.me/+917676096406"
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
