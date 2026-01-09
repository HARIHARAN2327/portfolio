import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ================= DATA ================= */

const SENTENCES = [
  ["AI", "ENGINEER", "BUILDING", "SMART", "SYSTEMS"],
  ["ML", "ENGINEER", "TRAINING", "DATA", "MODELS"],
  ["FULL", "STACK", "DEVELOPER", "CREATING", "WEBSITES"],
];

const MOCKUPS = [
  "https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?q=80&w=1632&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526925539332-aa3b66e35444?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop",
  "https://plus.unsplash.com/premium_photo-1678566111481-8e275550b700?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

/* ================= COMPONENT ================= */

export default function FirstClimbExact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement[]>([]);
  const mockupRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  /* ================= SENTENCE IN ================= */
  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      wordsRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        stagger: 0.18,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );

    gsap.from(wordsRef.current[0], {
      y: 60,
      z: -200,
      rotateX: -35,
      duration: 1.4,
      ease: "power4.out",
    });

    gsap.from(wordsRef.current[1], {
      x: -80,
      z: -120,
      rotateY: 35,
      duration: 1.2,
      ease: "power4.out",
    });

    gsap.from(wordsRef.current[2], {
      y: 80,
      z: -150,
      rotateX: 30,
      duration: 1.3,
      ease: "power4.out",
    });

    gsap.from(wordsRef.current[3], {
      x: 80,
      z: -120,
      rotateY: -35,
      duration: 1.2,
      ease: "power4.out",
    });

    gsap.from(wordsRef.current[4], {
      z: -300,
      scale: 0.9,
      rotateX: -20,
      duration: 1.5,
      ease: "power4.out",
    });
  }, [activeIndex]);

  /* ================= MOCKUP IN ================= */
  useEffect(() => {
    if (!mockupRef.current) return;

    gsap.fromTo(
      mockupRef.current,
      {
        opacity: 0,
        z: -200,
        rotateY: 35,
        rotateX: 10,
        scale: 0.92,
      },
      {
        opacity: 1,
        z: 0,
        rotateY: 28,
        rotateX: 6,
        scale: 1,
        duration: 1.4,
        ease: "power4.out",
      }
    );
  }, [activeIndex]);

  /* ================= OUT + SWITCH ================= */
  useEffect(() => {
    const t = setTimeout(() => {
      gsap.to(wordsRef.current, {
        opacity: 0,
        y: -40,
        z: -150,
        duration: 0.6,
        ease: "power3.in",
        stagger: 0.12,
      });

      gsap.to(mockupRef.current, {
        opacity: 0,
        z: -300,
        rotateY: 45,
        scale: 0.9,
        duration: 0.8,
        ease: "power3.in",
        onComplete: () => {
          wordsRef.current = [];
          setActiveIndex((p) => (p + 1) % SENTENCES.length);
        },
      });
    }, 2200);

    return () => clearTimeout(t);
  }, [activeIndex]);

  /* ================= STYLES ================= */

  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      backgroundColor: "#000",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      perspective: "1800px",
      overflow: "hidden",
      padding: "40px",
    },

    layout: {
      display: "flex",
      alignItems: "center",
      gap: "160px",
      maxWidth: "1400px",
      width: "100%",
    },

    phoneStage: {
      width: "360px",
      height: "720px",
      perspective: "1800px",
    },

    phone3D: {
      width: "100%",
      height: "100%",
      transformStyle: "preserve-3d",
      transform: "rotateY(28deg) rotateX(6deg) rotateZ(-6deg)",
      filter: "drop-shadow(0 80px 160px rgba(0,0,0,0.95))",
    },

    phoneOuter: {
      width: "100%",
      height: "100%",
      borderRadius: "46px",
      padding: "14px",
      background:
        "linear-gradient(135deg, #3a3a3a 0%, #1c1c1c 35%, #5a5a5a 60%, #111 100%)",
      position: "relative",
    },

    phoneScreen: {
      width: "100%",
      height: "100%",
      backgroundColor: "#000",
      borderRadius: "34px",
      overflow: "hidden",
      position: "relative",
    },

    island: {
      position: "absolute",
      top: "14px",
      left: "50%",
      transform: "translateX(-50%)",
      width: "120px",
      height: "26px",
      backgroundColor: "#000",
      borderRadius: "18px",
      zIndex: 5,
    },

    screenImg: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    textWrap: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },

    skewWrapper: {
      transform: "rotate(-33deg) skewX(12deg)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      transformStyle: "preserve-3d",
    },

    bigWord: {
      fontFamily: 'Impact, "Arial Black", sans-serif',
      fontSize: "100px",
      lineHeight: "0.82",
      textTransform: "uppercase",
      background:
        "linear-gradient(to bottom, #ffffff 10%, #999999 60%, #444444 100%)",
      WebkitBackgroundClip: "text",
      color: "transparent",
      whiteSpace: "nowrap",
    },
  };

  return (
    <section ref={sectionRef} style={styles.container}>
      <div style={styles.layout}>
        {/* LEFT : MOCKUP */}
        <div style={styles.phoneStage}>
          <div ref={mockupRef} style={styles.phone3D} key={activeIndex}>
            <div style={styles.phoneOuter}>
              <div style={styles.phoneScreen}>
                <div style={styles.island} />
                <img
                  src={MOCKUPS[activeIndex]}
                  style={styles.screenImg}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT : SENTENCE */}
        <div style={styles.textWrap}>
          <div style={styles.skewWrapper} key={activeIndex}>
            {SENTENCES[activeIndex].map((word, i) => (
              <div
                key={i}
                ref={(el) => el && (wordsRef.current[i] = el)}
                style={styles.bigWord}
              >
                {word}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
