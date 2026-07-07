"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
};

const metrics = [
  { value: "5+", label: "Repositories & Projects", icon: "📦" },
  { value: "99%", label: "System Uptime", icon: "⚡" },
  { value: "3+", label: "IoT Prototypes", icon: "🤖" },
  { value: "∞", label: "Lines of Code", icon: "💻" }
];

export default function MetricsSection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto relative z-10 w-full">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#111] via-[#1a1a1a] to-[#111] border border-white/5 rounded-3xl p-10 md:p-16 grid grid-cols-2 md:grid-cols-4 gap-12 text-center"
      >
        {metrics.map((metric, idx) => (
          <motion.div key={idx} variants={itemVariants} className="flex flex-col items-center">
            <div className="text-4xl mb-4 opacity-80">{metric.icon}</div>
            <h3 className="text-4xl md:text-5xl font-black text-emerald-400 mb-2">{metric.value}</h3>
            <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">{metric.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}