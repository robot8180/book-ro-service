export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="bg-primary/5 py-6">
        <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-extrabold text-primary">Caring for 45,000+ families annually</h3>
            <p className="mt-2 text-sm text-muted-foreground">Trusted doorstep RO service, installations & AMC across Hyderabad and nearby regions — with love.</p>
          </div>
          <div className="flex gap-3">
            <img src="/purifier1.svg" alt="purifier" className="h-16 w-24 rounded-md object-cover shadow-sm" />
            <img src="/purifier2.svg" alt="purifier" className="h-16 w-24 rounded-md object-cover shadow-sm" />
            <img src="/purifier3.svg" alt="purifier" className="h-16 w-24 rounded-md object-cover shadow-sm" />
          </div>
        </div>
      </div>

      <div className="container py-10 grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold">24x7 RO Service</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Business Relationship- UDYAM-UP-45-0014203
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Address: Vill Mangadpur, Post Myasur, Thana Sunnagri, Kasganj, Uttar Pradesh 207245
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              Phone: <a className="text-primary hover:underline" href="tel:+911169314185">+911169314185</a>
            </li>
            <li>
              Email: <a className="text-primary hover:underline" href="mailto:info@bookroservice.com">info@bookroservice.com</a>
            </li>
            <li>
              Website: <a className="text-primary hover:underline" href="https://24x7roservice.co.in" target="_blank" rel="noreferrer">24x7roservice.co.in</a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:underline" href="/about">About Us</a></li>
            <li><a className="hover:underline" href="/services">Services</a></li>
            <li><a className="hover:underline" href="/gallery">Gallery</a></li>
            <li><a className="hover:underline" href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Gallery</h4>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <img src="/gallery1.svg" alt="gallery 1" className="h-20 w-full rounded-lg object-cover shadow-sm" />
            <img src="/gallery2.svg" alt="gallery 2" className="h-20 w-full rounded-lg object-cover shadow-sm" />
            <img src="/gallery3.svg" alt="gallery 3" className="h-20 w-full rounded-lg object-cover shadow-sm" />
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © 2025 QuickROFix. All Rights Reserved. Designed & Maintained by QuickROFix Team
      </div>
    </footer>
  );
}
