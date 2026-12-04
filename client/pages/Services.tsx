import { Link } from "react-router-dom";
import { Droplets, Phone, CheckCircle2 } from "lucide-react";
import BookingForm from "@/components/site/BookingForm";
import { brands, commonServices, PHONE, PHONE_DISPLAY, VISIT_FEE } from "@/lib/brands";

const amcPlans = [
  { name: "AMC Basic", price: "₹999", coverage: ["Service visits included", "Filters not covered", "Membrane not covered", "Electrical parts not covered"] },
  { name: "AMC Standard", price: "₹2,500", coverage: ["Service visits included", "Electrical parts covered", "Filters not covered", "Membrane not covered"] },
  { name: "AMC Comprehensive", price: "₹6,000", coverage: ["Service visits included", "Filters covered", "Electrical parts covered", "Membrane covered"] },
];

export default function Services() {
  return (
    <div>
      <section className="bg-gradient-to-br from-white via-blue-50 to-slate-50 py-14">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            RO Water Purifier <span className="text-primary">Services</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Doorstep installation, repair, filter change and AMC for all major water purifier brands across Bangalore.
          </p>
          <div className="mt-6 inline-flex flex-wrap items-baseline gap-2 rounded-xl bg-white px-5 py-3 shadow-sm ring-1 ring-border">
            <span className="font-semibold">Visit &amp; inspection:</span>
            <span className="text-2xl font-black text-accent">₹{VISIT_FEE}</span>
            <span className="text-sm text-muted-foreground">Parts and repair work extra, quoted before work begins.</span>
          </div>
        </div>
      </section>

      <section className="container py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {commonServices.map((s) => (
            <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Droplets className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/30 py-14">
        <div className="container">
          <h2 className="text-center text-3xl font-extrabold">AMC Plans</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Yearly plans for regular servicing. Exact coverage is written on your AMC card.
          </p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
            {amcPlans.map((p) => (
              <div key={p.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <div className="text-2xl font-extrabold text-accent">{p.price}</div>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {p.coverage.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-600" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-14">
        <h2 className="text-center text-3xl font-extrabold">Brands We Service</h2>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
          {brands.map((b) => (
            <Link
              key={b.slug}
              to={`/${b.slug}`}
              className="flex flex-col items-center gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border hover:ring-primary/40"
            >
              <img src={b.logo} alt={`${b.name} logo`} className="h-9 w-28 object-contain" loading="lazy" />
              <span className="text-sm font-semibold">{b.name} RO Service</span>
            </Link>
          ))}
        </div>
        <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-muted-foreground">
          We are an independent service provider, not affiliated with or authorised by these brands.
        </p>
      </section>

      <section className="container pb-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold">Book a Technician</h2>
            <p className="mt-3 text-muted-foreground">Share your details and we'll call back to confirm a visit time.</p>
            <a href={`tel:${PHONE}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow hover:bg-primary/90">
              <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
            </a>
          </div>
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
