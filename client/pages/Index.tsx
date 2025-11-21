import { CheckCircle2, Droplet, Wrench, ShieldCheck, BadgePercent, WrenchIcon, Hammer, Cog, Phone, XCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import ReviewsCarousel from "@/components/site/ReviewsCarousel";

const Bullet = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" />
    <span>{children}</span>
  </li>
);

const planButtonClass = "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 min-w-[120px] font-semibold text-primary-foreground shadow hover:bg-primary/90 transform transition-all duration-300 hover:scale-105 animate-pulse hover:animate-none motion-reduce:animate-none";

export default function Index() {
  const problemsRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const root = problemsRef.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll('.problem-card')) as HTMLElement[];
    if (!cards.length) return;

    const timeouts: number[] = [];
    let triggered = false;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25 && !triggered) {
          triggered = true;
          // highlight one by one
          cards.forEach((card, i) => {
            const id = window.setTimeout(() => {
              card.classList.add('highlight');
            }, i * 420);
            timeouts.push(id);
          });
        }
      });
    }, { threshold: [0.25] });

    obs.observe(root);

    return () => {
      obs.disconnect();
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-transparent to-transparent">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl"></div>
        </div>
        <div className="container relative z-10 grid gap-8 py-8 md:py-12 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-2 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-wider">⚡ Expert Service · 16+ Years</div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Professional Water Purifier Service at Your <span className="text-accent">Doorstep</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-lg">Get your RO serviced by certified technicians. Fast, transparent, and reliable.</p>

            <div className="mt-6 p-4 rounded-2xl bg-white/50 backdrop-blur border border-white/20">
              <div className="flex items-baseline gap-4">
                <span className="line-through text-muted-foreground/50 text-xl font-semibold">₹ 399</span>
                <span className="text-4xl md:text-5xl font-black text-accent">₹ 299</span>
                <span className="text-sm font-semibold text-muted-foreground">*First Service</span>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              <Bullet>Full Water Purifier Checkup Included</Bullet>
              <Bullet>Same-Day Service Available</Bullet>
              <Bullet>Transparent & Upfront Pricing</Bullet>
              <Bullet>Trained & Certified Technicians</Bullet>
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+911169314185"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary/80 px-8 py-4 font-semibold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <Phone className="h-5 w-5" /> Book Now
              </a>
              <a
                href="tel:+911169314185"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-primary px-8 py-4 font-semibold text-primary hover:bg-primary/5 transition-colors"
              >
                Call: +911169314185
              </a>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-50"></div>
            <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 p-8">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Fe10cd6a67a52405ba85b0c3a7fa6135c?format=webp&width=800" alt="Water purifier" className="w-full h-96 object-contain" />
            </div>
          </div>
        </div>


        {/* Live counters below promo */}
        <div className="mx-auto mt-6 max-w-6xl">
          <div className="rounded-2xl bg-white/5 backdrop-blur-md p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Total Services</div>
                <LiveChangingNumber base={124500} label="Services Done" />
              </div>
              <div className="hidden sm:block border-l h-8 w-px border-muted/30" />
              <div>
                <div className="text-sm text-muted-foreground">ROs Installed</div>
                <ContinuousCounter base={47000} label="Total Installed" />
              </div>
              <div className="hidden sm:block border-l h-8 w-px border-muted/30" />
              <div>
                <div className="text-sm text-muted-foreground">Active AMCs</div>
                <LiveChangingNumber base={8600} label="Active AMC" />
              </div>
            </div>
            <div>
              <a href="tel:+911169314185" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-semibold text-white shadow hover:bg-accent/90">Talk to Sales</a>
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

      {/* Trust & Credibility */}
      <section className="bg-gradient-to-br from-primary/8 via-accent/5 to-primary/8 py-10 md:py-14 pb-4 md:pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
              <span className="text-primary">Why Trust</span> <span className="text-foreground">Water Purifier Service Centre?</span>
            </h2>
            <p className="text-base text-muted-foreground max-w-3xl mx-auto">Over 16 years of proven expertise, government registrations, and thousands of satisfied customers across Hyderabad.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              <div className="relative rounded-2xl bg-white p-8 shadow-md ring-1 ring-border transform transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl font-extrabold text-primary animate-pulse">16+</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-foreground">Years of Experience</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Serving Hyderabad & nearby regions with consistent excellence and customer satisfaction</p>
                </div>
              </div>
            </div>
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-200/30 to-emerald-100/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              <div className="relative rounded-2xl bg-white p-8 shadow-md ring-1 ring-border transform transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle2 className="h-10 w-10 text-green-600 animate-pulse" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-foreground">Registered & Authorized</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Startup India & MSME registered with GST and official government certifications</p>
                </div>
              </div>
            </div>
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-amber/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              <div className="relative rounded-2xl bg-white p-8 shadow-md ring-1 ring-border transform transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent/10 to-amber/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl font-extrabold text-accent animate-pulse">47K+</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-foreground">ROs Installed</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Trusted by thousands of families across Hyderabad and neighboring regions</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6 text-center">
              <p className="text-base text-foreground mb-6">
                <span className="font-bold text-primary">Professional Service Center</span> — We provide <span className="font-semibold">authentic RO service</span> with specially trained technicians, <span className="font-semibold">transparent pricing</span>, and <span className="font-semibold text-green-600">customer satisfaction guarantee</span>.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <div className="flex flex-col items-center">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F5182dd5fc3444fa39e95bc80963d2f70?format=webp&width=800" alt="Startup India Logo" className="h-20 object-contain mb-2" />
                  <span className="text-xs font-semibold text-muted-foreground">Startup India Registered</span>
                </div>
                <div className="h-16 w-px bg-border hidden sm:block"></div>
                <div className="flex flex-col items-center">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Fd00e1b273e9746f69f6a5a7dd9733915?format=webp&width=800" alt="MSME Logo" className="h-20 object-contain mb-2" />
                  <span className="text-xs font-semibold text-muted-foreground">MSME Registered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="container py-6 md:py-8">
        <h2 className="text-center text-2xl md:text-3xl font-extrabold tracking-tight text-primary">
          Facing the Below Problems?
        </h2>
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className="flex items-start gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-border transform transition-all duration-500 reveal problem-card group"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <Droplet className="h-6 w-6 text-accent problem-icon" />
              <div>
                <h3 className="font-semibold text-foreground text-lg group-hover:text-accent">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Service Commitment */}
      <section className="bg-gradient-to-b from-transparent via-primary/5 to-transparent py-8 md:py-12">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">Our Service Commitment</h2>
              <p className="text-base text-muted-foreground">What sets us apart from other service centers</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {why.map((w, i) => (
                <div key={w.title} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-border transform transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 h-full">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                      {w.icon}
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">{w.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{w.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans summary */}
      <section className="container py-8 md:py-12">
        <h2 className="text-center text-2xl md:text-3xl font-extrabold tracking-tight">Subscription Plans</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted-foreground">
          Pick a plan that matches your family size. Save with our AMCs and keep water pure year-round.
        </p>

        {/* Benefits highlight */}
        <div className="mx-auto mt-4 max-w-4xl rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 p-6 shadow-md ring-1 ring-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">Why AMC? Benefits of subscribing</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-green-600" /> <span className="font-medium">Priority service & faster response</span></li>
              <li className="flex items-start gap-3"><ShieldCheck className="h-5 w-5 text-sky-600" /> <span className="font-medium">Discount on spare parts</span></li>
              <li className="flex items-start gap-3"><BadgePercent className="h-5 w-5 text-amber-500" /> <span className="font-medium">Free periodic health check</span></li>
            </ul>
          </div>
          <div className="text-right">
            <a href="tel:+911169314185" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-white shadow animate-pulse hover:animate-none">Call to Subscribe</a>
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((pl) => (
            <div key={pl.name} className={`relative rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:ring-2 ${pl.popular ? 'border-primary' : ''}`}>
              {pl.popular && (
                <div className="absolute -left-3 -top-3 rotate-12 rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-lg animate-bounce motion-reduce:animate-none">
                  <span className="inline-flex items-center gap-1">
                    <span className="hidden sm:inline">🔥</span>
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold">{pl.name}</h3>
                <div className="flex flex-col items-end">
                  {pl.originalPrice && <span className="text-sm line-through text-muted-foreground/70">{pl.originalPrice}</span>}
                  <div className={`text-2xl font-extrabold ${pl.popular ? 'text-accent animate-pulse' : 'text-accent'}`}>{pl.price}</div>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {pl.coverage.map((c) => {
                  const notCovered = /not covered/i.test(c);
                  return (
                    <li key={c} className="flex items-start gap-2">
                      {notCovered ? (
                        <XCircle className="mt-0.5 h-4 w-4 text-red-500" />
                      ) : (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-600" />
                      )}
                      <span className={notCovered ? 'opacity-70' : ''}>{c}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex items-center justify-between">
                <a href="tel:+911169314185" className={planButtonClass}>Book Now</a>
                {pl.popular && (
                  <div className="text-sm font-semibold text-accent bg-accent/10 px-4 py-2 rounded-md animate-pulse motion-reduce:animate-none flex items-center gap-2">
                    <span className="inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs font-bold">-20%</span>
                    <span>Save up to 20% with this plan</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <a href="tel:+911169314185" className="rounded-full bg-accent px-8 py-3 font-semibold text-white shadow hover:bg-accent/90">
            Call to Subscribe
          </a>
        </div>
      </section>

      {/* Reviews */}
      <section className="container py-8 md:py-12">
        <h2 className="text-center text-2xl md:text-3xl font-extrabold tracking-tight">What our customers say</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted-foreground">Real reviews from customers who booked our service.</p>
        <div className="mx-auto mt-6">
          <ReviewsCarousel reviews={reviews} />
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
  { title: "Transparent Charges", subtitle: "Approve before any part replacement", icon: <BadgePercent className="h-6 w-6" /> },
  { title: "Affordable AMCs", subtitle: "Save with regular and timely service", icon: <Hammer className="h-6 w-6" /> },
  { title: "16+ Years Experience", subtitle: "Installed 47,000+ RO in Hyderabad", icon: <Cog className="h-6 w-6" /> },
];

function StatCounter({ value, label }: { value: number; label: string }) {
  const [num, setNum] = useState(0);
  const raf = React.useRef<number | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started) return;
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
            setStarted(true);
            obs.disconnect();
          }
        });
      },
      { threshold: [0.2] }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2400;
    let startTime: number | null = null;

    function easeOutCubic(t: number) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(timestamp: number) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.floor(eased * value);
      setNum(current);
      if (progress < 1) {
        raf.current = requestAnimationFrame(step);
      } else {
        setNum(value);
      }
    }

    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [started, value]);

  return (
    <div className="text-center" ref={containerRef}>
      <div className="text-2xl font-extrabold text-primary">{num.toLocaleString()}+</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

function LiveChangingNumber({ base, label }: { base: number; label?: string }) {
  const [display, setDisplay] = useState(base);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    let mounted = true;
    function tick() {
      if (!mounted) return;
      // increase by a small percentage of base (between 0.02% and 0.08%) to keep increments modest and monotonic
      const pct = Math.random() * (0.0008 - 0.0002) + 0.0002;
      const inc = Math.max(1, Math.floor(base * pct));
      setDisplay((d) => d + inc);
      // trigger small pop animation
      setBump(true);
      window.setTimeout(() => setBump(false), 360);
    }
    const id = setInterval(tick, 2400);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [base]);

  return (
    <div>
      <div className={`text-2xl font-extrabold text-primary ticker-number ${bump ? 'animate' : ''}`}>{display.toLocaleString()}</div>
      {label && <div className="text-xs text-muted-foreground">{label}</div>}
    </div>
  );
}

function ContinuousCounter({ base, label }: { base: number; label?: string }) {
  // show a smooth counting once, then hold value
  return <StatCounter value={base} label={label || ''} />;
}

const plans = [
  { name: "AMC Plan 1", price: "Rs. 999", originalPrice: "Rs. 1,299", coverage: ["Includes Service", "Filter (Not Covered)", "Membrane (Not Covered)", "Electrical Parts (Not Covered)", "Faulty Parts (Not Covered)"] },
  { name: "AMC Plan 2", price: "Rs. 2,499", originalPrice: "Rs. 2,999", coverage: ["Includes Service", "Electrical Parts Covered", "Filter (Not Covered)", "Membrane (Not Covered)", "Faulty Parts (Not Covered)"] },
  { name: "AMC Plan 3", price: "Rs. 3,499", originalPrice: "Rs. 3,899", coverage: ["Includes Service", "Filter Covered", "Electrical Parts (Not Covered)", "Membrane (Not Covered)", "Faulty Parts (Not Covered)"] },
  { name: "AMC Plan 4", price: "Rs. 4,499", originalPrice: "Rs. 4,999", coverage: ["Includes Service", "Filter Covered", "Membrane Covered", "Electrical Parts (Not Covered)", "Faulty Parts (Not Covered)"] },
  { name: "AMC Plan 5", price: "Rs. 5,499", originalPrice: "Rs. 6,199", coverage: ["Includes Service", "Electrical Parts Covered", "Filter Covered", "Membrane Covered", "Faulty Parts (Not Covered)"] },
  { name: "AMC Plan 6", price: "Rs. 6,999", originalPrice: "Rs. 8,999", coverage: ["Includes Service", "Filter Covered", "Electrical Parts Covered", "Membrane Covered", "Faulty Parts Covered"], popular: true },
];

const reviews = [
  { name: "Suresh K.", location: "HITEC City, Hyderabad", avatar: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Ff9259890be324aaab65ad2e4eb9d3e7c?format=webp&width=800", rating: 5, text: "Quick and professional service. Technician fixed our RO in under 30 minutes. Highly recommend!" },
  { name: "Neha R.", location: "Secunderabad", avatar: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F320bbe073f2843cb809710d2089dbf3f?format=webp&width=800", rating: 4, text: "Good pricing and transparent charges. The team replaced the filters quickly." },
  { name: "Amit P.", location: "Madhapur", avatar: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Fde65d49dfe6440f7a9e09a347bafc26f?format=webp&width=800", rating: 5, text: "Excellent AMC plans. Regular servicing solved our water taste issue." },
  { name: "Priya S.", location: "Banjara Hills", avatar: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Fd7db003af4184b1eaaa963a7cd3a5f8c?format=webp&width=800", rating: 5, text: "Very professional and punctual team. They explained the issue clearly and left the place clean. Highly satisfied with the service." },
];
