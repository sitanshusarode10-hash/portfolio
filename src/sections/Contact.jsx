// Contact.jsx — Contact section
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";
import SectionHeading from "../components/SectionHeading";
import "./Contact.css";

// All contact info is read from portfolioData.js
const contactItems = [
  { label: "Email",    icon: "📧", href: (p) => `mailto:${p.email}`,    value: (p) => p.email },
  { label: "Phone",    icon: "📱", href: (p) => `tel:${p.phone}`,       value: (p) => p.phone },
  { label: "Location", icon: "📍", href: null,                          value: (p) => p.location },
  { label: "LinkedIn", icon: "💼", href: (p) => p.linkedin,             value: (p) => "linkedin.com/in/sitanshu-sarode" },
  { label: "GitHub",   icon: "🐙", href: (p) => p.github,              value: (p) => "github.com/sitanshu-sarode" },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Get In Touch"
        subtitle="Have an opportunity, project, or question? I'd love to hear from you."
      />

      <div className="contact__container">
        {/* Left: Contact links */}
        <motion.div
          className="contact__intro"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="contact__intro-text">
            I'm currently open to internship and entry-level opportunities. Whether 
            you'd like to collaborate on a project or just say hello, feel free to 
            reach out through any of the channels below.
          </p>

          <div className="contact__links">
            {contactItems.map((item) => {
              const href   = item.href ? item.href(personalInfo) : null;
              const value  = item.value(personalInfo);
              const Tag    = href ? "a" : "div";
              const props  = href
                ? { href, target: "_blank", rel: "noopener noreferrer" }
                : {};

              return (
                <Tag key={item.label} className="contact__link-item" {...props}>
                  <span className="contact__link-icon">{item.icon}</span>
                  <div>
                    <div className="contact__link-label">{item.label}</div>
                    <div className="contact__link-value">{value}</div>
                  </div>
                </Tag>
              );
            })}
          </div>
        </motion.div>

        {/* Right: CTA card */}
        <motion.div
          className="contact__cta-card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="contact__cta-emoji">🚀</span>
          <h3 className="contact__cta-title">Let's Build Something</h3>
          <p className="contact__cta-text">
            Open to internships, freelance projects, and collaborative opportunities 
            in full stack development, data analysis, and AI/ML.
          </p>

          <a href={`mailto:${personalInfo.email}`} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            <FiMail /> Send an Email
          </a>

          <div className="contact__social-row">
            <a href={personalInfo.github}   target="_blank" rel="noopener noreferrer" className="contact__social-btn">
              <FiGithub /> GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact__social-btn">
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
