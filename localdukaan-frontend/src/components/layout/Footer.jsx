import { Link } from "react-router-dom";
import { Store, Users, Camera, X as XIcon, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/common/Container";

const FOOTER_LINKS = [
  {
    heading: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Careers", to: "/careers" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "All Stores", to: "/stores" },
      { label: "Categories", to: "/categories" },
      { label: "Products", to: "/products" },
      { label: "AI Assistant", to: "/assistant" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "My Orders", to: "/orders" },
      { label: "Wishlist", to: "/wishlist" },
      { label: "Cart", to: "/cart" },
      { label: "Profile", to: "/profile" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms & Conditions", to: "/terms" },
    ],
  },
];

const SOCIALS = [
  { icon: Users, label: "Facebook", href: "https://facebook.com" },
  { icon: Camera, label: "Instagram", href: "https://instagram.com" },
  { icon: XIcon, label: "X (Twitter)", href: "https://x.com" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-card">
      {/* Subtle brand glow, echoes the hero without competing with it */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-80 w-80 rounded-full bg-[color-mix(in_oklab,var(--marigold)_18%,transparent)] blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] blur-3xl" />

      <Container className="relative py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-xl font-medium tracking-tight text-foreground">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-marigold text-white shadow-glow-marigold">
                <Store size={18} aria-hidden="true" />
              </div>
              <span className="font-display">
                Local<span className="text-gradient-marigold">Dukaan</span>
                <span className="text-muted-foreground">.ai</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              AI-powered hyperlocal commerce. Order groceries, food, medicines and
              services from trusted shops near you — delivered smarter.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" aria-hidden="true" />
                Bengaluru, India
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary" aria-hidden="true" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary" aria-hidden="true" />
                support@localdukaan.ai
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/70">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground/80 sm:flex-row">
          <p>© {new Date().getFullYear()} LocalDukaan.ai. All rights reserved.</p>
          <p>Made with care for local communities.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
