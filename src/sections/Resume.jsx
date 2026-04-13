// Resume.jsx — Resume CTA section
import { motion } from "framer-motion";
import { FiDownload, FiEye } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";
import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <motion.div
        className="resume__inner"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      >
        <span className="resume__icon">📄</span>

        <h2 className="resume__title gradient-text">
          Let's Work Together
        </h2>

        <p className="resume__subtitle">
          I'm actively looking for internship and entry-level opportunities in full stack development, 
          data analysis, and AI/ML. Download my resume to learn more about my background and projects.
        </p>

        <div className="resume__buttons">
          <a
            href={personalInfo.resumeLink}
            download
            className="btn-primary"
          >
            <FiDownload /> Download Resume
          </a>
          <a
            href={personalInfo.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <FiEye /> View Online
          </a>
        </div>

        <p className="resume__note">
          {/* Update the resumeLink in src/data/portfolioData.js to point to your PDF */}
          PDF · Last updated April 2026
        </p>
      </motion.div>
    </section>
  );
}
