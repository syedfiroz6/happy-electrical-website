
import Link from "next/link";
import {
  ArrowUpRight,
  Zap,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="brand-symbol">
                <Zap size={25} strokeWidth={2.2} />
              </span>
              <span className="brand-text">
                <strong>HAPPY ELECTRICAL</strong>
                <span>CORPORATION</span>
              </span>
            </Link>

            <p>
              Electrical products and equipment supply for
              commercial, industrial and transformer-related
              requirements.
            </p>

            <Link href="/contact" className="footer-cta">
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>

            <a href="tel:+919494664896">
              <Phone size={17} />
              +91 94946 64896
            </a>

            <a href="tel:+919703166859">
              <Phone size={17} />
              +91 97031 66859
            </a>

            <a href="mailto:happyelectricalcorporation@gmail.com">
              <Mail size={17} />
              happyelectricalcorporation@gmail.com
            </a>

            <p>
              <MapPin size={17} />
              Srinagar 7/3, Guntur, Andhra Pradesh, India
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Happy Electrical Corporation© 2026 Happy Electrical Corporation.
            All rights reserved.
          </p>
          <span>Electrical Products & Supply</span>
        </div>
      </div>
    </footer>
  );
}
