import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function BookingPrompt() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [time, setTime] = useState("");
  const [slots, setSlots] = useState<number>(8);
  const mounted = useRef(true);

  useEffect(() => {
    // reduce slots slowly to create urgency
    const id = setInterval(() => {
      setSlots((s) => Math.max(1, s - (Math.random() > 0.85 ? 1 : 0)));
    }, 7000);
    return () => {
      clearInterval(id);
      mounted.current = false;
    };
  }, []);

  function openModal() {
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
  }

  function validatePhone(p: string) {
    const digits = p.replace(/[^0-9]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !validatePhone(phone)) {
      toast.error("Please enter a valid name and phone number");
      return;
    }

    // simulate sending booking request
    toast.success("Thanks! Your booking request is received. We'll call you shortly.");
    // Optionally clear form
    setName("");
    setPhone("");
    setTime("");
    setOpen(false);
  }

  return (
    <>
      {/* Sticky booking banner for md+ */}
      <div className="hidden md:flex fixed inset-x-0 bottom-4 justify-center z-50 pointer-events-auto px-4">
        <div className="w-full max-w-[1100px] rounded-xl bg-gradient-to-r from-accent to-primary p-4 shadow-xl ring-1 ring-border text-white flex items-center justify-between gap-4" style={{ paddingBottom: 'env(safe-area-inset-bottom, 12px)' }}>
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-white/10 p-3">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.56.37 1.46.8 2.6a1 1 0 0 1-.24 1L7.91 8.91a16 16 0 0 0 6 6l1.56-1.56a1 1 0 0 1 1-.24c1.13.43 2.03.68 2.59.8a1 1 0 0 1 .75 1V21z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <div className="text-sm font-semibold">Limited slots — Book a call now</div>
              <div className="text-xs opacity-90">AMC plans from <span className="font-bold">Rs. 999</span>. <span className="ml-2 inline-block bg-white/20 px-2 py-0.5 rounded text-xs">Only {slots} slots left</span></div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+911169314185" className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-accent shadow hover:scale-105 transform transition">Call Now</a>
            <button onClick={openModal} className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 transition">Book a Call</button>
          </div>
        </div>
      </div>

      {/* Mobile floating button */}
      <div className="md:hidden fixed right-4 bottom-[calc(env(safe-area-inset-bottom,12px)+12px)] z-50 flex flex-col items-end gap-3 pointer-events-auto">
        <div className="flex items-center gap-3">
          <a href="tel:+911169314185" className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-3 text-sm font-semibold text-white shadow-lg">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="-ml-0.5">
              <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.56.37 1.46.8 2.6a1 1 0 0 1-.24 1L7.91 8.91a16 16 0 0 0 6 6l1.56-1.56a1 1 0 0 1 1-.24c1.13.43 2.03.68 2.59.8a1 1 0 0 1 .75 1V21z" fill="currentColor"/>
            </svg>
          </a>
          <button onClick={openModal} className="rounded-full bg-white/90 px-3 py-2 text-sm font-semibold text-accent shadow-lg">Book</button>
        </div>
        <div className="w-[140px] rounded-md bg-gradient-to-r from-accent to-primary text-white px-3 py-2 text-xs text-center shadow">Only {slots} slots left • AMC from Rs. 999</div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
          <div className="relative max-w-md w-full rounded-xl bg-background p-6 shadow-lg ring-1 ring-border">
            <h3 className="text-lg font-bold text-foreground">Book a Call</h3>
            <p className="mt-1 text-sm text-muted-foreground">Enter your details and we'll call you within 24 hours.</p>
            <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
              <label className="text-sm text-muted-foreground">Full name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-md border px-3 py-2 bg-input text-foreground" />

              <label className="text-sm text-muted-foreground">Phone number</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. +919912345678" className="w-full rounded-md border px-3 py-2 bg-input text-foreground" />

              <label className="text-sm text-muted-foreground">Preferred time (optional)</label>
              <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="e.g. Tomorrow 10-12" className="w-full rounded-md border px-3 py-2 bg-input text-foreground" />

              <div className="mt-2 flex items-center justify-between">
                <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white">Request Call</button>
                <button type="button" onClick={() => { navigator.clipboard?.writeText('+911169314185'); toast('Number copied to clipboard'); }} className="text-sm text-muted-foreground">Copy number</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
