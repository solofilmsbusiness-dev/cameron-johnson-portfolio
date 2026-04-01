"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[#222]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <a href="#home" className="text-xl font-bold tracking-wider">
              <span className="text-[#f59e0b]">SOLO</span>
              <span className="text-white"> FILMS</span>
            </a>
          </motion.div>

          <div className="flex items-center gap-6">
            {[
              { name: "Instagram", href: "https://instagram.com/solofilms" },
              { name: "Vimeo", href: "https://vimeo.com/solofilms" },
              { name: "LinkedIn", href: "https://linkedin.com/in/cameronsolofilms" },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-[#f59e0b] transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} Solo Films. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
