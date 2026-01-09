import { motion } from "framer-motion";
import { useState } from "react";

const timelineData = [
  {
    year: "2020 – 2021",
    title: "Sri Shanmuka Matric.Hr.Sec.School",
    desc: "SSLC | Percentage: 100%",
    img: "https://scontent.fmaa2-3.fna.fbcdn.net/v/t39.30808-6/305992456_480884474045613_6166625136211255165_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=8d6eO6rif4EQ7kNvwFQmRWN&_nc_oc=AdnIX56Lqj7TmVEUmQR22yuOhS9YfemSfhdffjXZCpL0abHHM1x1ueaUTuh7Z4g7MVOTtvbSOkSykrPFIONjAxmU&_nc_zt=23&_nc_ht=scontent.fmaa2-3.fna&_nc_gid=gjYHxzUVfZsKScMtOOQHUQ&oh=00_Afry9iGp8HLDVkLdolY3rZIwcWJ5v1YEPoDqnKHa2iEuXQ&oe=69659CA6",
  },
  {
    year: "2021 – 2022",
    title: "Sri Shanmuka Matric.Hr.Sec.School",
    desc: "HSC | Percentage: 86.83% (Bio-Maths)",
    img: "https://scontent.fmaa2-3.fna.fbcdn.net/v/t39.30808-6/305992456_480884474045613_6166625136211255165_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=8d6eO6rif4EQ7kNvwFQmRWN&_nc_oc=AdnIX56Lqj7TmVEUmQR22yuOhS9YfemSfhdffjXZCpL0abHHM1x1ueaUTuh7Z4g7MVOTtvbSOkSykrPFIONjAxmU&_nc_zt=23&_nc_ht=scontent.fmaa2-3.fna&_nc_gid=gjYHxzUVfZsKScMtOOQHUQ&oh=00_Afry9iGp8HLDVkLdolY3rZIwcWJ5v1YEPoDqnKHa2iEuXQ&oe=69659CA6",
  },
  {
    year: "2022 – 2023",
    title: "Sri Shanmuka Matric.Hr.Sec.School",
    desc: "HSC | Percentage: 80.6% (Bio-Maths)",
    img: "https://scontent.fmaa2-3.fna.fbcdn.net/v/t39.30808-6/305992456_480884474045613_6166625136211255165_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=8d6eO6rif4EQ7kNvwFQmRWN&_nc_oc=AdnIX56Lqj7TmVEUmQR22yuOhS9YfemSfhdffjXZCpL0abHHM1x1ueaUTuh7Z4g7MVOTtvbSOkSykrPFIONjAxmU&_nc_zt=23&_nc_ht=scontent.fmaa2-3.fna&_nc_gid=gjYHxzUVfZsKScMtOOQHUQ&oh=00_Afry9iGp8HLDVkLdolY3rZIwcWJ5v1YEPoDqnKHa2iEuXQ&oe=69659CA6",
  },
  {
    year: "2023 – 2027",
    title: "Sri Krishna College of Technology",
    desc:
      "Pursuing B.E Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning.",
    img: "https://skct.edu.in/skct-quiz/clg.png",
  },
];

const SCHOOL_LINK = "https://m.shanmuka.in/";
const COLLEGE_LINK = "https://skct.edu.in/";

const TimelineSection = () => {
  const [active, setActive] = useState(0);

  const handleImageClick = () => {
    if (active <= 2) {
      window.open(SCHOOL_LINK, "_blank");
    } else {
      window.open(COLLEGE_LINK, "_blank");
    }
  };

  return (
    <section className="relative bg-white text-black py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* LEFT — TIMELINE */}
        <div className="relative">
          <div className="absolute left-3 top-0 bottom-0 w-px bg-black/20" />

          {timelineData.map((item, i) => (
            <motion.div
              key={i}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex gap-8 mb-14 cursor-pointer"
            >
              {/* Dot */}
              <div className="relative z-10 w-7 h-7 rounded-full border border-black flex items-center justify-center">
                <div
                  className={`w-3 h-3 rounded-full transition ${
                    active === i ? "bg-black" : "bg-black/40"
                  }`}
                />
              </div>

              {/* Content */}
              <div>
                <span className="block text-xs tracking-widest uppercase text-black/60 mb-1">
                  {item.year}
                </span>
                <h3 className="text-lg font-medium mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-black/70 max-w-md leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* RIGHT — IMAGE PREVIEW */}
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center md:justify-end"
        >
          <img
            src={timelineData[active].img}
            alt="Timeline preview"
            style={{
              width: "110%",
              maxWidth: "640px",
              height: "550px",
              objectFit: "cover",
              borderRadius: "24px",
              filter: "grayscale(100%)",
              boxShadow: "0 40px 100px rgba(0,0,0,0.3)",
              transition: "filter 0.4s ease, transform 0.4s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = "grayscale(0%)";
              e.currentTarget.style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = "grayscale(100%)";
              e.currentTarget.style.transform = "scale(1)";
            }}
            onClick={handleImageClick}
          />
        </motion.div>

      </div>
    </section>
  );
};

export default TimelineSection;
