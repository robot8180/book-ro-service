import { Phone } from "lucide-react";

export default function SlidingCTA() {
  return (
    <a
      href="tel:+911169314185"
      className="floating-cta"
      aria-label="Call Now +91 11 6934 185"
      role="button"
    >
      <span className="bg flex items-center justify-center">
        <span className="ring" aria-hidden />
        <Phone className="h-5 w-5 text-white" />
      </span>
      <span className="label">Call Now<br/><span className="text-xs font-medium">+91 11 6934 185</span></span>
    </a>
  );
}
