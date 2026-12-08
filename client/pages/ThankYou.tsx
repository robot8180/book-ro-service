import { useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { CheckCircle2, Phone } from "lucide-react";
import { pushDataLayer, toE164, type LeadForm, type ThankYouState } from "@/lib/gtm";
import { PHONE, PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/brands";

const COPY: Record<LeadForm, { title: string; body: string }> = {
  booking: {
    title: "Thank you! Your booking is received.",
    body: "Our technician will call you within 2 hours to confirm your visit.",
  },
  contact: {
    title: "Thank you! Your message is sent.",
    body: "We will get back to you shortly.",
  },
};

const COUNTED_KEY = "ro_counted_leads";

function alreadyCounted(id: string) {
  try {
    const list: string[] = JSON.parse(sessionStorage.getItem(COUNTED_KEY) ?? "[]");
    if (list.includes(id)) return true;
    sessionStorage.setItem(COUNTED_KEY, JSON.stringify([...list, id]));
  } catch {
    // sessionStorage unavailable: count it once for this page load
  }
  return false;
}

export default function ThankYou({ form }: { form: LeadForm }) {
  const location = useLocation();
  const state = location.state as ThankYouState | null;
  const valid = state?.form === form && !!state.submissionId;

  useEffect(() => {
    document.title = "Thank You – BOOK RO SERVICE";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  useEffect(() => {
    // Only a real form submission counts as a conversion; a refresh or a direct visit does not.
    if (!valid || alreadyCounted(state.submissionId)) return;
    const phone = state.phone ? toE164(state.phone) : undefined;
    const userData: Record<string, string> = {};
    if (phone) userData.phone_number = phone;
    if (state.email) userData.email = state.email.trim().toLowerCase();

    pushDataLayer("generate_lead", {
      form_type: form,
      lead_id: state.submissionId,
      service_type: state.service,
      source_page: state.sourcePage,
      user_data: Object.keys(userData).length ? userData : undefined,
    });
  }, [valid, form, state]);

  // Nothing to thank anyone for without a submission: send direct visits home.
  if (!valid) return <Navigate to="/" replace />;

  const copy = COPY[form];
  return (
    <section className="container py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-primary/10 bg-white p-8 text-center shadow-xl md:p-12">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />
        <h1 className="mt-4 text-2xl font-extrabold md:text-3xl">{copy.title}</h1>
        <p className="mt-3 text-muted-foreground">{copy.body}</p>
        <p className="mt-6 text-sm text-muted-foreground">Need help right away?</p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <a
            href={`tel:${PHONE}`}
            data-track="Thank You Call"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow hover:bg-primary/90"
          >
            <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-track="Thank You WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white shadow hover:bg-[#20BA5A]"
          >
            WhatsApp
          </a>
        </div>
        <Link to="/" className="mt-8 inline-block text-sm font-semibold text-primary hover:underline">
          Back to home
        </Link>
      </div>
    </section>
  );
}
