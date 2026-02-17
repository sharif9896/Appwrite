// App.jsx
import React from "react";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-black text-white">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">Sharif Rayan</h1>
          <nav className="space-x-6 text-sm text-gray-300">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#why" className="hover:text-white">Why Appwrite</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Full Stack Engineer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6 text-gray-300 max-w-2xl mx-auto text-lg"
        >
          I build scalable web applications using the MERN stack, focusing on
          performance, clean architecture, and real-world usability.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-10"
        >
          <a
            href="#why"
            className="px-8 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 transition shadow-xl"
          >
            Why Appwrite
          </a>
        </motion.div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-6">About Me</h3>
          <p className="text-gray-300 leading-relaxed">
            I am a passionate full stack developer specializing in the MERN
            stack. I enjoy building real-world products such as attendance
            systems, billing platforms, and real-time web applications. My
            focus is on writing clean, maintainable code and delivering
            production-ready solutions that scale.
          </p>
        </motion.div>
        
      </section>

      <section id="why" className="max-w-6xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-linear-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-6">Why Appwrite</h3>
          <p className="text-gray-200 leading-relaxed">
            I’m excited about Appwrite because it empowers developers to build
            scalable applications faster with an open-source, developer-first
            approach. As a full stack developer who frequently works with
            authentication, databases, and real-time features, I appreciate how
            Appwrite simplifies backend complexity while maintaining
            flexibility and performance. I’m particularly drawn to the mission
            of making backend development more accessible to developers
            worldwide.
          </p>
        </motion.div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Let’s Connect</h3>
          <p className="text-gray-400 mb-8">
            Open to full stack and frontend opportunities.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="mailto:sharifrayan952@gmail.com"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
            >
              Email Me
            </a>
            <a
              href="https://github.com/sharif9896"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sharif-rayan-01265232b/"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Sharif Rayan. Built for Appwrite.
      </footer>
    </div>
  );
}

