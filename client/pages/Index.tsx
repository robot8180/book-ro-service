import { CheckCircle2, Shield, Zap, Users, MapPin, Phone, Star, MessageCircle } from "lucide-react";
import React, { useState, useEffect } from "react";

const Bullet = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <li className={`flex items-start gap-2 ${className}`}>
    <CheckCircle2 className="mt-0.5 h-4 w-4 text-blue-600 flex-shrink-0" />
    <span className="text-sm md:text-base text-slate-700 font-medium">{children}</span>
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
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-slate-50 text-foreground py-8 md:py-12">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl" style={{ animation: 'float 4s ease-in-out infinite', animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-accent/15 rounded-full blur-2xl" style={{ animation: 'float 3.5s ease-in-out infinite', animationDelay: '0.5s' }}></div>
        </div>
        <div className="container relative z-10">
          <div className="grid gap-8 md:gap-12 md:grid-cols-2 items-center">
            {/* Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 border border-blue-200/50 animate-bounce-in-scale shadow-lg hover:shadow-xl transition-all">
                <span className="text-2xl animate-float">✓</span>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">Kent Service Provider</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4 bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent animate-fade-in-up delay-100 animate-glow">
                Kent Water Purifier Service & Repair
              </h1>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed max-w-2xl animate-fade-in-up delay-200">
                Expert technicians trained by Kent. Genuine spare parts. Professional installation, repair, and maintenance services for all Kent RO models.
              </p>

              <ul className="space-y-2 mb-6">
                <Bullet className="animate-fade-in-up delay-300">Certified Kent Technicians</Bullet>
                <Bullet className="animate-fade-in-up delay-400">Genuine Spare Parts Only</Bullet>
                <Bullet className="animate-fade-in-up delay-500">Same-Day Service Available</Bullet>
                <Bullet className="animate-fade-in-up delay-600">24/7 Customer Support</Bullet>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:08047829156"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 font-bold text-sm md:text-base shadow-lg hover:shadow-2xl transition-all hover:scale-110 hover:from-blue-700 hover:to-blue-800 animate-fade-in-up delay-300 relative overflow-hidden group"
                >
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 group-hover:translate-x-full transition-transform duration-500"></span>
                  <Phone className="h-4 w-4 relative z-10" /> <span className="relative z-10">Call Now: 080-4782-9156</span>
                </a>
                <a
                  href="https://wa.me/+918047829156"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#25D366] to-[#20BA5A] text-white px-6 py-3 font-bold text-sm md:text-base shadow-lg hover:shadow-2xl transition-all hover:scale-110 animate-fade-in-up delay-400 relative overflow-hidden group"
                  style={{ animation: 'fadeInUp 0.8s ease-out 0.4s forwards, pulse 2s cubic-bezier(0.4, 0, 0.6, 1) 0.4s infinite' }}
                >
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 group-hover:translate-x-full transition-transform duration-500"></span>
                  <MessageCircle className="h-4 w-4 relative z-10" /> <span className="relative z-10">WhatsApp Booking</span>
                </a>
                <a
                  href="tel:08047829156"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-blue-600 text-blue-600 px-6 py-3 font-bold text-sm md:text-base hover:bg-blue-50 transition-all hover:scale-110 hover:shadow-lg animate-fade-in-up delay-500 relative group overflow-hidden"
                >
                  <span className="absolute inset-0 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 -z-10"></span>
                  <Phone className="h-4 w-4 group-hover:text-white relative z-10" /> <span className="group-hover:text-white relative z-10">Book Service Now</span>
                </a>
              </div>
            </div>

            {/* Kent Water Purifier Images - Modern Premium Style */}
            <div className="flex flex-col gap-6">
              {/* Featured Large Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-all"></div>
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50 border-2 border-blue-200/50 shadow-2xl hover:shadow-3xl transition-all hover:scale-102 p-6">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F5289df8d966c494787040bcefd7d147c?format=webp&width=800&height=1200"
                    alt="Kent Grand Plus Water Purifier"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              {/* Three Product Cards Grid */}
              <div className="grid grid-cols-3 gap-4">
                {/* Card 1 - Tilted Left */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-300 to-blue-200 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-all"></div>
                  <div className="relative rounded-2xl overflow-hidden bg-white border border-blue-200 shadow-lg hover:shadow-xl transition-all hover:-rotate-2 hover:scale-105 p-4 h-full flex items-center justify-center">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F86612f4a7e0044838f29c7c857093db5?format=webp&width=800&height=1200"
                      alt="Kent Water Purifier Model"
                      className="w-full h-64 object-contain"
                    />
                  </div>
                </div>

                {/* Card 2 - Center Focus */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-2xl blur-lg opacity-25 group-hover:opacity-50 transition-all"></div>
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-300/60 shadow-lg hover:shadow-2xl transition-all hover:scale-110 p-4 h-full flex items-center justify-center">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F2f4f07b7102f4246990402a96ec4807c?format=webp&width=800&height=1200"
                      alt="Kent Ace Star Water Purifier"
                      className="w-full h-64 object-contain"
                    />
                  </div>
                </div>

                {/* Card 3 - Tilted Right */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-blue-300 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-all"></div>
                  <div className="relative rounded-2xl overflow-hidden bg-white border border-blue-200 shadow-lg hover:shadow-xl transition-all hover:rotate-2 hover:scale-105 p-4 h-full flex items-center justify-center">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2F8cb586b88ee048f0837393ae6fb0997e?format=webp&width=800&height=1200"
                      alt="Kent Grand Star Water Purifier"
                      className="w-full h-64 object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Banner Image */}
      <section className="bg-white py-8 md:py-12">
        <div className="container">
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F149006f4100f464682006e677a9bbb4c%2Fd303187ed0384aeeab05873b2b3e6c5f?format=webp&width=800"
              alt="NEXT-GEN RO Water Purifiers - Kent Water Purifier Service"
              className="w-full h-auto object-cover"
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
              href="tel:08047829156"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-primary px-8 py-4 font-bold shadow-lg hover:shadow-xl transition-all hover:scale-110"
            >
              <Phone className="h-5 w-5 animate-pulse" /> Call Now: 080-4782-9156
            </a>
            <a
              href="tel:08047829156"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white text-white px-8 py-4 font-bold hover:bg-white/10 transition-colors"
            >
              <Phone className="h-5 w-5" /> Book Service by Call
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
    title: "Professional Support",
    description: "Individual Kent service provider with verified warranty coverage and expert assistance.",
    icon: <CheckCircle2 className="h-6 w-6" />,
  },
];

const testimonials = [
  {
    name: "Vikram Reddy",
    location: "Indiranagar, Bangalore",
    rating: 5,
    text: "Excellent service! The technician was well-trained and used genuine Kent parts. Very satisfied with the experience.",
  },
  {
    name: "Priya Sharma",
    location: "Koramangala, Bangalore",
    rating: 5,
    text: "Quick service and transparent pricing. They explained everything clearly before replacing any parts. Highly recommended!",
  },
  {
    name: "Arjun Krishnan",
    location: "Whitefield, Bangalore",
    rating: 5,
    text: "Professional and reliable. I have been using their AMC service for 2 years. Best Kent service provider!",
  },
];

const serviceAreas = [
  "Indiranagar",
  "Koramangala",
  "Whitefield",
  "Bellandur",
  "Marathahalli",
  "Bannerghatta Road",
  "JP Nagar",
  "Malleswaram",
  "Jayanagar",
  "Benson Town",
  "Rammurthy Nagar",
  "Bangalore",
];
