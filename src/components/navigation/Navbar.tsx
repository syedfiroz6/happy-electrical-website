
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Menu,
  X,
  Zap,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="navbar container">

        <Link
          href="/"
          className="brand"
          onClick={closeMenu}
          aria-label="Happy Electrical Corporation Home"
        >
          <span className="brand-symbol">
            <Zap size={25} strokeWidth={2.2} />
          </span>

          <span className="brand-text">
            <strong>HAPPY ELECTRICAL</strong>
            <span>CORPORATION</span>
          </span>
        </Link>

        <nav
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "active" : ""}`}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="mobile-enquiry"
            onClick={closeMenu}
          >
            Send an Enquiry
            <ArrowUpRight size={17} />
          </Link>
        </nav>

        <Link href="/contact" className="navbar-cta">
          <span>Get In Touch</span>
          <ArrowUpRight size={17} />
        </Link>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav-backdrop ${menuOpen ? "backdrop-visible" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </header>
  );
}
