"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #f59e0b22 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #f59e0b11 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, #92400e15 0%, transparent 50%)",
          }}
        />
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, #f59e0b15 0%, transparent 60%)",
              "radial-gradient(circle at 80% 50%, #f59e0b15 0%, transparent 60%)",
              "radial-gradient(circle at 50% 20%, #f59e0b15 0%, transparent 60%)",
              "radial-gradient(circle at 20% 50%, #f59e0b15 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        />
        {/* Flowing lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-10"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,450 Q360,350 720,450 T1440,450"
            stroke="#f59e0b"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
          <motion.path
            d="M0,500 Q360,400 720,500 T1440,500"
            stroke="#f59e0b"
            strokeWidth="0.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.5, ease: "easeInOut", delay: 0.5 }}
          />
        </svg>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-[#f59e0b] uppercase tracking-[0.3em] text-sm mb-6"
          >
            Solo Films Presents
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            <span className="text-white">Cameron</span>
            <br />
            <span className="text-[#f59e0b]">Johnson</span>
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ delay: 1, duration: 0.8 }}
            className="h-[2px] bg-[#f59e0b] mx-auto mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-400 mb-4 uppercase tracking-[0.2em]"
          >
            15+ Years Filmmaker
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="text-gray-500 text-lg italic"
          >
            Cinematic storytelling with intention
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#work"
              className="px-8 py-3 bg-[#f59e0b] text-black font-semibold uppercase tracking-wider text-sm hover:bg-[#d97706] transition-colors duration-300 rounded-sm"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-[#f59e0b] text-[#f59e0b] font-semibold uppercase tracking-wider text-sm hover:bg-[#f59e0b] hover:text-black transition-colors duration-300 rounded-sm"
            >
              Get in Touch
            </a>
            <a
              href="/resume.pdf"
              download
              className="px-8 py-3 border border-[#f59e0b] text-[#f59e0b] font-semibold uppercase tracking-wider text-sm hover:bg-[#f59e0b] hover:text-black transition-colors duration-300 rounded-sm"
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-gray-500 uppercase tracking-widest">
              Scroll
            </span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-[#f59e0b] to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
