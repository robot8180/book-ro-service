import {
  CheckCircle2,
  Shield,
  Zap,
  Users,
  MapPin,
  Phone,
  Star,
  MessageCircle,
} from "lucide-react";
import React, { useState, useEffect } from "react";

const Bullet = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <li className={`flex items-start gap-2 ${className}`}>
    <CheckCircle2 className="mt-0.5 h-4 w-4 text-blue-600 flex-shrink-0" />
    <span className="text-sm md:text-base text-slate-700 font-medium">
      {children}
    </span>
  </li>
);

export default function AoSimit() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50 text-foreground py-12 md:py-20 border-b border-blue-100">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-100/20 rounded-full blur-3xl"></div>
        </div>
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-100 border border-blue-300 shadow-md">
                <span className="text-lg">✓</span>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                  Official AO Simit Service Partner
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4 text-slate-900">
                AO Simit Water Purifier Service & Repair
              </h1>
              <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed">
                Expert technicians trained for AO Simit. 100% genuine spare
                parts. Professional installation, repair, and maintenance
                services for all AO Simit RO models across the city.
              </p>

              <ul className="space-y-3 mb-8">
                <Bullet className="animate-fade-in-up delay-300">
                  Certified AO Simit Technicians with 10+ Years Experience
                </Bullet>
                <Bullet className="animate-fade-in-up delay-400">
                  100% Genuine Spare Parts with Warranty
                </Bullet>
                <Bullet className="animate-fade-in-up delay-500">
                  Same-Day Service Available
                </Bullet>
                <Bullet className="animate-fade-in-up delay-600">
                  24/7 Customer Support & After-Sales Service
                </Bullet>
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:02269621807"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 text-white px-6 md:px-8 py-3 md:py-4 font-bold text-sm md:text-base shadow-lg hover:shadow-2xl hover:bg-blue-700 transition-all transform hover:scale-105 group"
                >
                  <Phone className="h-5 w-5" />{" "}
                  <span>Call Now: 022-6962-1807</span>
                </a>
                <a
                  href="https://wa.me/+912269621807"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 text-white px-6 md:px-8 py-3 md:py-4 font-bold text-sm md:text-base shadow-lg hover:shadow-2xl hover:bg-green-700 transition-all transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />{" "}
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>
            <div className="hidden md:block relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg"
                  alt="Professional Service Technician"
                  className="w-full h-auto object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-2xl"></div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 border-2 border-blue-100 max-w-xs">
                <p className="text-sm font-bold text-slate-900">
                  Expert Technicians Ready
                </p>
                <p className="text-xs text-slate-600">
                  Available 24/7 for your AO Simit RO service
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Trust Badges */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-12 md:py-16 border-y border-blue-100">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              Why Trust Us
            </h2>
            <p className="text-slate-600">
              Authorized AO Simit Service Partner with proven expertise
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="text-4xl font-black text-blue-600 mb-2">500+</div>
              <p className="text-sm font-semibold text-slate-600">
                Services Completed
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="text-4xl font-black text-blue-600 mb-2">2K+</div>
              <p className="text-sm font-semibold text-slate-600">
                Happy Customers
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="text-4xl font-black text-blue-600 mb-2">10+</div>
              <p className="text-sm font-semibold text-slate-600">
                Years Experience
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="text-4xl font-black text-blue-600 mb-2">24/7</div>
              <p className="text-sm font-semibold text-slate-600">
                Support Available
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AO Simit Services */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Our AO Simit Water Purifier Services
            </h2>
            <p className="text-lg text-slate-600">
              Complete solutions for all your AO Simit RO water purifier needs
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-xl bg-gradient-to-br from-white to-blue-50 border border-blue-100 p-6 hover:shadow-lg hover:border-blue-300 transition-all hover:-translate-y-2 hover:shadow-blue-100/50"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-blue-600 text-white group-hover:bg-blue-700 transition-colors mb-4 shadow-md">
                  {service.icon}
                </div>
                <h3 className="font-bold text-slate-900 mb-2 text-base">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white border-t border-blue-100">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Why Choose Our AO Simit Service?
            </h2>
            <p className="text-lg text-slate-600">
              Trust, quality, and professional expertise backed by AO Simit
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((reason) => (
              <div
                key={reason.title}
                className="rounded-xl bg-white p-8 border border-blue-100 shadow-sm hover:shadow-md hover:border-blue-300 transition-all"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 text-white mb-4 shadow-lg">
                  {reason.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              What Our Customers Say
            </h2>
            <p className="text-lg text-slate-600">
              Real feedback from happy AO Simit RO customers
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md hover:border-blue-300 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 italic text-sm leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-blue-100 pt-4">
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white border-t border-blue-100">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Our Service Areas
            </h2>
            <p className="text-lg text-slate-600">
              Serving these regions with dedicated AO Simit technicians
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-3 p-4 rounded-lg bg-white border border-blue-200 hover:border-blue-400 hover:shadow-md transition-all group"
              >
                <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-slate-900">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Schedule Your AO Simit RO Service Today
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Professional installation, repair, and maintenance by certified AO
            Simit technicians. Book your service now and enjoy clean, safe
            drinking water for your family.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:02269621807"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-blue-600 px-8 py-4 font-bold shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <Phone className="h-5 w-5" /> Call Now: 022-6962-1807
            </a>
            <a
              href="https://wa.me/+912269621807"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white text-white px-8 py-4 font-bold hover:bg-white/10 transition-all transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" /> Book on WhatsApp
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
    description:
      "Professional AO Simit RO installation by certified technicians",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "RO Repair",
    description: "Quick repair for AO Simit RO issues and malfunctions",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Annual Maintenance",
    description: "Regular AMC plans for optimal RO performance",
    icon: <CheckCircle2 className="h-6 w-6" />,
  },
  {
    title: "Filter/Membrane Change",
    description: "Genuine AO Simit spare parts replacement",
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
    description:
      "Same-day service available. Technician reaches within 2 hours of booking.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "Trained Technicians",
    description:
      "Certified for AO Simit with 10+ years of experience in RO service and repair.",
    icon: <Users className="h-6 w-6" />,
  },
  {
    title: "Genuine Spare Parts",
    description: "100% original AO Simit spare parts with warranty guarantee.",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Professional Support",
    description:
      "Individual AO Simit service provider with verified warranty coverage and expert assistance.",
    icon: <CheckCircle2 className="h-6 w-6" />,
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "HITEC City, Hyderabad",
    rating: 5,
    text: "Excellent service! The technician was well-trained and used genuine AO Simit parts. Very satisfied with the experience.",
  },
  {
    name: "Priya Singh",
    location: "Banjara Hills, Hyderabad",
    rating: 5,
    text: "Quick service and transparent pricing. They explained everything clearly before replacing any parts. Highly recommended!",
  },
  {
    name: "Amit Patel",
    location: "Kukatpally, Hyderabad",
    rating: 5,
    text: "Professional and reliable. I have been using their AMC service for 2 years. Best AO Simit service provider!",
  },
];

const serviceAreas = [
  "HITEC City",
  "Banjara Hills",
  "Kondapur",
  "Gachibowli",
  "Jubilee Hills",
  "Madhapur",
  "Secunderabad",
  "Kukatpally",
  "Uppal",
  "Lingampalli",
  "Ameerpet",
  "Hyderabad",
];
