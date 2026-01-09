import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Taskbar.css";

// --- Custom Icons ---
const Icon = ({ name, className = "" }) => {
  const paths: Record<string, JSX.Element> = {
    Home: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10" />,
    ChevronDown: <polyline points="6 9 12 15 18 9" />,
    ArrowUpRight: (
      <>
        <line x1="7" y1="17" x2="17" y2="7" />
        <polyline points="7 7 17 7 17 17" />
      </>
    ),
    Support: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01" />
  };

  return (
    <svg
      className={`icon-svg ${className}`}
      viewBox="0 0 24 24"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {paths[name]}
    </svg>
  );
};

function Footer() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showProjects, setShowProjects] = useState(false);

  /* Scroll color logic */
  useEffect(() => {
    const handleScroll = () => {
      setIsDarkMode(window.scrollY < 500);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className={`footer-man-bar ${isDarkMode ? "dark-theme" : "light-theme"}`}
      initial={{ y: 100, opacity: 0.5 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Home */}
      <NavLink to="/" className="footer-nav-btn footer-home-btn" end>
        <Icon name="Home" className="home-icon" />
      </NavLink>

      {/* PROJECTS WITH DROP-UP */}
      <div
        className="footer-projects-wrapper"
        onMouseEnter={() => setShowProjects(true)}
        onMouseLeave={() => setShowProjects(false)}
      >
        <button
          className="footer-nav-btn"
          onClick={() => setShowProjects(prev => !prev)}
        >
          <span>Projects</span>
          <Icon name="ChevronDown" className="icon-sm" />
        </button>

        {/* DROP-UP MENU */}
        <AnimatePresence>
          {showProjects && (
            <motion.div
              className="footer-dropup"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              <NavLink to="/project" className="dropup-item">
                Community Skill Sharing Network
              </NavLink>
              <NavLink to="/project/portfolio" className="dropup-item">
                Personal Portfolio
              </NavLink>
              <NavLink to="/project/business" className="dropup-item">
                Business Website
              </NavLink>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Business */}
      
      {/* Company */}
      <NavLink to="/resume" className="footer-nav-btn">
        <span>Resume</span>
        <Icon name="ChevronDown" className="icon-sm" />
      </NavLink>

      {/* About */}
      <NavLink to="/about" className="footer-support-btn">
        <Icon name="Support" className="icon-support" />
        <span>About</span>
      </NavLink>
    </motion.div>
  );
}

export default Footer;
