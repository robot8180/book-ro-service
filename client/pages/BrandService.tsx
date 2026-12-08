import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig, type Variants } from "framer-motion";
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  MapPin,
  Wrench,
  Droplets,
  ShieldCheck,
  Clock,
  BadgeIndianRupee,
  AlertTriangle,
  Cpu,
  CalendarCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import BookingForm from "@/components/site/BookingForm";
import ReviewsSection from "@/components/site/ReviewsSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Brand,
  type BrandModel,
  commonServices,
  generalFaqs,
  serviceAreas,
  PHONE,
  PHONE_DISPLAY,
  WHATSAPP_URL,
  VISIT_FEE,
} from "@/lib/brands";

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const prevTitle = document.title;
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const created = !tag;
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "description";
      document.head.appendChild(tag);
    }
    const prevDesc = tag.content;
    document.title = title;
    tag.content = description;
    return () => {
      document.title = prevTitle;
      if (created) tag!.remove();
      else tag!.content = prevDesc;
    };
  }, [title, description]);
}

/* ---------- Animation presets ---------- */

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -36 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 180, damping: 16 } },
};

const stagger = (gap = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Animates its children into view once, when scrolled to. */
function Reveal({
  children,
  className,
  variants = fadeUp,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

/** Smoothly scrolls to the booking form on this page. */
function scrollToBook() {
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const trustStrip = [
  { icon: Clock, title: "Same-day visits", text: "Often possible" },
  { icon: BadgeIndianRupee, title: `₹${VISIT_FEE} visit`, text: "Price before work" },
  { icon: Wrench, title: "All models", text: "Old & new ranges" },
  { icon: MapPin, title: "All Bangalore", text: "Doorstep service" },
];

const bookingPerks = [
  "Takes less than 30 seconds",
  "We call you back to confirm a time",
  "No payment needed to book",
  "Parts and work quoted before we start",
];

const hoverLift = { y: -6, transition: { type: "spring", stiffness: 300, damping: 18 } } as const;

/* ---------- Static content ---------- */

const steps = [
  { title: "Call or WhatsApp", text: "Tell us your purifier brand, model and the problem." },
  { title: "Technician visit", text: "A technician visits at the agreed time and inspects the purifier." },
  { title: "Clear quote", text: "You get the price for parts and work before anything is done." },
  { title: "Fix & test", text: "We repair, clean and check output TDS in front of you." },
];

const whyUs = [
  { title: "Fast doorstep visits", text: "Same-day visits are often possible across Bangalore.", icon: Clock },
  { title: "Trained technicians", text: "Experienced with RO, UV, mineral and hot-water purifiers.", icon: Wrench },
  { title: "Price before work", text: `₹${VISIT_FEE} visit and inspection; parts and work quoted upfront.`, icon: BadgeIndianRupee },
  { title: "Honest advice", text: "We replace only the parts that have actually failed, and explain why.", icon: ShieldCheck },
];

const heroPoints = [
  "Doorstep service across Bangalore",
  "Price shown before any work",
  "Filter, membrane & UV replacement",
  "AMC plans for regular care",
];

/**
 * Large auto-sliding purifier showcase for the hero.
 * The product photos have white backgrounds; mix-blend-multiply drops the white
 * so the purifier sits directly on the coloured glow behind it.
 */
function ModelSlider({ models, accent }: { models: BrandModel[]; accent: Brand["accent"] }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const go = (step: number) => setState(([i]) => [(i + step + models.length) % models.length, step]);

  useEffect(() => {
    if (paused || models.length < 2) return;
    const t = window.setInterval(() => go(1), 3500);
    return () => window.clearInterval(t);
  }, [paused, models.length]);

  const model = models[index];

  return (
    <div
      className="relative mx-auto w-full max-w-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-square overflow-hidden rounded-[2rem]">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0, scale: 0.9 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0, scale: 0.9 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="absolute inset-0 flex cursor-grab items-center justify-center active:cursor-grabbing"
          >
            {/* soft brand-coloured glow; the white of the photo blends into it */}
            <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_50%_55%,#ffffff_0%,#eef6ff_45%,#dbeafe_100%)]" />
            <motion.img
              src={model.image}
              alt={model.name}
              draggable={false}
              className="relative h-full w-full scale-110 object-contain mix-blend-multiply"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous purifier"
          className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow backdrop-blur hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next purifier"
          className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow backdrop-blur hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex flex-col items-center gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={model.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-1 text-center"
          >
            <span className={`rounded-full bg-gradient-to-r ${accent.from} ${accent.to} px-5 py-2 text-sm font-bold text-white shadow-md`}>
              {model.name}
            </span>
            <span className="text-xs font-medium text-slate-500">{model.note}</span>
          </motion.div>
        </AnimatePresence>
        <div className="flex gap-2">
          {models.map((m, i) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setState([i, i > index ? 1 : -1])}
              aria-label={`Show ${m.name}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? `w-8 bg-gradient-to-r ${accent.from} ${accent.to}` : "w-2.5 bg-slate-300"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-10 text-center">
      <h2 className="mb-3 text-3xl font-extrabold text-slate-900 md:text-4xl">{title}</h2>
      {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
      <motion.div
        className="mx-auto mt-4 h-1 w-16 rounded-full bg-primary"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease }}
      />
    </Reveal>
  );
}

export default function BrandService({ brand }: { brand: Brand }) {
  const { name, accent } = brand;
  usePageMeta(
    `${name} RO Water Purifier Service & Repair in Bangalore | BOOK RO SERVICE`,
    `${name} water purifier repair, filter change, installation and AMC at your doorstep in Bangalore. Independent service provider. Visit ₹${VISIT_FEE}, parts extra. Call ${PHONE_DISPLAY}.`,
  );

  const faqs = [...brand.faqs, ...generalFaqs];

  return (
    // reducedMotion="user" turns animations off for visitors who ask their device for less motion.
    <MotionConfig reducedMotion="user">
      {/* key on the slug replays the entrance animation when switching between brand pages */}
      <div className="min-h-screen" key={brand.slug}>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-slate-50 py-10 md:py-14">
          <motion.div
            className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl"
            animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl"
            animate={{ y: [0, -25, 0], x: [0, 25, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="container relative grid gap-10 md:grid-cols-2 md:items-center">
            <motion.div variants={stagger(0.1)} initial="hidden" animate="show">
              <motion.div
                variants={popIn}
                className="mb-5 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
              >
                <img src={brand.logo} alt={`${name} logo`} className="h-6 w-auto max-w-[110px] object-contain" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Water Purifier Service</span>
              </motion.div>
              <motion.h1 variants={fadeLeft} className="mb-4 text-4xl font-black leading-tight text-slate-900 md:text-5xl">
                {name} RO Service &amp; Repair{" "}
                <span
                  className={`animate-gradient-x bg-gradient-to-r ${accent.from} via-cyan-500 ${accent.to} bg-[length:200%_auto] bg-clip-text text-transparent`}
                >
                  in Bangalore
                </span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mb-6 max-w-xl text-lg leading-relaxed text-slate-600">
                {brand.intro}
              </motion.p>
              <motion.div variants={fadeUp} className="mb-6 flex items-baseline gap-3 text-2xl font-black">
                <span className="text-base font-semibold text-slate-500">Visit &amp; inspection</span>
                <motion.span
                  className="inline-block text-accent"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  ₹{VISIT_FEE}*
                </motion.span>
              </motion.div>
              <motion.ul variants={stagger(0.08)} className="mb-7 space-y-2">
                {heroPoints.map((t) => (
                  <motion.li key={t} variants={fadeLeft} className="flex items-start gap-2 font-medium text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    {t}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <motion.button
                  type="button"
                  onClick={scrollToBook} data-track="Hero Book Online"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  animate={{ boxShadow: ["0 0 0 0 rgba(249,115,22,0.55)", "0 0 0 12px rgba(249,115,22,0)"] }}
                  transition={{ boxShadow: { duration: 1.8, repeat: Infinity } }}
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-orange-500 px-6 py-3 font-bold text-white shadow-lg hover:bg-orange-600"
                >
                  <span className="absolute inset-0 -translate-x-full -skew-x-12 bg-white/25 transition-transform duration-700 group-hover:translate-x-full" />
                  <CalendarCheck className="relative h-4 w-4" /> <span className="relative">Book Service Online</span>
                </motion.button>
                <motion.a
                  href={`tel:${PHONE}`} data-track="Hero Call"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r ${accent.from} ${accent.to} px-6 py-3 font-bold text-white shadow-lg hover:shadow-xl`}
                >
                  <span className="absolute inset-0 -translate-x-full -skew-x-12 bg-white/25 transition-transform duration-700 group-hover:translate-x-full" />
                  <Phone className="ring-icon relative h-4 w-4" /> <span className="relative">Call Now: {PHONE_DISPLAY}</span>
                </motion.a>
                <motion.a
                  href={WHATSAPP_URL} data-track="Hero WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#25D366] px-6 py-3 font-bold text-white shadow-lg hover:bg-[#20BA5A]"
                >
                  <span className="absolute inset-0 -translate-x-full -skew-x-12 bg-white/25 transition-transform duration-700 group-hover:translate-x-full" />
                  <MessageCircle className="relative h-4 w-4" /> <span className="relative">WhatsApp Booking</span>
                </motion.a>
              </motion.div>
              <motion.p variants={fadeUp} className="mt-3 text-xs text-slate-500">
                *Parts and repair work extra, as per rate card.
              </motion.p>
            </motion.div>

            <motion.div variants={popIn} initial="hidden" animate="show">
              <ModelSlider models={brand.models} accent={accent} />
            </motion.div>
          </div>
        </section>

        {/* Trust strip */}
        <section className={`bg-gradient-to-r ${accent.from} ${accent.to} py-5 text-white`}>
          <Reveal variants={stagger(0.08)} className="container grid grid-cols-2 gap-4 md:grid-cols-4">
            {trustStrip.map(({ icon: Icon, title, text }) => (
              <motion.div key={title} variants={popIn} className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-extrabold md:text-base">{title}</div>
                  <div className="text-xs text-white/80">{text}</div>
                </div>
              </motion.div>
            ))}
          </Reveal>
        </section>

        {/* Quick booking */}
        <section className="overflow-hidden bg-gradient-to-b from-orange-50/60 to-white py-12 md:py-16">
          <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal variants={stagger(0.1)}>
              <motion.span
                variants={popIn}
                className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-700"
              >
                <CalendarCheck className="h-4 w-4" /> Book in 30 seconds
              </motion.span>
              <motion.h2 variants={fadeLeft} className="mb-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
                Book Your {name} Purifier Service
              </motion.h2>
              <motion.p variants={fadeUp} className="mb-6 text-lg text-slate-600">
                Share your details and a technician will call you to fix a visit time that suits you.
              </motion.p>
              <motion.ul variants={stagger(0.08)} className="mb-6 space-y-3">
                {bookingPerks.map((t) => (
                  <motion.li key={t} variants={fadeLeft} className="flex items-center gap-3 font-medium text-slate-700">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    </span>
                    {t}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.p variants={fadeUp} className="text-sm text-slate-600">
                Prefer to talk? Call <a href={`tel:${PHONE}`} data-track="Form Section Call" className="font-bold text-primary">{PHONE_DISPLAY}</a>
              </motion.p>
            </Reveal>
            <Reveal
              amount={0.1}
              variants={{ hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } } }}
            >
              <div id="book" className="scroll-mt-20">
                <BookingForm />
              </div>
            </Reveal>
          </div>
        </section>

        {/* About brand */}
        <section className="overflow-hidden bg-white py-12 md:py-16">
          <div className="container grid gap-10 lg:grid-cols-2">
            <Reveal variants={stagger(0.12)}>
              <motion.h2 variants={fadeLeft} className="mb-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
                About {name} Water Purifiers
              </motion.h2>
              {brand.about.map((p) => (
                <motion.p key={p.slice(0, 20)} variants={fadeUp} className="mb-4 leading-relaxed text-slate-600">
                  {p}
                </motion.p>
              ))}
            </Reveal>
            <Reveal variants={stagger(0.1)} className="grid gap-4 sm:grid-cols-2">
              {brand.technologies.map((t) => (
                <motion.div
                  key={t.title}
                  variants={popIn}
                  whileHover={hoverLift}
                  className={`group rounded-xl border border-slate-200 ${accent.soft} p-5 hover:shadow-lg`}
                >
                  <Cpu className={`mb-3 h-6 w-6 ${accent.text} transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125`} />
                  <h3 className="mb-1 font-bold text-slate-900">{t.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{t.text}</p>
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Models */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-12 md:py-16">
          <div className="container">
            <SectionHeading title={`${name} Models We Service`} subtitle="Popular models below, plus older and discontinued ranges" />
            <Reveal variants={stagger(0.15)} className="grid gap-6 sm:grid-cols-3">
              {brand.models.map((m) => (
                <motion.div
                  key={m.name}
                  variants={popIn}
                  whileHover={hoverLift}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl"
                >
                  <div className="flex h-72 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_55%,#ffffff_0%,#eef6ff_55%,#dbeafe_100%)]">
                    <img
                      src={m.image}
                      alt={m.name}
                      className="h-full w-full scale-110 object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-125"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-t border-slate-100 p-4">
                    <h3 className="font-bold text-slate-900">{m.name}</h3>
                    <p className="text-sm text-slate-500">{m.note}</p>
                  </div>
                </motion.div>
              ))}
            </Reveal>
            <Reveal variants={stagger(0.04)} className="mt-8 flex flex-wrap justify-center gap-2">
              <motion.span variants={fadeUp} className="mr-1 self-center text-sm font-semibold text-slate-600">
                Also:
              </motion.span>
              {brand.otherModels.map((m) => (
                <motion.span
                  key={m}
                  variants={popIn}
                  whileHover={{ scale: 1.08 }}
                  className="cursor-default rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 hover:border-primary/40 hover:text-primary"
                >
                  {name} {m}
                </motion.span>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Problems */}
        <section className="bg-white py-12 md:py-16">
          <div className="container">
            <SectionHeading
              title={`Common ${name} Purifier Problems We Fix`}
              subtitle="Facing any of these? Book a visit and we'll find the cause."
            />
            <Reveal variants={stagger(0.08)} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {brand.problems.map((p) => (
                <motion.div
                  key={p}
                  variants={fadeLeft}
                  whileHover={{ x: 6 }}
                  className="group flex items-start gap-3 rounded-xl border border-red-100 bg-red-50/50 p-4 hover:border-red-200 hover:bg-red-50"
                >
                  <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500 group-hover:animate-pulse" />
                  <span className="font-medium text-slate-800">{p}</span>
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Mid-page booking banner */}
        <section className="bg-white pb-4">
          <div className="container">
            <Reveal>
              <div className="relative flex flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 p-6 text-white shadow-xl md:flex-row md:p-8">
                <motion.div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative text-center md:text-left">
                  <h3 className="text-2xl font-extrabold">Is your {name} purifier giving trouble?</h3>
                  <p className="mt-1 text-white/90">Book a technician visit now. Visit &amp; inspection ₹{VISIT_FEE}.</p>
                </div>
                <div className="relative flex flex-col gap-3 sm:flex-row">
                  <motion.button
                    type="button"
                    onClick={scrollToBook} data-track="Banner Book Now"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-orange-600 shadow-lg"
                  >
                    Book Now <ArrowRight className="h-4 w-4" />
                  </motion.button>
                  <motion.a
                    href={`tel:${PHONE}`} data-track="Banner Call"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-6 py-3 font-bold text-white hover:bg-white/10"
                  >
                    <Phone className="ring-icon h-4 w-4" /> {PHONE_DISPLAY}
                  </motion.a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-12 md:py-16">
          <div className="container">
            <SectionHeading title={`Our ${name} RO Services`} subtitle={`Complete care for your ${name} water purifier`} />
            <Reveal variants={stagger(0.1)} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {commonServices.map((s) => (
                <motion.div
                  key={s.title}
                  variants={fadeUp}
                  whileHover={hoverLift}
                  className="group rounded-xl border border-primary/20 bg-white p-6 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <Droplets className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-bold text-slate-900">
                    {name} {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-white py-12 md:py-16">
          <div className="container">
            <SectionHeading title="How It Works" />
            <Reveal variants={stagger(0.18)} className="relative grid gap-6 md:grid-cols-4">
              {/* connecting line that draws across behind the steps */}
              <motion.div
                className={`absolute left-[12%] right-[12%] top-12 hidden h-0.5 origin-left bg-gradient-to-r ${accent.from} ${accent.to} md:block`}
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease } } }}
              />
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  variants={fadeUp}
                  whileHover={hoverLift}
                  className="relative rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm hover:shadow-lg"
                >
                  <motion.div
                    variants={popIn}
                    className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r ${accent.from} ${accent.to} text-lg font-black text-white shadow-md`}
                  >
                    {i + 1}
                  </motion.div>
                  <h3 className="mb-2 font-bold text-slate-900">{s.title}</h3>
                  <p className="text-sm text-slate-600">{s.text}</p>
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Why us */}
        <section className="bg-primary/10 py-12 md:py-16">
          <div className="container">
            <SectionHeading title={`Why Choose Us for ${name} Service?`} />
            <Reveal variants={stagger(0.12)} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {whyUs.map(({ title, text, icon: Icon }) => (
                <motion.div
                  key={title}
                  variants={popIn}
                  whileHover={hoverLift}
                  className="group rounded-xl border border-primary/20 bg-white p-6 hover:shadow-xl"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white transition-transform duration-500 group-hover:rotate-[360deg]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-bold text-slate-900">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{text}</p>
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Reviews */}
        <ReviewsSection
          title={`What Our Customers Say`}
          subtitle={`What homeowners across Bangalore say about our RO service.`}
        />

        {/* FAQ */}
        <section className="overflow-hidden bg-white py-12 md:py-16">
          <div className="container max-w-3xl">
            <Reveal variants={stagger(0.07)} amount={0.1}>
              <motion.h2 variants={fadeLeft} className="mb-6 text-center text-3xl font-extrabold text-slate-900 md:text-4xl">
                {name} Service FAQs
              </motion.h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((f, i) => (
                  <motion.div key={f.q} variants={fadeUp}>
                    <AccordionItem value={`faq-${i}`}>
                      <AccordionTrigger className="text-left font-semibold hover:text-primary">{f.q}</AccordionTrigger>
                      <AccordionContent className="leading-relaxed text-slate-600">{f.a}</AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Service areas */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-12 md:py-16">
          <div className="container">
            <SectionHeading title={`${name} RO Service Areas in Bangalore`} subtitle="Doorstep service across these and nearby areas" />
            <Reveal variants={stagger(0.04)} className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {serviceAreas.map((a) => (
                <motion.div
                  key={a}
                  variants={popIn}
                  whileHover={{ scale: 1.04 }}
                  className="group flex items-center gap-2 rounded-lg border border-primary/20 bg-white p-3 hover:border-primary/50 hover:shadow-md"
                >
                  <MapPin className="h-4 w-4 flex-shrink-0 text-primary transition-transform group-hover:-translate-y-1" />
                  <span className="text-sm font-semibold text-slate-800">{a}</span>
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Final CTA */}
        <section className={`relative overflow-hidden bg-gradient-to-r ${accent.from} ${accent.to} py-12 text-white md:py-16`}>
          <motion.div
            className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            animate={{ x: [0, 60, 0], y: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-2xl"
            animate={{ x: [0, -50, 0], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <Reveal variants={stagger(0.12)} className="container relative text-center">
            <motion.h2 variants={fadeUp} className="mb-4 text-3xl font-extrabold md:text-4xl">
              Book Your {name} RO Service Today
            </motion.h2>
            <motion.p variants={fadeUp} className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
              Doorstep repair, filter change and AMC by trained technicians. Clear pricing before any work.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col justify-center gap-4 sm:flex-row">
              <motion.button
                type="button"
                onClick={scrollToBook} data-track="Final Book Online"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-8 py-4 font-bold text-white shadow-lg hover:bg-orange-600"
              >
                <CalendarCheck className="h-5 w-5" /> Book Online
              </motion.button>
              <motion.a
                href={`tel:${PHONE}`} data-track="Final Call"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                animate={{ boxShadow: ["0 0 0 0 rgba(255,255,255,0.6)", "0 0 0 14px rgba(255,255,255,0)"] }}
                transition={{ boxShadow: { duration: 1.8, repeat: Infinity } }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 font-bold text-slate-900 shadow-lg"
              >
                <Phone className="ring-icon h-5 w-5" /> Call Now: {PHONE_DISPLAY}
              </motion.a>
              <motion.a
                href={WHATSAPP_URL} data-track="Final WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-8 py-4 font-bold text-white hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp Us
              </motion.a>
            </motion.div>
          </Reveal>
        </section>
      </div>
    </MotionConfig>
  );
}
