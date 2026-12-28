import { useEffect, useState, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { navLinks } from "../data/homepage";

const preventAction = (event: MouseEvent<HTMLElement>) => {
  event.preventDefault();
};

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 18);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-header__inner container">
        <a
          className="brand-link"
          role="link"
          tabIndex={0}
          aria-disabled="true"
          onClick={preventAction}
          aria-label="PlanetSpark home"
        >
          <img
            src={`${import.meta.env.BASE_URL}media/planetspark-logo.png`}
            alt="PlanetSpark"
            width="1957"
            height="461"
            fetchPriority="high"
          />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link, index) => (
            <a
              className={`desktop-nav__link${index === 0 ? " is-active" : ""}`}
              role="link"
              tabIndex={0}
              aria-disabled="true"
              onClick={preventAction}
              key={link.label}
            >
              {link.label}
              {link.dropdown && <ChevronDown size={12} strokeWidth={1.8} aria-hidden="true" />}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="login-link"
            role="link"
            tabIndex={0}
            aria-disabled="true"
            onClick={preventAction}
          >
            Login <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a
            className="button button--small header-trial"
            role="button"
            tabIndex={0}
            aria-disabled="true"
            onClick={preventAction}
          >
            Book a free trial <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label="Open navigation"
            aria-expanded={false}
            aria-disabled="true"
            onClick={preventAction}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}