export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(90deg, hsl(var(--sidebar-background)) 0%, hsl(var(--card)) 100%)",
        color: "hsl(var(--sidebar-foreground))",
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)",
        boxSizing: "border-box",
      }}
      className=""
    >
      <div className="container py-12 grid gap-8 sm:grid-cols-2 md:grid-cols-5">
        {/* About / Logo */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src="/hero-illustration.svg" alt="QuickROFix logo" className="h-10 w-10 rounded-md bg-white/10 p-1 object-contain" />
            <span className="text-2xl font-extrabold" style={{ color: "hsl(var(--foreground))" }}>QuickROFix</span>
          </div>
          <p className="mt-4 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
            We are one of the leading RO service providers, delivering reliable doorstep repair, installation and AMC services with transparent pricing and specially trained technicians.
          </p>
          <p className="mt-4 text-sm">
            <a href="https://bookroservice.com" target="_blank" rel="noreferrer" className="text-primary hover:underline">Visit our network site</a>
          </p>
        </div>

        {/* Information */}
        <div>
          <h4 className="font-semibold" style={{ color: "hsl(var(--foreground))" }}>Information</h4>
          <ul className="mt-3 space-y-2 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About</a></li>
            <li><a href="/services" className="hover:underline">Services</a></li>
          </ul>
        </div>

        {/* More Link */}
        <div>
          <h4 className="font-semibold" style={{ color: "hsl(var(--foreground))" }}>More Link</h4>
          <ul className="mt-3 space-y-2 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
            <li><a href="/contact" className="hover:underline">Contact Us</a></li>
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Terms &amp; Conditions</a></li>
          </ul>
        </div>

        {/* Get in touch */}
        <div>
          <h4 className="font-semibold" style={{ color: "hsl(var(--foreground))" }}>Get In Touch</h4>
          <div className="mt-3 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
            <div className="font-semibold">RO SERVICES</div>
            <div>A1 Spaze IT Plaza, Madhapur</div>
            <div>Hyderabad, Andhra Pradesh - 500081</div>
            <div className="mt-3">Phone: <a className="text-primary hover:underline" href="tel:+911169314185">+91 11 6934 185</a></div>
            <div>Email: <a className="text-primary hover:underline" href="mailto:info@bookroservice.com">info@bookroservice.com</a></div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} className="py-6">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>© 2025 QuickROFix. All Rights Reserved. Designed & Maintained by QuickROFix Team</div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-current" style={{ color: "hsl(var(--muted-foreground))" }}>Privacy Policy</a>
            <span style={{ color: "hsl(var(--muted-foreground))" }}>•</span>
            <a href="#" className="hover:text-current" style={{ color: "hsl(var(--muted-foreground))" }}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
