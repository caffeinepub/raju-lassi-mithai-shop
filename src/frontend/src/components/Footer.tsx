import { Clock, MapPin, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-secondary-foreground text-secondary mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="font-display font-bold text-lg text-accent mb-3">
            Raju Lassi & Mithai Shop
          </h3>
          <p className="text-sm text-secondary/80 leading-relaxed">
            Authentic Indian sweets and lassi made fresh daily with love and
            tradition.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-secondary mb-3">Contact Us</h4>
          <ul className="space-y-2 text-sm text-secondary/80">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
              <span>Jagdishpur, Sultanpur, Uttar Pradesh - 227817</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <a href="tel:+919999999999" className="hover:text-accent">
                +91 99999 99999
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent shrink-0" />
              <span>7:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-secondary mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-secondary/80">
            {["/", "/products", "/cart", "/admin"].map((href) => (
              <li key={href}>
                <a href={href} className="hover:text-accent transition-colors">
                  {href === "/"
                    ? "Home"
                    : href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-secondary mb-3">Find Us</h4>
          <div className="rounded-lg overflow-hidden h-32">
            <iframe
              title="Shop Location"
              src="https://maps.google.com/maps?q=Jagdishpur+Sultanpur+Uttar+Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-secondary/20 py-4 text-center text-xs text-secondary/60">
        © {year}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-accent"
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}
