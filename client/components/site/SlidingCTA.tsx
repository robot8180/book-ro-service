import { Phone } from "lucide-react";

export default function SlidingCTA() {
  return (
    <a
      href="tel:+911169314185"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-lg hover:opacity-95 cta-slide"
      aria-label="Call Now +91 11 6934 185"
      role="button"
    >
      <Phone className="h-5 w-5" />
      <span className="whitespace-nowrap">Call Now: +91 11 6934 185</span>
    </a>
  );
}
