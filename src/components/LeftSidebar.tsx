import React, { useState, useCallback, useRef } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/LeftSidebar.css";

const LeftSidebar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const openSidebar = useCallback(() => setOpen(true), []);
  const closeSidebar = useCallback(() => setOpen(false), []);

  /* -------- MOBILE SWIPE HANDLERS -------- */
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const swipeDistance = touchEndX - touchStartX.current;

    // Swipe RIGHT to open (mobile)
    if (swipeDistance > 60) {
      openSidebar();
    }

    // Swipe LEFT to close
    if (swipeDistance < -60) {
      closeSidebar();
    }

    touchStartX.current = null;
  };

  return (
    <>
      {/* DESKTOP HOVER TRIGGER (UNCHANGED) */}
      <div className="left-trigger-zone" onMouseEnter={openSidebar} />
      <button
        className="mobile-sidebar-btn"
        onClick={openSidebar}
        aria-label="Open menu"
      >
        ☰
      </button>

      {/* MOBILE SWIPE ZONE (INVISIBLE) */}
      <div
        className="mobile-swipe-zone"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      />

      <AnimatePresence>
        {open && (
          <>
            {/* BACKDROP (MOBILE TAP TO CLOSE) */}
            <div className="sidebar-backdrop" onClick={closeSidebar} />

            <motion.aside
              className="left-sidebar"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onMouseLeave={closeSidebar}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {/* PROFILE SECTION */}
              <div className="sidebar-profile">
                <a
                  href="https://your-portfolio-link.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="profile-avatar">
                    <img
                      src="https://i.ibb.co/6JfTZLjz/IMG-0216.jpg?q=80&w=1000&auto=format&fit=crop"
                      alt="Profile"
                    />
                  </div>
                </a>

                <h2 className="profile-name">Hariharan K</h2>
                <p className="profile-course">B.E CSE (AI & ML)</p>

                {/* 3D COLLEGE */}
                <div className="college-3d-wrapper">
                  <div className="college-skew">
                    <div className="college-row">
                      <div className="college-big">SRI</div>
                    </div>
                    <div className="college-big">KRISHNA</div>
                    <div className="college-big">COLLEGE</div>
                    <div className="college-last">
                      <div className="college-vertical">OF</div>
                      <div className="college-big">TECHNOLOGY</div>
                    </div>
                  </div>
                </div>

                {/* SOCIAL LINKS */}
                <div className="profile-links">
                  <a href="https://github.com/HARIHARAN2327" target="_blank" />
                  <a
                    href="https://linkedin.com/in/hariharan-k-8986632b6"
                    target="_blank"
                  />
                  <a href="https://www.instagram.com/harihrxn_/" target="_blank" />
                </div>
              </div>

              {/* NAVIGATION */}
              <nav className="left-nav-icons">
                <NavLink to="/" end className="nav-icon-btn">
                  <span className="nav-icon home" />
                </NavLink>

                <NavLink to="/project" className="nav-icon-btn">
                  <span className="nav-icon projects" />
                </NavLink>

                <NavLink to="/about" className="nav-icon-btn">
                  <span className="nav-icon about" />
                </NavLink>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default LeftSidebar;
