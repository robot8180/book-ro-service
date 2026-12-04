import { Link } from "react-router-dom";
import { Droplets } from "lucide-react";
import { brands } from "@/lib/brands";

export default function Footer() {
  return (
    <footer
      style={{
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)",
        boxSizing: "border-box",
      }}
      className="bg-gradient-to-br from-primary/20 via-white to-accent/10 text-foreground border-t border-primary/15"
    >
      <div className="container py-8 md:py-12 grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-5">
        {/* About / Logo */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 md:gap-3">
            <Link to="/" className="flex items-center gap-1 md:gap-2 font-extrabold text-base md:text-2xl text-primary">
              <Droplets className="h-5 w-5 md:h-6 md:w-6 text-accent" />
              <span>BOOK RO SERVICE</span>
            </Link>
          </div>
          <p className="mt-3 md:mt-4 text-xs md:text-sm text-muted-foreground">
            We are one of the leading RO service providers, delivering reliable doorstep repair, installation and AMC services with transparent pricing and specially trained technicians.
          </p>
        </div>

        {/* Information */}
        <div>
          <h4 className="font-semibold text-primary text-sm md:text-base">Information</h4>
          <ul className="mt-2 md:mt-3 space-y-1 md:space-y-2 text-xs md:text-sm text-foreground/70">
            <li><Link to="/" className="hover:underline text-primary">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/services" className="hover:underline">Services</Link></li>
          </ul>
        </div>

        {/* Brands */}
        <div>
          <h4 className="font-semibold text-primary text-sm md:text-base">Brands We Service</h4>
          <ul className="mt-2 md:mt-3 space-y-1 md:space-y-2 text-xs md:text-sm text-foreground/70">
            {brands.map((b) => (
              <li key={b.slug}><Link to={`/${b.slug}`} className="hover:underline">{b.name} RO Service</Link></li>
            ))}
            <li className="pt-1"><Link to="/contact" className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>

        {/* Get in touch */}
        <div>
          <h4 className="font-semibold text-primary text-sm md:text-base">Get In Touch</h4>
          <div className="mt-2 md:mt-3 text-xs md:text-sm text-foreground/70">
            <div className="font-semibold text-foreground">BOOK RO SERVICE</div>
            <div>Bangalore, Karnataka</div>
            <div className="mt-2 md:mt-3">Phone: <a className="text-accent hover:underline" href="tel:+917676096406">+91 76760 96406</a></div>
            <div className="text-xs md:text-sm">Email: <a className="text-accent hover:underline" href="mailto:24x7roservice@gmail.com">24x7roservice@gmail.com</a></div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(15,23,36,0.06)" }} className="py-4 md:py-6">
        <div className="container flex flex-col items-center justify-between gap-4 md:gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2">
            <div className="font-extrabold text-base md:text-lg text-primary">BOOK RO SERVICE</div>
            <div className="text-xs text-foreground/60">Individual Service Provider</div>
          </div>
          <div className="max-w-xl text-center md:text-left">
            <div className="text-xs md:text-sm text-foreground/70">24x7ro-service-center.in All Rights Reserved</div>
            <p className="mt-1 text-[11px] md:text-xs leading-relaxed text-foreground/55">
              Disclaimer: BOOK RO SERVICE is an independent water purifier service provider. We are not affiliated with, authorised by or the official service centre of any brand mentioned on this website. Brand names, logos and product images are trademarks of their respective owners and are used only to identify the products we service. For in-warranty repairs, please contact the manufacturer. Service charges and spare parts are confirmed by our technician before any work begins.
            </p>
          </div>
          <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm">
            <Link to="/privacy" className="hover:text-accent text-foreground/70">Privacy Policy</Link>
            <span className="text-foreground/40">•</span>
            <Link to="/terms" className="hover:text-accent text-foreground/70">Terms</Link>
          </div>
        </div>
        <div className="container mt-4 border-t border-primary/10 pt-3 text-center text-[11px] md:text-xs text-foreground/60">
          Designed &amp; managed by{" "}
          <a
            href="https://webkraftmedia.com"
            target="_blank"
            rel="noopener"
            className="font-semibold text-primary hover:text-accent hover:underline"
          >
            Webkraft Media
          </a>
        </div>
      </div>

    </footer>
  );
}
