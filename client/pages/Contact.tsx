import { useState } from "react";
import { toast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { THANK_YOU_PATH, type ThankYouState } from "@/lib/gtm";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  function validate() {
    if (!name.trim()) return "Please enter your name.";
    if (!phone.trim()) return "Please enter your phone number.";
    if (!/^\+?[0-9\s()-]{7,20}$/.test(phone)) return "Please enter a valid phone number.";
    if (!email.trim()) return "Please enter your email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email.";
    if (!message.trim()) return "Please enter a message.";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) {
      toast({ title: "Validation error", description: err });
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("message", message);

      const response = await fetch("https://formspree.io/f/xyzqwpya", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const thanks: ThankYouState = {
          form: "contact",
          submissionId: crypto.randomUUID(),
          phone,
          email,
          sourcePage: window.location.pathname,
        };
        navigate(THANK_YOU_PATH.contact, { state: thanks });
      } else {
        toast({ title: "Error", description: "Failed to send message. Please try again." });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to send message. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="container py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold">Contact Us</h1>
        <p className="mt-2 text-muted-foreground">Reach out for bookings, AMC, or any questions. Call us at <a href="tel:+917676096406" className="text-primary">+91 76760 96406</a>.</p>

        <div className="mt-6 grid gap-4 rounded-2xl bg-white p-6 text-sm shadow-sm ring-1 ring-border sm:grid-cols-2">
          <div>
            <div className="font-semibold text-foreground">BOOK RO SERVICE</div>
            <div className="text-muted-foreground">Independent water purifier service provider</div>
            <div className="mt-2 text-muted-foreground">Bangalore, Karnataka</div>
          </div>
          <div className="space-y-1 text-muted-foreground">
            <div>Phone: <a href="tel:+917676096406" className="text-primary">+91 76760 96406</a></div>
            <div>WhatsApp: <a href="https://wa.me/+917676096406" target="_blank" rel="noopener noreferrer" className="text-primary">+91 76760 96406</a></div>
            <div>Email: <a href="mailto:24x7roservice@gmail.com" className="text-primary">24x7roservice@gmail.com</a></div>          </div>
        </div>

        <form id="contact-form" className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col">
              <span className="text-sm font-medium">Full name</span>
              <input className="mt-2 rounded-md border px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="flex flex-col">
              <span className="text-sm font-medium">Phone</span>
              <input className="mt-2 rounded-md border px-3 py-2" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>
          </div>

          <label className="flex flex-col">
            <span className="text-sm font-medium">Email</span>
            <input className="mt-2 rounded-md border px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium">Message</span>
            <textarea rows={5} className="mt-2 rounded-md border px-3 py-2" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>

          <div className="mt-4">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
