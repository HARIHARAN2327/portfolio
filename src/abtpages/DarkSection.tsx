import React, { useEffect, useState } from "react";

export default function CertificateShowcasePerfectMirrored() {
  const DATA = [
    {
      img: "https://i.ibb.co/XxfWs7yK/image.png",
      text: ["AWS", "CODE", "PIPELINE"],
      link: "https://www.coursera.org/account/accomplishments/verify/BVY86X8TPFFU",
    },
    {
      img: "https://i.ibb.co/Rk28jWwv/image.png",
      text: ["JAVA", "SCRIPT", "COURSE"],
      link: "https://www.coursera.org/account/accomplishments/verify/BVY86X8TPFFU",
    },
    {
      img: "https://i.ibb.co/JjmVpTYJ/image.png",
      text: ["BASIC", "HTML", "COURSE"],
      link: "https://www.coursera.org/account/accomplishments/verify/VZQ38XQR2NYR",
    },
    {
      img: "https://i.ibb.co/j96gJFGb/image.png",
      text: ["LINUX", "I/O FOR", "DevOPs"],
      link: "https://www.coursera.org/account/accomplishments/verify/78PVU83TZH7G",
    },
    {
      img: "https://i.ibb.co/pjrCfnbw/image.png",
      text: ["LINUX", "PACKAGE", "INSTALLATION"],
      link: "https://www.coursera.org/account/accomplishments/verify/2E7MA93A5SNF",
    },
    {
      img: "https://i.ibb.co/TM554qPC/image.png",
      text: ["AZURE", "SERVERLESS", "FUNCTIONS"],
      link: "https://www.coursera.org/account/accomplishments/verify/3AYTMSNR7V9T",
    },
    {
      img: "https://i.ibb.co/Lf090qf/image.png",
      text: ["LINUX", "ADVANCED", "COMMANDS"],
      link: "https://www.coursera.org/account/accomplishments/verify/Y48SJ5UYRUE3",
    },
    {
      img: "https://i.ibb.co/hR3xmTQn/image.png",
      text: ["LINUX", "FILESYSTEM", "DIRECTORIES"],
      link: "https://www.coursera.org/account/accomplishments/verify/J3UYU9QQQDCE",
    },
    {
      img: "https://i.ibb.co/9HqGhdZV/image.png",
      text: ["LINUX", "SHELL", "SCRIPTING"],
      link: "https://www.coursera.org/account/accomplishments/verify/HQXSB34RA3GE",
    },
    {
      img: "https://i.ibb.co/9HqGhdZV/image.png",
      text: ["CHATGPT", "MARKET", "RESEARCH"],
      link: "https://www.coursera.org/account/accomplishments/verify/4APSVCNNRA2B",
    },
    
  ];

  const [index, setIndex] = useState(0);
  const current = DATA[index];

  /* AUTO SWAP */
  useEffect(() => {
    const t = setInterval(() => {
      setIndex((p) => (p + 1) % DATA.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const next = () => setIndex((p) => (p + 1) % DATA.length);
  const prev = () =>
    setIndex((p) => (p - 1 + DATA.length) % DATA.length);

  return (
    
    <section
      style={{
        minHeight: "90vh",
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "2400px",
        padding: "120px",
      }}
    >
      {/* 🔥 ANIMATIONS */}
      <div
        style={{
          position: "absolute",
          top: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "40px",
          fontWeight: 500,
          letterSpacing: "4px",
          color: "#fff",
          textTransform: "uppercase",
          fontFamily: 'Impact, "Arial Black", sans-serif',
          opacity: 0.95,
        }}
      >
        Certifications
      </div>
     
      <style>{`
        @keyframes imageFade {
          from {
            opacity: 0;
            transform: scale(0.96);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes textReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div
        style={{
          maxWidth: "1400px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1.1fr",
          alignItems: "center",
          gap: "120px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* LEFT — CARD */}
         
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              width: "1000px",
              height: "670px",
              transform: "rotateY(400deg) rotateX(15deg) translateZ(-80px)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "#1a1a1a",
                borderRadius: "26px",
                padding: "16px",
                boxShadow: "0 140px 260px rgba(0,0,0,0.85)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  key={index}
                  src={current.img}
                  alt="Certificate"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    animation: "imageFade 0.9s ease",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — TEXT */}
        <div
          style={{
            transform: "translateX(-180px)",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              transform: "rotate(-33deg) skewX(12deg)",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            {current.text.map((t, i) => (
              <div
                key={t}
                style={{
                  fontFamily: 'Impact, "Arial Black", sans-serif',
                  fontSize: "100px",
                  lineHeight: "0.82",
                  textTransform: "uppercase",
                  color: "transparent",
                  background:
                    "linear-gradient(to bottom, #ffffff 10%, #999999 60%, #444444 100%)",
                  WebkitBackgroundClip: "text",
                  whiteSpace: "nowrap",

                  animation: "textReveal 0.7s ease forwards",
                  animationDelay: `${i * 0.15}s`,
                  opacity: 0,
                }}
              >
                {t}
              </div>
            ))}

            <a
              href={current.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: "36px",
                fontSize: "14px",
                color: "#fff",
                textDecoration: "none",
                borderBottom: "1px solid #666",
              }}
            >
              View Coursera Certificate →
            </a>

            <img
              src="data:image/png;base64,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"
              alt="Coursera"
              style={{
                marginTop: "22px",
                marginLeft: "-20px",
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                backgroundColor: "#fff",
                objectFit: "contain",
                opacity: 0.9,
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />

            {/* CONTROLS */}
            <div style={{ marginTop: "22px", display: "flex", gap: "16px" }}>
              <button onClick={prev} style={btn}>◀</button>
              <button onClick={next} style={btn}>▶</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const btn: React.CSSProperties = {
  background: "transparent",
  border: "1px solid #666",
  color: "#fff",
  padding: "8px 14px",
  cursor: "pointer",
};
