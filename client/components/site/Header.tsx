import { Link, NavLink } from "react-router-dom";
import { Phone, MessageCircle } from "lucide-react";

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3 font-extrabold text-base md:text-lg text-primary">
      <img
        src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Fa2025279d6a145a88fc604051581cf68?format=webp&width=800"
        alt="Kent Logo"
        className="h-12 object-contain"
      />
      <div className="hidden sm:flex flex-col leading-tight">
        <span className="text-sm">Kent</span>
        <span className="text-sm">Service Partner</span>
      </div>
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
            href="https://wa.me/+912269621807"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#20BA5A]"
            aria-label="WhatsApp Booking"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <a
            href="tel:02269621807"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow hover:bg-accent/90"
            aria-label="Call Now 022-6962-1807"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Call Now:</span>
            <span>022-6962-1807</span>
          </a>
        </div>
      </div>
    </header>
  );
}
