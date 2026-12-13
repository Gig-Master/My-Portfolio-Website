import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";

const navigation = [
  { to: "/" as const, label: "Home" },
  { to: "/services" as const, label: "Services" },
  { to: "/work" as const, label: "Work" },
  { to: "/about" as const, label: "About" },
];

export function PortfolioShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-container site-header-inner">
          <Link className="brand-link" to="/" aria-label="James Njoroge, home">
            <img
              alt=""
              aria-hidden="true"
              className="brand-logo"
              fetchPriority="high"
              height="52"
              src="/images/jn-monogram-logo.webp"
              width="52"
            />
            <span className="brand-wordmark">
              <span>James Njoroge</span>
              <span className="brand-caption">Digital Solution Specialist</span>
            </span>
          </Link>

          <Button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            type="button"
            variant="ghost"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>

          <nav
            aria-label="Primary navigation"
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
          >
            {navigation.map((item) => {
              const isActive = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className="nav-link"
                  key={item.to}
                  onClick={() => setMenuOpen(false)}
                  to={item.to}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button asChild className="action-button button-primary nav-contact" size="default">
              <Link onClick={() => setMenuOpen(false)} to="/contact">
                Let’s talk <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <div>
            <Link className="footer-brand" to="/">
              James Njoroge
            </Link>
            <p className="footer-caption">Digital Solution Specialist · Kenya</p>
          </div>
          <div className="footer-contact">
            <a href="mailto:jamesnjorogetech@gmail.com">jamesnjorogetech@gmail.com</a>
            <a href="tel:+254704116291">+254 704 116291</a>
          </div>
          <a
            className="footer-whatsapp"
            href="https://wa.me/254704116291"
            rel="noreferrer"
            target="_blank"
          >
            WhatsApp <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} James Njoroge</span>
          <span>Thoughtful technology. Practical outcomes.</span>
        </div>
      </footer>
    </>
  );
}

export function PageIntro({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="site-container page-intro-inner">
        <p className="eyebrow">{kicker}</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-description">{description}</p>
      </div>
    </section>
  );
}
