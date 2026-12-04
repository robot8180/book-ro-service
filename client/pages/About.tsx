import { Link } from "react-router-dom";
import { CheckCircle2, Phone, MapPin, Wrench, ShieldCheck, BadgeIndianRupee } from "lucide-react";
import { PHONE, PHONE_DISPLAY, VISIT_FEE, serviceAreas } from "@/lib/brands";

const values = [
  {
    title: "Clear pricing",
    text: `Visit and inspection cost ₹${VISIT_FEE}. Parts and repair work are quoted and agreed before we start.`,
    icon: BadgeIndianRupee,
  },
  {
    title: "Trained technicians",
    text: "Our technicians work on RO, UV, UF, mineral, alkaline and hot-water purifiers of all major brands.",
    icon: Wrench,
  },
  {
    title: "Honest advice",
    text: "We replace only the parts that have actually failed, and show you the old part when we do.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <div>
      <section className="bg-gradient-to-br from-white via-blue-50 to-slate-50 py-14">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            About <span className="text-primary">BOOK RO SERVICE</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            BOOK RO SERVICE is an independent water purifier service provider in Bangalore. We visit homes and offices to
            install, repair and maintain RO, UV and UF water purifiers, and we offer Annual Maintenance (AMC) plans for
            regular care.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We are not the manufacturer or the authorised service centre of any purifier brand. Brand names on this
            website only show which purifiers we can service. If your purifier is still under the manufacturer's
            warranty, please contact the brand first so the warranty is not affected.
          </p>
        </div>
      </section>

      <section className="container max-w-5xl py-14">
        <h2 className="text-center text-3xl font-extrabold">How We Work</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map(({ title, text, icon: Icon }) => (
            <div key={title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <h2 className="text-2xl font-extrabold">What Happens on a Visit</h2>
          <ul className="mt-4 space-y-3">
            {[
              "The technician checks input and output water TDS, flow and pressure.",
              "Every filter stage, the membrane, UV lamp and electricals are inspected.",
              "You get a clear quote for any parts or repair before work begins.",
              "After the work, we clean the tank and test the water again in front of you.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-extrabold">Areas We Cover</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {serviceAreas.map((a) => (
              <span key={a} className="inline-flex items-center gap-1 rounded-full bg-primary/5 px-3 py-1 text-sm ring-1 ring-primary/20">
                <MapPin className="h-3.5 w-3.5 text-primary" /> {a}
              </span>
            ))}
            <span className="rounded-full px-3 py-1 text-sm text-muted-foreground">and nearby areas of Bangalore</span>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow hover:bg-primary/90">
            <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
          </a>
          <Link to="/services" className="rounded-full border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary/5">
            View Services
          </Link>
        </div>
      </section>
    </div>
  );
}
