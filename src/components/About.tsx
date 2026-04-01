"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: "15+", label: "Years Experience" },
    { value: "200+", label: "Projects Completed" },
    { value: "50+", label: "Happy Clients" },
    { value: "6", label: "Specializations" },
  ];

  return (
    <section id="about" className="py-32 px-6 relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#f59e0b] uppercase tracking-[0.3em] text-sm mb-4">
            About
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The <span className="text-[#f59e0b]">Filmmaker</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#f59e0b] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="aspect-[3/4] bg-[#111] rounded-sm overflow-hidden border border-[#222] flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[#f59e0b] to-[#92400e] flex items-center justify-center mb-6">
                    <span className="text-5xl font-bold text-black">CJ</span>
                  </div>
                  <p className="text-[#f59e0b] uppercase tracking-widest text-sm">
                    Cameron Johnson
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    Founder, Solo Films
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#f59e0b]/20 rounded-sm -z-10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              With over 15 years behind the lens, Cameron Johnson has built a
              reputation for cinematic storytelling that moves audiences. A
              Cincinnati native, Cameron founded{" "}
              <span className="text-[#f59e0b] font-semibold">Solo Films</span>{" "}
              to bring intention and artistry to every frame.
            </p>
            <p className="text-gray-400 leading-relaxed">
              From commercial campaigns to intimate wedding films, from
              pulse-pounding music videos to contemplative documentaries,
              Cameron&apos;s work is defined by a relentless pursuit of visual
              excellence and emotional authenticity. Every project is an
              opportunity to craft something unforgettable.
            </p>
            <p className="text-gray-400 leading-relaxed">
              His philosophy is simple: storytelling should be intentional,
              visually stunning, and deeply human. Whether working with brands,
              artists, or couples, Cameron brings the same level of dedication
              and creative vision to every collaboration.
            </p>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[#f59e0b] uppercase tracking-wider text-sm hover:gap-4 transition-all duration-300"
              >
                Let&apos;s Work Together
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-[#222]"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-bold text-[#f59e0b]">
                {stat.value}
              </p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
