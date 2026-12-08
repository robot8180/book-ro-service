import { CheckCircle2, Droplet, Wrench, ShieldCheck, BadgePercent, WrenchIcon, Hammer, Cog, Phone } from "lucide-react";
import ReviewsSection from "@/components/site/ReviewsSection";
import BookingForm from "@/components/site/BookingForm";
import { Link } from "react-router-dom";
import { brands } from "@/lib/brands";

const Bullet = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" />
    <span>{children}</span>
  </li>
);

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="container grid gap-10 py-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold text-accent">Independent RO service in Bangalore</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight md:text-5xl">
              Get <span className="text-primary">RO Service Technician</span>
              <br /> at Your Doorstep
            </h1>
            <div className="mt-3 flex items-baseline gap-3 text-2xl font-black">
              <span className="text-base font-semibold text-muted-foreground">Visit &amp; inspection</span>
              <span className="text-accent">₹ 299*</span>
            </div>
            <ul className="mt-6 space-y-3 text-base">
              <Bullet>Includes Full Water Purifier Checkup</Bullet>
              <Bullet>Service & spare part charges extra as per rate card</Bullet>
              <Bullet>Save on regular service with Annual Maintenance (AMC) plans</Bullet>
              <Bullet>Service for all branded & non-branded RO purifiers</Bullet>
              <Bullet>Installation, Repair & Relocation Services</Bullet>
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">*Parts and repair work extra, quoted and agreed before any work.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+917676096406"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow hover:bg-primary/90"
              >
                <Phone className="h-5 w-5" /> Book/Call Now
              </a>
              <a
                href="tel:+917676096406"
                className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary/5"
              >
                For Booking Call +91 76760 96406
              </a>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F1976d28e5132426dabb99d99c3b59a06?format=webp&width=800&height=1200"
              alt="RO water purifiers"
              className="w-full h-auto"
            />
            <div className="pointer-events-none absolute -right-2 -top-3 hidden select-none md:block">
              <span className="rotate-12 text-2xl font-bold text-sky-600">Stay Healthy</span>
            </div>
          </div>
        </div>
        <div className="bg-primary/90 text-primary-foreground">
          <div className="container grid gap-6 py-4 md:grid-cols-3">
            <Feature icon={<BadgePercent />} title="Save More" subtitle="on AMC Package" />
            <Feature icon={<WrenchIcon />} title="RO Installation" subtitle="Maintenance, Repair, Service" />
            <Feature icon={<ShieldCheck />} title="Specially Trained" subtitle="Technicians" />
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="mx-auto max-w-xl">
          <BookingForm />
        </div>
      </section>

      {/* Problems */}
      <section className="container py-16 md:py-24">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
          Facing the Below Problems?
        </h2>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
          {problems.map((p) => (
            <div key={p.title} className="flex items-start gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-border">
              <Droplet className="h-6 w-6 text-accent" />
              <div>
                <h3 className="font-semibold text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="bg-white py-16 md:py-20">
        <div className="container">
          <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">
            Brands We <span className="text-primary">Service</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Repair, filter change, installation and AMC for all major water purifier brands.
          </p>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3">
            {brands.map((b) => (
              <Link
                key={b.slug}
                to={`/${b.slug}`}
                className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border transition hover:-translate-y-1 hover:shadow-lg hover:ring-primary/40"
              >
                <img src={b.logo} alt={`${b.name} logo`} className="h-10 w-28 object-contain" loading="lazy" />
                <span className="text-sm font-semibold text-foreground group-hover:text-primary">{b.name} RO Service →</span>
              </Link>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted-foreground">
            Independent service provider. Brand names and logos only identify the purifiers we service.
          </p>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container">
          <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">Why Choose us?</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-muted-foreground">
            BOOK RO SERVICE stands out in Bangalore for transparent pricing, trained technicians and
            quick doorstep service.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <div key={w.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {w.icon}
                </div>
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{w.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />

      {/* Plans summary */}
      <section className="container py-16 md:py-24">
        <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">Subscription Plans</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Pick a plan that matches your family size. Save with our AMCs and keep water pure year-round.
        </p>
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((pl) => (
            <div key={pl.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold">{pl.name}</h3>
                <div className="text-2xl font-extrabold text-accent">{pl.price}</div>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {pl.coverage.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-600" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="tel:+917676096406" className="rounded-full bg-accent px-8 py-3 font-semibold text-white shadow hover:bg-accent/90">
            Call to Subscribe
          </a>
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs opacity-90">{subtitle}</div>
      </div>
    </div>
  );
}

const problems = [
  { title: "RO Making Beep Sound", subtitle: "Service or part replacement may be required" },
  { title: "LCD Indicators Not Displayed", subtitle: "Check electricals and sensors" },
  { title: "TDS Level Increased", subtitle: "Membrane or filters may need service" },
  { title: "Less or No Water", subtitle: "Low flow or tank not filling" },
  { title: "Water Leakage / Bad Taste", subtitle: "Pipes, fittings or filters issue" },
  { title: "Vibrations or Noise", subtitle: "Pump or mounting check" },
];

const why = [
  { title: "Unmatched Professional Service", subtitle: "Specially trained technicians at affordable price", icon: <Wrench className="h-6 w-6" /> },
  { title: "Transparent Charges", subtitle: "Approve before any part replacement", icon: <ShieldCheck className="h-6 w-6" /> },
  { title: "Affordable AMCs", subtitle: "Save with regular and timely service", icon: <BadgePercent className="h-6 w-6" /> },
  { title: "16+ Years Experience", subtitle: "Installed 47,000+ RO in Bangalore", icon: <Cog className="h-6 w-6" /> },
];

const plans = [
  { name: "AMC Basic", price: "Rs. 999", coverage: ["Includes Service", "Filter (Not Covered)", "Membrane (Not Covered)", "Electrical Parts (Not Covered)"] },
  { name: "AMC Standard", price: "Rs. 2500", coverage: ["Includes Service", "Electrical Parts Covered", "Filter (Not Covered)", "Membrane (Not Covered)"] },
  { name: "AMC Comprehensive", price: "Rs. 6000", coverage: ["Includes Service", "Filter Covered", "Electrical Parts Covered", "Membrane Covered", "Faulty Parts Covered"] },
];
