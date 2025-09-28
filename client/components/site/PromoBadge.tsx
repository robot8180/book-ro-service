import React, { useState } from "react";
import React, { useState } from "react";
import { toast } from "sonner";

export default function PromoBadge() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function validatePhone(p: string) {
    const digits = p.replace(/[^0-9]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }

  function submitBooking(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !validatePhone(phone)) {
      toast.error("Please enter a valid name and phone number");
      return;
    }
    toast.success("Thanks! We'll call you soon to confirm the booking.");
    setName("");
    setPhone("");
    setOpen(false);
  }

  return (
    <>
      <button
        aria-label="Open promotion"
        onClick={() => setOpen(true)}
        style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 120000 }}
        className="inline-flex items-center gap-3 rounded-full bg-accent px-4 py-2 text-white shadow-lg hover:scale-105 transition-transform"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="-ml-0.5">
          <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.56.37 1.46.8 2.6a1 1 0 0 1-.24 1L7.91 8.91a16 16 0 0 0 6 6l1.56-1.56a1 1 0 0 1 1-.24c1.13.43 2.03.68 2.59.8a1 1 0 0 1 .75 1V21z" fill="currentColor"/>
        </svg>
        <span className="text-sm font-semibold">AMC from ₹999 — Book</span>
      </button>

      {open && (
        <div className="fixed inset-0 flex items-end justify-center sm:items-center sm:justify-center p-4" style={{ zIndex: 130000 }}>
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-lg ring-1 ring-border">
            <h3 className="text-lg font-bold">Book a Call</h3>
            <p className="mt-1 text-sm text-muted-foreground">Leave your details and we will call to schedule.</p>
            <form onSubmit={submitBooking} className="mt-4 grid gap-3">
              <label className="text-sm text-muted-foreground">Full name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-md border px-3 py-2 bg-input text-foreground" />

              <label className="text-sm text-muted-foreground">Phone number</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. +919912345678" className="w-full rounded-md border px-3 py-2 bg-input text-foreground" />

              <div className="mt-4 flex items-center justify-between">
                <a href="tel:+911169314185" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white">Call Now</a>
                <button type="submit" className="inline-flex items-center gap-2 rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent">Request Call</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
