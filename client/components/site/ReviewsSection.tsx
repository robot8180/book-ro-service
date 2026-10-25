import { Star } from "lucide-react";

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

export default function ReviewsSection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container">
        <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">Customer Reviews</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          What our customers across Bangalore say about our RO service.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
              <div className="flex gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm text-foreground/80">"{r.text}"</p>
              <div className="mt-4 text-sm font-semibold">{r.name}</div>
              <div className="text-xs text-muted-foreground">{r.location}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
