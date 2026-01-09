import { motion } from "framer-motion";
import {
  Download,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Phone,
} from "lucide-react";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-black text-white px-8 py-16">
      
      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Hariharan K
          </h1>

          <p className="mt-4 text-xl text-gray-400">
            Full Stack Developer • Java • Python • Machine Learning
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex gap-4">
            
            {/* ✅ PDF DOWNLOAD (CORRECT) */}
            <a
              href="/resume.pdf"
              download="Hariharan_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="mailto:kmharimng@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-gray-600 hover:bg-white hover:text-black transition"
            >
              <Mail size={18} />
              Contact
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE (REPLACED SQUARE BOX) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://i.ibb.co/6JfTZLjz/IMG-0216.jpg"
              alt="Profile Visual"
              className="w-[420px] h-[520px] object-cover"
            />

            {/* subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* INFO SECTION */}
      <section className="max-w-6xl mx-auto mt-24 grid md:grid-cols-3 gap-12">

        <div>
          <h3 className="text-xl font-semibold mb-3">What I Do</h3>
          <p className="text-gray-400">
            Designing interactive UIs, crafting smooth animations, and building
            scalable full-stack applications.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">Currently Focused On</h3>
          <p className="text-gray-400">
            Advanced frontend systems, performance optimization, and Machine
            Learning engineering.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">Connect With Me</h3>
          <div className="flex gap-6 text-gray-400">
            <a
              href="https://instagram.com/harihrxn_"
              target="_blank"
              className="hover:text-white hover:scale-110 transition"
            >
              <Instagram size={26} />
            </a>

            <a
              href="https://github.com/HARIHARAN2327"
              target="_blank"
              className="hover:text-white hover:scale-110 transition"
            >
              <Github size={26} />
            </a>

            <a
              href="https://linkedin.com/in/hariharan-k-8986632b6/"
              target="_blank"
              className="hover:text-white hover:scale-110 transition"
            >
              <Linkedin size={26} />
            </a>

            <a
              href="mailto:kmharimng@gmail.com"
              className="hover:text-white hover:scale-110 transition"
            >
              <Mail size={26} />
            </a>

            <a
              href="https://wa.me/918248711836"
              target="_blank"
              className="hover:text-white hover:scale-110 transition"
            >
              <Phone size={26} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
