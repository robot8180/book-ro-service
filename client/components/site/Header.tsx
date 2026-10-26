import { Link, NavLink } from "react-router-dom";
import { Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

function Brand() {
  return (
    <Link to="/" className="flex items-center font-extrabold text-base md:text-lg text-primary">
      RO Service
    </Link>
  );
}

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-primary/15 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container flex h-16 items-center justify-between">
        <Brand />
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `transition-colors hover:text-primary ${isActive ? "text-primary" : "text-foreground/70"}`
              }
              end
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="tel:7676096406"
            className="md:hidden inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow hover:bg-accent/90"
            aria-label="Call Now 7676096406"
          >
            <Phone className="ring-icon h-4 w-4" />
            <span>7676096406</span>
          </a>
          <a
            href="https://wa.me/+917676096406"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#20BA5A]"
            aria-label="WhatsApp Booking"
          >
            <WhatsAppIcon className="ring-icon h-5 w-5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
