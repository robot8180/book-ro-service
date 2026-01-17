export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-50 to-white border-b border-blue-100">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Privacy Policy</h1>
            <p className="text-slate-600">
              Last updated: September 2025
            </p>
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-slate-700 leading-relaxed mb-6">
            At Water Purifier Service Centre (operating as a Kent RO service partner), we respect your privacy and
            are committed to protecting the personal information you share with
            us. This Privacy Policy explains how we collect, use, disclose and
            protect your information when you use our website or services.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Information We Collect</h2>
          <ul className="space-y-2 text-slate-700">
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                Contact details you provide (name, phone number, email) when booking
                or contacting us.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                Service details such as device model, service requests, and feedback
                submitted to help us deliver service.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                Usage and technical data collected automatically (IP address,
                browser, pages visited) to improve the site and prevent abuse.
              </span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How We Use Your Information
          </h2>
          <ul className="space-y-2 text-slate-700">
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                To respond to your booking requests and communicate about service
                appointments.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                To process payments and manage any post-service support or warranty
                claims.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                To improve our website, services and customer experience; to analyze
                usage patterns.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                To comply with legal obligations and to prevent fraudulent or
                abusive activity.
              </span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Sharing & Disclosure</h2>
          <p className="text-slate-700 mb-4">
            We do not sell your personal information. We may share information
            with:
          </p>
          <ul className="space-y-2 text-slate-700">
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                Trusted service partners who assist with delivery of service
                (technicians, logistics) on a need-to-know basis.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>Payment processors when you make a payment.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>Law enforcement or regulators when required by law.</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Your Choices</h2>
          <p className="text-slate-700 mb-6">
            You can choose not to provide certain personal information, but this
            may limit our ability to provide services. You may also opt out of
            marketing communications by contacting us or using an unsubscribe
            option where available.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Data Security</h2>
          <p className="text-slate-700 mb-6">
            We apply reasonable administrative, technical and physical safeguards
            to protect personal information. No online system can be completely
            secure, so please also take care when sharing sensitive information.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Retention</h2>
          <p className="text-slate-700 mb-6">
            We retain personal information for as long as necessary to provide
            services, comply with legal obligations and resolve disputes.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Contact Us</h2>
          <p className="text-slate-700 mb-6">
            If you have questions about this Privacy Policy or wish to exercise
            your rights, email us at{" "}
            <a href="mailto:info@bookroservice.com" className="text-blue-600 hover:text-blue-700 font-semibold">
              info@bookroservice.com
            </a>{" "}
            or call{" "}
            <a href="tel:+912269621807" className="text-blue-600 hover:text-blue-700 font-semibold">
              +91 22 6962 1807
            </a>
            .
          </p>

          <p className="text-slate-700 mt-10 pt-6 border-t border-blue-100">
            By using our site and services you agree to the terms of this policy.
          </p>
        </div>
      </section>
    </div>
  );
}
