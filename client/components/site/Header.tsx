import { Link, NavLink } from "react-router-dom";
import { Phone, MessageCircle } from "lucide-react";

function Brand() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 md:gap-3 font-extrabold text-base md:text-lg"
    >
      <div className="flex items-center gap-2">
        <div className="h-10 md:h-12 w-10 md:w-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
          <span className="text-white font-black text-lg">K</span>
        </div>
        <div className="hidden sm:flex flex-col leading-tight">
          <span className="text-xs md:text-sm text-blue-700 font-black">KENT</span>
          <span className="text-xs text-blue-600 font-semibold">Service Center</span>
        </div>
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
            href="tel:02269621807"
            className="md:hidden inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow hover:bg-accent/90"
            aria-label="Call Now 022-6962-1807"
          >
            <Phone className="h-4 w-4" />
            <span>022-6962-1807</span>
          </a>
          <a
            href="https://wa.me/+912269621807"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#20BA5A]"
            aria-label="WhatsApp Booking"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
