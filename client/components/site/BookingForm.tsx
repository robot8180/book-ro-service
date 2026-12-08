import React, { useState } from "react";
import { Phone, MapPin, Wrench, User, CalendarCheck } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { submitBooking } from "@/lib/tracking";
import { useNavigate } from "react-router-dom";
import { THANK_YOU_PATH, type ThankYouState } from "@/lib/gtm";

const fieldClass =
  "w-full h-12 rounded-xl border border-border bg-muted/30 px-4 text-base outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/30";

const labelClass = "mb-2 flex items-center gap-2 text-sm font-semibold text-foreground";

export default function BookingForm({ onSuccess }: { onSuccess?: () => void } = {}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    issue: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = new FormData();
      body.append("name", formData.name);
      body.append("phone", formData.phone);
      body.append("location", formData.location);
      body.append("service_type", formData.issue);
      body.append("_subject", "New RO service booking");

      const [saved, emailed] = await Promise.all([
        submitBooking({
          name: formData.name,
          phone: formData.phone,
          location: formData.location,
          issue: formData.issue,
        }),
        fetch("https://formspree.io/f/xyzqwpya", {
          method: "POST",
          headers: { Accept: "application/json" },
          body,
        })
          .then((res) => res.ok)
          .catch(() => false),
      ]);

      if (saved || emailed) {
        const thanks: ThankYouState = {
          form: "booking",
          submissionId: crypto.randomUUID(),
          phone: formData.phone,
          service: formData.issue,
          sourcePage: window.location.pathname,
        };
        setFormData({ name: "", phone: "", location: "", issue: "" });
        onSuccess?.();
        navigate(THANK_YOU_PATH.booking, { state: thanks });
      } else {
        toast({ title: "Error", description: "Booking failed. Please try again or call us." });
      }
    } catch {
      toast({ title: "Error", description: "Booking failed. Please try again or call us." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      aria-label="booking-form"
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-xl"
    >
      <div className="bg-gradient-to-r from-primary to-sky-500 px-6 py-6 text-white md:px-8">
        <div className="flex items-center gap-3">
          <CalendarCheck className="h-7 w-7" />
          <h3 className="text-xl font-extrabold md:text-2xl">Quick Booking</h3>
        </div>
        <p className="mt-1 text-sm text-white/90">Fill in your details and we will get back to you fast.</p>
      </div>

      <div className="space-y-5 p-6 md:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>
              <User className="h-4 w-4 text-primary" />
              Your Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              <Phone className="h-4 w-4 text-primary" />
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91"
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              <MapPin className="h-4 w-4 text-primary" />
              Service Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Area / Locality"
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              <Wrench className="h-4 w-4 text-primary" />
              Service Type
            </label>
            <select
              name="issue"
              value={formData.issue}
              onChange={handleChange}
              className={fieldClass}
              required
            >
              <option value="">Select service type</option>
              <option value="Installation">RO Installation</option>
              <option value="Repair">RO Repair</option>
              <option value="AMC">Annual Maintenance (AMC)</option>
              <option value="Filter Change">Filter/Membrane Change</option>
              <option value="RO Servicing">General Servicing</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-accent py-3.5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:bg-accent/90 hover:shadow-xl active:scale-[0.98] disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Book Service Now"}
        </button>

        <p className="text-center text-xs text-muted-foreground">Our technician will call you within 2 hours</p>
      </div>
    </form>
  );
}
