import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rahul S.",
    location: "Koramangala, Bangalore",
    text: "Technician came on time, checked the whole purifier and explained every part before replacing it. Very professional.",
  },
  {
    name: "Priya M.",
    location: "Whitefield, Bangalore",
    text: "Quick doorstep service for my RO. Transparent pricing and no hidden charges. Would recommend.",
  },
  {
    name: "Arjun K.",
    location: "Indiranagar, Bangalore",
    text: "Booked the AMC plan and the service visits have been regular. Water tastes much better now.",
  },
];

export default function ReviewsSection({
  title = "Customer Reviews",
  subtitle = "What our customers across Bangalore say about our RO service.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container">
        <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">{subtitle}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="relative rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-primary/10" aria-hidden />
              <div className="flex gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm text-foreground/80">"{r.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-sky-500 text-sm font-bold text-white">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
