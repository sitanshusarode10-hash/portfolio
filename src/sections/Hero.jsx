// Hero.jsx — Cinematic full-screen 3D parallax hero
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";
import "./Hero.css";

// Particle component
function Particle({ style }) {
  return <div className="hero__particle" style={style} />;
}

// Glitch text component
function GlitchText({ text, className }) {
  return (
    <span className={`glitch-wrapper ${className || ""}`} data-text={text}>
      {text}
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const [particles] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
      animDelay: `${Math.random() * 6}s`,
      animDuration: `${Math.random() * 4 + 4}s`,
      opacity: Math.random() * 0.6 + 0.2,
    }))
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  // Different parallax depths for each layer
  const bgTextX   = useTransform(smoothX, [-0.5, 0.5], ["-40px",  "40px"]);
  const bgTextY   = useTransform(smoothY, [-0.5, 0.5], ["-20px",  "20px"]);
  const avatarX   = useTransform(smoothX, [-0.5, 0.5], ["-25px",  "25px"]);
  const avatarY   = useTransform(smoothY, [-0.5, 0.5], ["-15px",  "15px"]);
  const leftX     = useTransform(smoothX, [-0.5, 0.5], ["15px",  "-15px"]);
  const leftY     = useTransform(smoothY, [-0.5, 0.5], ["8px",   "-8px"]);
  const rightX    = useTransform(smoothX, [-0.5, 0.5], ["-15px",  "15px"]);
  const rightY    = useTransform(smoothY, [-0.5, 0.5], ["8px",   "-8px"]);
  const glowX     = useTransform(smoothX, [-0.5, 0.5], ["-60px",  "60px"]);
  const glowY     = useTransform(smoothY, [-0.5, 0.5], ["-30px",  "30px"]);

  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const [typed, setTyped] = useState("");
  const words = ["Full Stack Dev", "Data Analyst", "AI/ML Builder"];
  const wordRef = useRef({ wordIdx: 0, charIdx: 0, deleting: false });

  useEffect(() => {
    const tick = () => {
      const { wordIdx, charIdx, deleting } = wordRef.current;
      const word = words[wordIdx];
      if (!deleting) {
        setTyped(word.slice(0, charIdx + 1));
        if (charIdx + 1 === word.length) {
          wordRef.current.deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        wordRef.current.charIdx++;
      } else {
        setTyped(word.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          wordRef.current.deleting = false;
          wordRef.current.wordIdx = (wordIdx + 1) % words.length;
          wordRef.current.charIdx = 0;
          setTimeout(tick, 300);
          return;
        }
        wordRef.current.charIdx--;
      }
      setTimeout(tick, deleting ? 60 : 100);
    };
    const t = setTimeout(tick, 700);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="hero"
      className="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Scanline overlay ────────────────────── */}
      <div className="hero__scanlines" aria-hidden="true" />

      {/* ── Noise / grain overlay ─────────────── */}
      <div className="hero__grain" aria-hidden="true" />

      {/* ── Animated cosmic orbs (depth 5) ────── */}
      <div className="hero__orbs" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__orb hero__orb--4" />
      </div>

      {/* ── Floating particles ─────────────────── */}
      <div className="hero__particles" aria-hidden="true">
        {particles.map((p) => (
          <Particle
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.width,
              height: p.height,
              animationDelay: p.animDelay,
              animationDuration: p.animDuration,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* ── LAYER 1: Giant background text (deepest) */}
      <motion.div
        className="hero__bg-text"
        style={{ x: bgTextX, y: bgTextY }}
        aria-hidden="true"
      >
        SITANSHU
      </motion.div>

      {/* ── LAYER 2: Dynamic glow under avatar ─── */}
      <motion.div
        className="hero__avatar-glow"
        style={{ x: glowX, y: glowY }}
        aria-hidden="true"
      />

      {/* ── LAYER 3: The 3D avatar (center) ──────── */}
      <motion.div
        className="hero__avatar-wrap"
        style={{ x: avatarX, y: avatarY }}
      >
        <img
          src={`${import.meta.env.BASE_URL}hero-avatar.png`}
          alt="Sitanshu 3D Avatar"
          className="hero__avatar-img"
          draggable={false}
        />
      </motion.div>

      {/* ── LAYER 4: Left content ─────────────────── */}
      <motion.div
        className="hero__left"
        style={{ x: leftX, y: leftY }}
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero__greeting">Hello! I'm</p>
        <h1 className="hero__name">
          <GlitchText text="SITANSHU" />
          <br />
          <GlitchText text="SARODE" className="hero__name--accent" />
        </h1>

        <div className="hero__typewriter">
          <span className="hero__typed">{typed}</span>
          <span className="hero__cursor">|</span>
        </div>

        {/* Socials vertical */}
        <div className="hero__socials">
          {[
            { icon: <FiGithub />, href: personalInfo.github, label: "GitHub" },
            { icon: <FiLinkedin />, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: <FiMail />, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              whileHover={{ scale: 1.2, y: -3 }}
              transition={{ type: "spring", stiffness: 400 }}
              aria-label={label}
            >
              {icon}
            </motion.a>
          ))}
          <div className="hero__social-line" />
        </div>
      </motion.div>

      {/* ── LAYER 4: Right content ────────────────── */}
      <motion.div
        className="hero__right"
        style={{ x: rightX, y: rightY }}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero__role-label">Full Stack Developer &</p>
        <h2 className="hero__role">
          DATA<br />
          <span>ANALYST</span>
        </h2>

        {/* Stats */}
        <div className="hero__stats">
          {[
            { val: "5+",  label: "Projects" },
            { val: "12+", label: "Technologies" },
            { val: "∞",   label: "Curiosity" },
          ].map(({ val, label }) => (
            <div key={label} className="hero__stat">
              <div className="hero__stat-val">{val}</div>
              <div className="hero__stat-label">{label}</div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="hero__ctas">
          <motion.a
            href="#projects"
            className="hero__cta-primary"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(139,92,246,0.6)" }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
          </motion.a>
          <motion.a
            href={personalInfo.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__cta-ghost"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <FiDownload /> Resume
          </motion.a>
        </div>
      </motion.div>

      {/* ── Bottom scroll indicator ─────────────── */}
      <motion.div
        className="hero__scroll"
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <div className="hero__scroll-dot" />
      </motion.div>
    </section>
  );
}
