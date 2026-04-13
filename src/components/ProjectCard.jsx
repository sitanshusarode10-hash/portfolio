// ProjectCard.jsx — Reusable project card component
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import "./ProjectCard.css";

const CATEGORY_COLORS = {
  Web:          "var(--accent-secondary)",
  "Full Stack":  "var(--accent-primary)",
  "AI/ML":       "#f59e0b",
  Data:          "#10b981",
};

export default function ProjectCard({ project, index }) {
  const { title, description, tech, category, github, demo, image } = project;
  const accentColor = CATEGORY_COLORS[category] || "var(--accent-primary)";

  return (
    <motion.article
      className="project-card glass-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Image / Placeholder Banner */}
      <div className="project-card__banner" style={{ "--accent": accentColor }}>
        {image ? (
          <img src={image} alt={title} className="project-card__image" />
        ) : (
          <div className="project-card__placeholder">
            <span className="project-card__placeholder-icon">⚡</span>
          </div>
        )}
        <span className="project-card__category" style={{ "--accent": accentColor }}>
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__desc">{description}</p>

        {/* Tech stack badges */}
        <div className="project-card__tech">
          {tech.map((t) => (
            <span key={t} className="project-card__badge">{t}</span>
          ))}
        </div>

        {/* Links */}
        <div className="project-card__links">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
            >
              <FiGithub /> GitHub
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link project-card__link--primary"
            >
              <FiExternalLink /> Live Demo
            </a>
          )}
          {!demo && (
            <span className="project-card__wip">Coming Soon</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
