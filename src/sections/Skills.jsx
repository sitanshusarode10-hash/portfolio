// Skills.jsx — Skills section
import { motion } from "framer-motion";
import { skills } from "../data/portfolioData";
import SectionHeading from "../components/SectionHeading";
import "./Skills.css";

const CATEGORY_ICONS = {
  Frontend:    "🖥️",
  Backend:     "⚙️",
  Database:    "🗄️",
  Programming: "🐍",
  "Data & AI": "🤖",
  "Dev Tools": "🛠️",
};

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <SectionHeading
        eyebrow="Skills"
        title="What I Work With"
        subtitle="A curated set of technologies across the full stack, data, and AI spectrum."
      />

      <div className="skills__container">
        <div className="skills__groups">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              className="skills__group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="skills__group-header">
                <span className="skills__group-icon">
                  {CATEGORY_ICONS[group.category] || "📦"}
                </span>
                <span className="skills__group-title">{group.category}</span>
              </div>

              <div className="skills__items">
                {group.items.map((skill) => (
                  <span key={skill} className="skills__item">
                    <span className="skills__item-dot" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
