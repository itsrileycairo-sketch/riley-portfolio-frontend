"use client";

import React, { useRef, useState } from 'react';
import { motion, Variants, useMotionValue, useMotionTemplate } from 'framer-motion';

// ==========================================
// 1. DATA KONTEN KELAS DUNIA (RICH CONTENT)
// ==========================================
interface Skill {
  name: string;
  isCore: boolean; // True jika ini keahlian tempur utama Anda
}

interface SkillCategory {
  title: string;
  tagline: string;
  description: string;
  icon: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Full Stack & Enterprise Backend",
    tagline: "Skalabilitas Tinggi & Logika Kompleks",
    description: "Merancang ekosistem server, optimasi kueri basis data relasional, dan mengamankan RESTful/GraphQL API.",
    icon: "⚡",
    skills: [
      { name: "Laravel", isCore: true },
      { name: "PHP (Native/MVC)", isCore: false },
      { name: "FastAPI", isCore: true },
      { name: "Python", isCore: false },
      { name: "MySQL / PostgreSQL", isCore: true }
    ]
  },
  {
    title: "Modern Frontend & Fluid UI",
    tagline: "Desain Piksel Sempurna & Interaktif",
    description: "Membangun aplikasi web statis dan dinamis dengan performa maksimal, ramah SEO, serta animasi berbasis fisika.",
    icon: "✨",
    skills: [
      { name: "Next.js 14/15", isCore: true },
      { name: "React", isCore: true },
      { name: "TypeScript", isCore: true },
      { name: "Tailwind CSS", isCore: false },
      { name: "Framer Motion", isCore: false }
    ]
  },
  {
    title: "Hardware & Real-time IoT",
    tagline: "Integrasi Fisik & Automasi Cerdas",
    description: "Menghubungkan mikrokontroler dengan komputasi awan menggunakan protokol real-time berlatensi rendah.",
    icon: "🔌",
    skills: [
      { name: "ESP32 / ESP8266", isCore: true },
      { name: "Arduino Core", isCore: false },
      { name: "C / C++", isCore: true },
      { name: "Sensors & Actuators", isCore: false },
      { name: "MQTT / WebSockets", isCore: true }
    ]
  }
];

// ==========================================
// 2. ORKESTRASI ANIMASI FRAMER MOTION
// ==========================================
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 } 
  }
};

const badgeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 12 } 
  }
};

// ==========================================
// 3. KOMPONEN KARTU PREMIUM (SPOTLIGHT EFFECT)
// ==========================================
function SkillCard({ category }: { category: SkillCategory }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Menghitung posisi kursor untuk efek sorot lampu (spotlight)
  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-[#0d0d0d] p-8 transition-colors duration-300 hover:border-emerald-500/30"
    >
      {/* Efek Spotlight Mengikuti Gerakan Kursor */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              450px circle at ${mouseX}px ${mouseY}px,
              rgba(16, 185, 129, 0.12),
              transparent 80%
            )
          `
        }}
      />

      <div>
        {/* Header Kartu */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl border border-white/10 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-colors duration-300">
            {category.icon}
          </div>
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 group-hover:text-emerald-400 transition-colors duration-300">
            Expertise
          </span>
        </div>

        {/* Informasi Utama */}
        <h3 className="text-xl font-bold tracking-tight text-white mb-1">
          {category.title}
        </h3>
        <p className="text-xs font-medium text-emerald-400 mb-4 tracking-wide">
          {category.tagline}
        </p>
        <p className="text-sm leading-relaxed text-gray-400 mb-8">
          {category.description}
        </p>
      </div>

      {/* Daftar Badges / Skills */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Technologies Stack</span>
        </div>
        
        <div className="flex flex-wrap gap-2.5">
          {category.skills.map((skill, i) => (
            <motion.div
              key={i}
              variants={badgeVariants}
              whileHover={{ scale: 1.05, y: -2 }}
              className={`relative overflow-hidden px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-default border transition-all duration-300
                ${skill.isCore 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.05)]' 
                  : 'bg-white/[0.02] border-white/5 text-gray-400 hover:border-gray-500/30 hover:text-white'
                }`}
            >
              {skill.name}
              {/* Efek kilatan cahaya untuk Core Skill */}
              {skill.isCore && (
                <span className="absolute inset-0 block w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ==========================================
// 4. MAIN EXPORT KOMPONEN
// ==========================================
export default function SkillShowcase() {
  return (
    <section id="skills" className="relative z-10 scroll-mt-24 px-6 py-32 max-w-7xl mx-auto overflow-hidden">
      
      {/* Ornamen Grafis Latar Belakang (Ambient Glow) */}
      <div className="absolute left-1/2 top-0 -z-10 h-[350px] w-[600px] -translate-x-1/2 bg-emerald-500/5 blur-[140px] rounded-full" />

      {/* Bagian Judul (Section Header) */}
      <div className="text-center mb-24 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-xs font-semibold tracking-wider text-emerald-400 uppercase mb-4"
        >
          ⚔️ Capabilities
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-5"
        >
          Tech <span className="relative bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 bg-clip-text text-transparent">Arsenal & Stack</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-base md:text-lg text-gray-400 leading-relaxed"
        >
          Kombinasi teknologi mutakhir untuk membangun arsitektur digital yang tangguh, super cepat, dan terintegrasi dari sirkuit fisik hingga antarmuka pengguna.
        </motion.p>
      </div>

      {/* Grid Sistem Kartu */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {skillCategories.map((category, idx) => (
          <SkillCard key={idx} category={category} />
        ))}
      </motion.div>
    </section>
  );
}
