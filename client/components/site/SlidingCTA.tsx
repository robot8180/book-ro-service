import { Phone } from "lucide-react";

export default function SlidingCTA() {
  return (
    <a
      href="tel:+911169314185"
      className="fixed right-4 bottom-8 z-50 hidden items-center gap-3 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-lg hover:opacity-95 sm:flex cta-slide"
      aria-label="Call Now"
    >
      <Phone className="h-5 w-5" />
      <span className="whitespace-nowrap">Call Now: +91 11 6934 185</span>
    </a>
  );
}
