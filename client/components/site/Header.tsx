import { Link, NavLink } from "react-router-dom";
import { Phone, ChevronDown } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { brands } from "@/lib/brands";

function Brand() {
  return (
    <Link to="/" className="flex items-center whitespace-nowrap font-extrabold text-sm sm:text-base md:text-lg tracking-tight text-primary">
      BOOK RO SERVICE
    </Link>
  );
}

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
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
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-foreground/70 transition-colors hover:text-primary group-focus-within:text-primary"
              aria-haspopup="true"
            >
              Brands <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full z-50 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="w-60 rounded-xl border border-primary/15 bg-white p-2 shadow-xl">
                {brands.map((b) => (
                  <Link
                    key={b.slug}
                    to={`/${b.slug}`}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-foreground/80 hover:bg-primary/5 hover:text-primary"
                  >
                    <img src={b.logo} alt="" className="h-5 w-12 object-contain" />
                    <span>{b.name} RO Service</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="tel:+917676096406"
            className="md:hidden inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow hover:bg-accent/90"
            aria-label="Call Now +91 76760 96406"
          >
            <Phone className="ring-icon h-4 w-4" />
            <span>+91 76760 96406</span>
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
