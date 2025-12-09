import { CheckCircle2, Shield, Zap, Users, MapPin, Phone, Star } from "lucide-react";
import React, { useState, useEffect } from "react";
import BookingForm from "@/components/site/BookingForm";
import ImageCarousel from "@/components/site/ImageCarousel";

const Bullet = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary flex-shrink-0" />
    <span>{children}</span>
  </li>
);

export default function Index() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-primary/5 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary to-primary/80 text-white py-12 md:py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container relative z-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-block mb-4 px-4 py-2 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
                ✓ Authorised Kent Service Provider
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                Authorised Kent Water Purifier Service & Repair
              </h1>
              <p className="text-lg text-white/90 mb-6">
                Expert technicians trained by Kent. Genuine spare parts. Professional installation, repair, and maintenance services for all Kent RO models.
              </p>

              <ul className="space-y-3 mb-8">
                <Bullet>Certified Kent Technicians</Bullet>
                <Bullet>Genuine Spare Parts Only</Bullet>
                <Bullet>Same-Day Service Available</Bullet>
                <Bullet>24/7 Customer Support</Bullet>
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+911169314185"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-primary px-8 py-4 font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  <Phone className="h-5 w-5" /> Call Technician
                </a>
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white text-white px-8 py-4 font-bold hover:bg-white/10 transition-colors"
                >
                  Book Service Now
                </a>
              </div>
            </div>

            <div className="relative hidden md:block h-96">
              <ImageCarousel
                images={[
                  {
                    src: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F16f1773f0de04fa3a88ebc680b1040ce?format=webp&width=800",
                    alt: "NEXT-GEN RO Water Purifiers",
                  },
                  {
                    src: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F0112b7674b1746c4a0eb76fc0d6ef791?format=webp&width=800",
                    alt: "Kent Water Purifier Banner",
                  },
                ]}
                autoSwipeInterval={5000}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kent Product Carousel */}
      <section className="py-8 md:py-12 bg-white">
        <div className="container">
          <div className="rounded-3xl overflow-hidden h-96 md:h-[500px]">
            <ImageCarousel
              images={[
                {
                  src: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F16f1773f0de04fa3a88ebc680b1040ce?format=webp&width=800",
                  alt: "NEXT-GEN RO Water Purifiers",
                },
                {
                  src: "https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F0112b7674b1746c4a0eb76fc0d6ef791?format=webp&width=800",
                  alt: "Kent Water Purifier Banner",
                },
              ]}
              autoSwipeInterval={5000}
            />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-primary/10 py-8">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <p className="text-sm text-muted-foreground">Services Done</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2K+</div>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">16+</div>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <p className="text-sm text-muted-foreground">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Booking */}
      <section id="booking" className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
                Quick Service Booking
              </h2>
              <p className="text-lg text-muted-foreground">
                Schedule your Kent RO service in 2 minutes
              </p>
            </div>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Kent Services */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
              Our Kent Water Purifier Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Complete solutions for all your Kent RO water purifier needs
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-xl bg-white border border-primary/20 p-6 hover:shadow-lg hover:border-primary/40 transition-all hover:-translate-y-1"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors mb-4">
                  {service.icon}
                </div>
                <h3 className="font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
              Why Choose Our Kent Service?
            </h2>
            <p className="text-lg text-muted-foreground">
              Trust, quality, and professional expertise
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((reason) => (
              <div key={reason.title} className="rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-8 border border-primary/20">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-white mb-4">
                  {reason.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real feedback from happy Kent RO customers
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-white rounded-xl p-6 border border-primary/10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
              Our Service Areas
            </h2>
            <p className="text-lg text-muted-foreground">
              Serving these regions with dedicated Kent technicians
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {serviceAreas.map((area) => (
              <div key={area} className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="font-semibold text-foreground">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Schedule Your Kent RO Service Today
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Professional installation, repair, and maintenance by certified Kent technicians. Book your service now and enjoy clean, safe drinking water.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+911169314185"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-primary px-8 py-4 font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              <Phone className="h-5 w-5" /> Call Now
            </a>
            <a
              href="#booking"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white text-white px-8 py-4 font-bold hover:bg-white/10 transition-colors"
            >
              Book Service
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

const services = [
  {
    title: "RO Installation",
    description: "Professional Kent RO installation by certified technicians",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "RO Repair",
    description: "Quick repair for Kent RO issues and malfunctions",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Annual Maintenance",
    description: "Regular AMC plans for optimal RO performance",
    icon: <CheckCircle2 className="h-6 w-6" />,
  },
  {
    title: "Filter/Membrane Change",
    description: "Genuine Kent spare parts replacement",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "General Servicing",
    description: "Complete RO system health check and servicing",
    icon: <Users className="h-6 w-6" />,
  },
];

const whyChoose = [
  {
    title: "Fast Service",
    description: "Same-day service available. Technician reaches within 2 hours of booking.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "Trained Technicians",
    description: "Certified by Kent with 10+ years of experience in RO service and repair.",
    icon: <Users className="h-6 w-6" />,
  },
  {
    title: "Genuine Spare Parts",
    description: "100% original Kent spare parts with warranty guarantee.",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Authorised Support",
    description: "Official Kent authorized service partner with verified warranty coverage.",
    icon: <CheckCircle2 className="h-6 w-6" />,
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Gurgaon",
    rating: 5,
    text: "Excellent service! The technician was well-trained and used genuine Kent parts. Very satisfied with the experience.",
  },
  {
    name: "Priya Singh",
    location: "Delhi NCR",
    rating: 5,
    text: "Quick service and transparent pricing. They explained everything clearly before replacing any parts. Highly recommended!",
  },
  {
    name: "Amit Patel",
    location: "Noida",
    rating: 5,
    text: "Professional and reliable. I have been using their AMC service for 2 years. Best Kent service provider!",
  },
];

const serviceAreas = [
  "Gurgaon",
  "Delhi",
  "Noida",
  "Faridabad",
  "Greater Noida",
  "Dwarka",
  "Indirapuram",
  "Vasundhara",
  "Kalkaji",
  "Sector 12 Noida",
  "Sector 18 Noida",
  "Sector 37 Noida",
];
