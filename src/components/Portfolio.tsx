"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

type Category =
  | "All"
  | "Commercials"
  | "Music Videos"
  | "Weddings"
  | "Short Films"
  | "Travel"
  | "Events"
  | "Animation"
  | "Reels";

interface Video {
  id: string;
  category: Category;
}

const videos: Video[] = [
  // Commercials (11)
  { id: "1174948963", category: "Commercials" },
  { id: "1174567660", category: "Commercials" },
  { id: "1173823483", category: "Commercials" },
  { id: "1173821897", category: "Commercials" },
  { id: "1173820850", category: "Commercials" },
  { id: "1173820088", category: "Commercials" },
  { id: "1173818936", category: "Commercials" },
  { id: "1173812120", category: "Commercials" },
  { id: "917917481", category: "Commercials" },
  { id: "917915138", category: "Commercials" },
  { id: "901326750", category: "Commercials" },
  // Music Videos (8)
  { id: "1174566127", category: "Music Videos" },
  { id: "1174558999", category: "Music Videos" },
  { id: "1174556521", category: "Music Videos" },
  { id: "1174554880", category: "Music Videos" },
  { id: "890350707", category: "Music Videos" },
  { id: "885465397", category: "Music Videos" },
  { id: "703371659", category: "Music Videos" },
  { id: "703370142", category: "Music Videos" },
  // Weddings (5)
  { id: "846605149", category: "Weddings" },
  { id: "1174580906", category: "Weddings" },
  { id: "1174562620", category: "Weddings" },
  { id: "1174559812", category: "Weddings" },
  { id: "846613893", category: "Weddings" },
  // Short Films (4)
  { id: "1101996491", category: "Short Films" },
  { id: "969526599", category: "Short Films" },
  { id: "917995061", category: "Short Films" },
  { id: "897611771", category: "Short Films" },
  // Travel (2)
  { id: "1173812806", category: "Travel" },
  { id: "1163063039", category: "Travel" },
  // Events (2)
  { id: "1115258600", category: "Events" },
  { id: "809379344", category: "Events" },
  // Animation (2)
  { id: "753346216", category: "Animation" },
  { id: "735621672", category: "Animation" },
  // Reels (3)
  { id: "872714694", category: "Reels" },
  { id: "753169354", category: "Reels" },
  { id: "753167850", category: "Reels" },
];

const categories: Category[] = [
  "All",
  "Commercials",
  "Music Videos",
  "Weddings",
  "Short Films",
  "Travel",
  "Events",
  "Animation",
  "Reels",
];

function VimeoEmbed({ id }: { id: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-video bg-[#111] overflow-hidden group">
      {!loaded && (
        <button
          onClick={() => setLoaded(true)}
          className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer"
        >
          <img
            src={`https://vumbnail.com/${id}.jpg`}
            alt="Video thumbnail"
            className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="relative w-16 h-16 bg-[#f59e0b]/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      )}
      {loaded && (
        <iframe
          src={`https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0`}
          className="absolute inset-0 w-full h-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={`Vimeo video ${id}`}
        />
      )}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState<Category>("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const filtered =
    active === "All" ? videos : videos.filter((v) => v.category === active);

  return (
    <section id="work" className="py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#f59e0b] uppercase tracking-[0.3em] text-sm mb-4">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Selected <span className="text-[#f59e0b]">Work</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#f59e0b] mx-auto" />
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 text-sm uppercase tracking-wider rounded-sm transition-all duration-300 ${
                active === cat
                  ? "bg-[#f59e0b] text-black font-semibold"
                  : "bg-[#111] text-gray-400 border border-[#222] hover:border-[#f59e0b]/50 hover:text-[#f59e0b]"
              }`}
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-2 text-xs opacity-60">
                  {videos.filter((v) => v.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Video Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((video) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="rounded-sm overflow-hidden border border-[#222] hover:border-[#f59e0b]/30 transition-colors duration-300"
              >
                <VimeoEmbed id={video.id} />
                <div className="px-4 py-3 bg-[#111]">
                  <span className="text-xs text-[#f59e0b] uppercase tracking-wider">
                    {video.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
