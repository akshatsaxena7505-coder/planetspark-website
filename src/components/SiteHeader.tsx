import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navLinks } from "../data/homepage";

const loginHref = "https://www.planetspark.in/account/sign_in";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 18);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-header__inner container">
        <a className="brand-link" href="#home" onClick={closeMenu} aria-label="PlanetSpark home">
          <img
            src="/media/planetspark-logo.png"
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
              href={link.href}
              key={link.label}
            >
              {link.label}
              {link.dropdown && <ChevronDown size={12} strokeWidth={1.8} aria-hidden="true" />}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="login-link" href={loginHref}>
            Login <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a className="button button--small header-trial" href="#trial">
            Book a free trial <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav container"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            {navLinks.map((link) => (
              <a href={link.href} key={link.label} onClick={closeMenu}>
                {link.label}
                {link.dropdown && <ChevronDown size={14} aria-hidden="true" />}
              </a>
            ))}
            <a className="mobile-nav__login" href={loginHref} onClick={closeMenu}>
              Login <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}