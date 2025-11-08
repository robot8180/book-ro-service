import React, { useEffect, useRef, useState } from "react";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "@/hooks/use-toast";

export default function PromoModal() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const shown = sessionStorage.getItem("promo_shown");
      if (shown) return;
    } catch (e) {}

    timeoutRef.current = window.setTimeout(() => setOpen(true), 5000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    // small delay to trigger entrance transition
    const id = window.setTimeout(() => setVisible(true), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  function maybeLater() {
    // Trigger a playful nudge and show a toast reminding about limited slots
    try {
      toast({
        title: "Wait — limited slots!",
        description: "You might miss out. Tap Call Now to book at ₹299.",
        // simple action element that dials
        action: (
          <a href="tel:+911169314185" className="inline-flex px-2 py-1 rounded bg-accent text-white text-sm font-semibold">Call</a>
        ),
      });
    } catch (e) {}

    const cta = document.querySelector('.floating-cta') as HTMLElement | null;
    const ticker = document.querySelector('.discount-ticker') as HTMLElement | null;
    const headerCall = document.querySelector('a[aria-label="Call Now +911169314185"]') as HTMLElement | null;

    if (cta) {
      cta.classList.add('highlight', 'nudge');
      setTimeout(() => cta.classList.remove('nudge'), 1500);
      setTimeout(() => cta.classList.remove('highlight'), 3000);
    }
    if (ticker) {
      ticker.classList.add('highlight');
      setTimeout(() => ticker.classList.remove('highlight'), 3000);
    }
    if (headerCall) {
      headerCall.classList.add('nudge');
      setTimeout(() => headerCall.classList.remove('nudge'), 1200);
    }

    // then close modal with existing close animation
    close();
  }

  function close() {
    setVisible(false);
    // allow exit animation before unmounting
    setTimeout(() => {
      setOpen(false);
      try {
        sessionStorage.setItem("promo_shown", "1");
      } catch (e) {}
    }, 220);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={close} />
      <div className={"relative z-10 max-w-md w-[90%] bg-white rounded-2xl shadow-2xl p-6 transform transition-all duration-200 " + (visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95")} role="dialog" aria-modal="true">
        <button aria-label="close" onClick={close} className="absolute top-3 right-3 rounded-full p-2 text-muted-foreground hover:bg-muted/20">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-foreground"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>

        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="rounded-full bg-accent/10 p-3 text-accent inline-flex items-center justify-center shadow">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">Limited Offer — Premium AMC</h3>
            <p className="mt-2 text-sm text-muted-foreground">Free health check & priority support. Book a technician visit at <span className="font-extrabold text-accent">₹ 299</span> only. Limited slots available.</p>

            <div className="mt-4 flex items-center gap-3">
              <a href="tel:+911169314185" onClick={close} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-amber-400 px-4 py-2 text-white font-semibold shadow">Book Now</a>
              <button onClick={maybeLater} className="px-3 py-2 text-sm rounded-md border border-border text-foreground">Maybe later</button>
            </div>

            <div className="mt-3 text-xs text-muted-foreground">You won't see this again this session.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
