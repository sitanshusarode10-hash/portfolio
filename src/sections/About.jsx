// About.jsx — About section
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import SectionHeading from "../components/SectionHeading";
import "./About.css";

const HIGHLIGHT_ICONS = { code: "💻", chart: "📊", brain: "🧠" };

const infoItems = [
  { icon: "📍", label: "Location", key: "location" },
  { icon: "📧", label: "Email",    key: "email" },
  { icon: "📱", label: "Phone",    key: "phone" },
  { icon: "🎓", label: "Status",   value: "Student / Fresher" },
];

export default function About() {
  return (
    <section id="about" className="about">
      <SectionHeading
        eyebrow="About Me"
        title="Who I Am"
        subtitle="A passionate developer and data enthusiast building impactful solutions."
      />

      <div className="about__grid">
        {/* Visual Card */}
        <motion.div
          className="about__visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="about__card">
            <div className="about__avatar-big">👨‍💻</div>
            <div className="about__card-name">{personalInfo.name}</div>
            <div className="about__card-title">{personalInfo.title}</div>

            <div className="about__badge-list">
              {personalInfo.highlights.map((h) => (
                <div key={h.label} className="about__badge-item">
                  <span className="about__badge-icon">
                    {HIGHLIGHT_ICONS[h.icon] || "✦"}
                  </span>
                  <span className="about__badge-text">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about__deco" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          className="about__content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="about__text">{personalInfo.about}</p>

          <div className="about__info-grid">
            {infoItems.map((item) => (
              <div key={item.label} className="about__info-item">
                <span className="about__info-icon">{item.icon}</span>
                <div>
                  <div className="about__info-label">{item.label}</div>
                  <div className="about__info-value">
                    {item.value ?? personalInfo[item.key]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
