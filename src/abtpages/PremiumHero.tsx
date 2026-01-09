import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://i.ibb.co/mr98VYbM/IMG-6494.jpg",
  "https://i.ibb.co/JwjSJQwn/IMG-6491.jpg",
  "https://i.ibb.co/6JfTZLjz/IMG-0216.jpg",
  "https://i.ibb.co/6J7vZHGq/IMG-6482.jpg",
];

export default function AboutHeroSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // EXISTING SCROLL ANIMATION (UNCHANGED)
    gsap.fromTo(
      imageRef.current,
      {
        scale: 0.9,
        y: 80,
        opacity: 0,
      },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 30%",
          scrub: true,
        },
      }
    );

    // 🔥 ADDITION: IMAGE SPHERE ROTATION
    // ===== STABLE IMAGE ROTATION (NO COLLAPSE) =====
const total = itemsRef.current.length;

// set initial positions
itemsRef.current.forEach((el, i) => {
  gsap.set(el, {
    x: i === 0 ? 0 : 140,
    scale: i === 0 ? 1 : 0.85,
    opacity: i === 0 ? 1 : 0.4,
    zIndex: i === 0 ? 10 : 1,
  });
});

const tl = gsap.timeline({
  repeat: -1,
  defaults: { ease: "power3.inOut", duration: 1.2 },
});

for (let i = 0; i < total; i++) {
  tl.to(itemsRef.current, {
    x: (index) => {
      if (index === i) return -140;       // current moves left
      if (index === (i + 1) % total) return 0; // next comes center
      return 140;                          // others stay right
    },
    scale: (index) => (index === (i + 1) % total ? 1 : 0.85),
    opacity: (index) => (index === (i + 1) % total ? 1 : 0.4),
    zIndex: (index) => (index === (i + 1) % total ? 10 : 1),
  }, "+=1.5");
}


  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* GOOGLE FONT */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');
      `}</style>

      {/* IMAGE CONTAINER (UNCHANGED REF) */}
      <div
        ref={imageRef}
        className="relative w-[260px] h-[360px] md:w-[380px] md:h-[520px]"
      >
        {images.map((src, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) itemsRef.current[i] = el;
            }}
            className="absolute inset-0"
            style={{
              opacity: i === 0 ? 1 : 0.4,
              scale: i === 0 ? 1 : 0.85,
              zIndex: i === 0 ? 10 : 1,
            }}
          >
            <img
              src={src}
              alt={`Hariharan ${i}`}
              className="w-full h-full object-cover shadow-2xl"
            />
          </div>
        ))}
      </div>

      {/* RUNNING NAME (UNTOUCHED) */}
      <div className="relative w-full overflow-hidden mt-10">
        <div className="marquee">
          <div className="marquee__inner">
            <span>HARIHARAN K</span>
            <span>HARIHARAN K</span>
            <span>HARIHARAN K</span>
            <span>HARIHARAN K</span>

            {/* DUPLICATE SET */}
            <span>HARIHARAN K</span>
            <span>HARIHARAN K</span>
            <span>HARIHARAN K</span>
            <span>HARIHARAN K</span>
          </div>
        </div>
      </div>
    </section>
  );
}
