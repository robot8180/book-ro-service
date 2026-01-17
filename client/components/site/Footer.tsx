import { Link } from "react-router-dom";
import { Droplets } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)",
        boxSizing: "border-box",
      }}
      className="bg-white text-slate-900 border-t border-blue-100"
    >
      <div className="container py-12 md:py-16 grid gap-8 md:gap-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-5">
        {/* About / Logo */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 md:gap-3 mb-4">
            <div className="h-10 md:h-12 w-10 md:w-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-black text-lg">K</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm md:text-base font-black text-blue-700">KENT</span>
              <span className="text-xs text-blue-600 font-semibold">Service Center</span>
            </div>
          </div>
          <p className="mt-4 text-xs md:text-sm text-slate-600 leading-relaxed">
            We are one of the leading RO service providers, delivering reliable
            doorstep repair, installation and AMC services with transparent
            pricing and specially trained technicians.
          </p>
          <p className="mt-4 text-xs md:text-sm">
            <a
              href="https://bookroservice.com"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Visit our network site →
            </a>
          </p>
        </div>

        {/* Information */}
        <div>
          <h4 className="font-bold text-blue-900 text-sm md:text-base mb-4">
            Information
          </h4>
          <ul className="space-y-2 text-xs md:text-sm text-slate-600">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-600 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-blue-600 transition-colors">
                Services
              </Link>
            </li>
          </ul>
        </div>

        {/* More Link */}
        <div>
          <h4 className="font-bold text-blue-900 text-sm md:text-base mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs md:text-sm text-slate-600">
            <li>
              <Link
                to="/contact"
                onClick={() => window.scrollTo(0, 0)}
                className="hover:text-blue-600 transition-colors"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-blue-600 transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-blue-600 transition-colors">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Get in touch */}
        <div>
          <h4 className="font-bold text-blue-900 text-sm md:text-base mb-4">
            Get In Touch
          </h4>
          <div className="text-xs md:text-sm text-slate-600 space-y-2">
            <div>
              <div className="font-semibold text-slate-900 mb-1">
                Water Purifier Service Centre
              </div>
              <div>A1 Spaze IT Plaza</div>
              <div>Madhapur, Hyderabad</div>
              <div>Andhra Pradesh - 500081</div>
            </div>
            <div className="pt-2 border-t border-blue-100">
              <div className="mb-1">
                <span className="font-semibold text-slate-900">Phone: </span>
                <a
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                  href="tel:+912269621807"
                >
                  +91 22 6962 1807
                </a>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Email: </span>
                <a
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                  href="mailto:info@bookroservice.com"
                >
                  info@bookroservice.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{ borderTop: "1px solid rgba(15,23,36,0.06)" }}
        className="py-4 md:py-6"
      >
        <div className="container flex flex-col items-center justify-between gap-4 md:gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Fa2025279d6a145a88fc604051581cf68?format=webp&width=800"
              alt="Kent Logo"
              className="h-8 md:h-10 object-contain"
            />
            <div className="text-xs text-foreground/60">
              Individual Service Provider
            </div>
          </div>
          <div className="text-xs md:text-sm text-foreground/70 text-center md:text-left">
            © 2025 QuickROFix. All Rights Reserved Designed & Maintained by
            QuickROFix Team
          </div>
          <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm">
            <Link
              to="/privacy"
              className="hover:text-accent text-foreground/70"
            >
              Privacy Policy
            </Link>
            <span className="text-foreground/40">•</span>
            <Link to="/terms" className="hover:text-accent text-foreground/70">
              Terms
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 py-3 md:py-4 border-t border-primary/15">
        <div className="container">
          <p className="text-xs md:text-sm text-foreground/60 text-center leading-relaxed px-2">
            <strong>Disclaimer:</strong> We are an independent third-party
            service provider for Kent RO Water Purifiers. We are not affiliated
            with or endorsed by Kent RO Systems Ltd. 'Kent' and its logo are
            trademarks of Kent RO Systems Ltd., used here strictly for
            identification purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
