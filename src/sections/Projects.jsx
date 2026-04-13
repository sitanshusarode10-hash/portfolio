// Projects.jsx — Projects section with category filtering
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, personalInfo } from "../data/portfolioData";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { FiGithub } from "react-icons/fi";
import "./Projects.css";

// Derive unique categories from data
const ALL_CATEGORIES = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've Built"
        subtitle="A selection of projects spanning web, data, and intelligent systems."
      />

      <div className="projects__container">
        {/* Category Filters */}
        <div className="projects__filters">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`projects__filter-btn ${active === cat ? "active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="projects__grid">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))
            ) : (
              <motion.p
                className="projects__empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                No projects in this category yet. Check back soon!
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* GitHub CTA */}
        <div className="projects__cta">
          <p>See more work and open-source contributions on GitHub</p>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <FiGithub /> View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
