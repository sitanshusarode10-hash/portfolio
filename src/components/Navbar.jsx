// Navbar.jsx — Responsive sticky navbar with scroll-spy active state
import { useState, useEffect } from "react";
import { navLinks, personalInfo } from "../data/portfolioData";
import useScrollSpy from "../hooks/useScrollSpy";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
  const activeId   = useScrollSpy(sectionIds, 120);

  // Detect scroll to change navbar background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar__inner">

          {/* Logo */}
          <a href="#hero" className="navbar__logo" onClick={handleNavClick}>
            {personalInfo.name.split(" ")[0]}<span style={{ color: "var(--accent-secondary)" }}>.</span>
          </a>

          {/* Desktop Links */}
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeId === link.href.replace("#", "") ? "active" : ""}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="navbar__cta">
            <a
              href={personalInfo.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: "0.55rem 1.2rem", fontSize: "0.85rem" }}
            >
              Resume
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`navbar__mobile ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={activeId === link.href.replace("#", "") ? "active" : ""}
            onClick={handleNavClick}
          >
            {link.label}
          </a>
        ))}
        <a
          href={personalInfo.resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ marginTop: "0.5rem", justifyContent: "center" }}
          onClick={handleNavClick}
        >
          Download Resume
        </a>
      </div>
    </>
  );
}
