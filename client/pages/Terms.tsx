export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-50 to-white border-b border-blue-100">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Terms & Conditions</h1>
            <p className="text-slate-600">
              Last updated: September 2025
            </p>
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-slate-700 leading-relaxed mb-6">
            These Terms & Conditions govern your use of Water Purifier Service Centre
            website and services. By accessing or using our website or booking
            services you agree to these terms.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Services</h2>
          <p className="text-slate-700 mb-6">
            We provide doorstep RO installation, repair, maintenance and annual
            maintenance contracts (AMCs). Service availability, pricing and
            timelines are subject to change and may vary by location.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Bookings & Payments</h2>
          <ul className="space-y-2 text-slate-700 mb-6">
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                Bookings can be made via phone or online. You must provide accurate
                contact information.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                Prices shown are for reference. Final charges for parts and specific
                repairs will be confirmed by the technician.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 flex-shrink-0">•</span>
              <span>
                Payment methods and terms will be displayed at checkout where
                applicable. Refunds and cancellations follow our refund policy.
              </span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Customer Responsibilities
          </h2>
          <p className="text-slate-700 mb-6">
            Customers must provide safe access to the equipment and truthful
            information about the RO unit. Deliberate damage, misrepresentation or
            obstruction of the technician may result in additional charges.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Warranties & Liability</h2>
          <p className="text-slate-700 mb-6">
            We provide services using reasonable care and skill. Parts installed
            may carry manufacturer warranties. To the fullest extent permitted by
            law, our liability for any claim relating to services is
            limited to the amount paid for the relevant service.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Intellectual Property</h2>
          <p className="text-slate-700 mb-6">
            All content on the website including text, logos and images is owned
            or licensed by Water Purifier Service Centre and may not be used without permission.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Changes to Terms</h2>
          <p className="text-slate-700 mb-6">
            We may update these terms from time to time. We will post updates on
            our website; your continued use of services constitutes acceptance of
            the updated terms.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Contact</h2>
          <p className="text-slate-700 mb-6">
            For questions about these Terms, contact us at{" "}
            <a href="mailto:info@bookroservice.com" className="text-blue-600 hover:text-blue-700 font-semibold">
              info@bookroservice.com
            </a>{" "}
            or call{" "}
            <a href="tel:+912269621807" className="text-blue-600 hover:text-blue-700 font-semibold">
              +91 22 6962 1807
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
