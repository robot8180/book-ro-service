export default function Footer() {
  return (
    <footer className="border-t bg-white">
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
              Phone: <a className="text-primary hover:underline" href="tel:18005321688">18005321688</a>
            </li>
            <li>
              Email: <a className="text-primary hover:underline" href="mailto:service@24x7aquaroservicecenter.com">service@24x7aquaroservicecenter.com</a>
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
        ©2025 24x7 RO Service. All rights reserved.
      </div>
    </footer>
  );
}
