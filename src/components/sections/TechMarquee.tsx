"use client";

import React from 'react';
import { motion } from 'framer-motion';

const techStack = [
  "Laravel", "Next.js", "Python", "React", "TypeScript", 
  "Tailwind CSS", "MySQL", "C++", "Figma", "Framer Motion", "FastAPI"
];

export default function TechMarquee() {
  return (
    <section className="py-12 bg-emerald-500 overflow-hidden relative rotate-2 scale-105 my-24 z-10">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      
      {/* Container berjalan */}
      <div className="flex whitespace-nowrap">
        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex items-center gap-8 md:gap-16 px-4"
        >
          {/* Kita render 2 kali array-nya agar loop-nya tidak terputus */}
          {[...techStack, ...techStack, ...techStack].map((tech, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <span className="text-2xl md:text-4xl font-black text-[#0a0a0a] uppercase tracking-tighter">
                {tech}
              </span>
              <span className="text-[#0a0a0a] text-xl">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}