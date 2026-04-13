// Footer.jsx — site footer
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo, navLinks } from "../data/portfolioData";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Logo */}
        <div className="footer__logo">
          {personalInfo.name.split(" ")[0]}
          <span style={{ color: "var(--accent-secondary)" }}>.</span>
        </div>

        {/* Nav links */}
        <nav className="footer__nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social icons */}
        <div className="footer__socials">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="footer__social-link"
            aria-label="Email"
          >
            <FiMail />
          </a>
        </div>

        {/* Copyright */}
        <p className="footer__copy">
          © {year} {personalInfo.name}. Built with <span>♥</span> using React + Vite.
        </p>
      </div>
    </footer>
  );
}
