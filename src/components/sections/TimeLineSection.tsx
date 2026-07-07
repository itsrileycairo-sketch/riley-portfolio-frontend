"use client";

import React, { useRef } from 'react';
import { motion, Variants, useScroll, useSpring } from 'framer-motion';

// ==========================================
// 1. DATA STRUKTUR & HISTORI PREMIUM
// ==========================================
interface Experience {
  year: string;
  type: "EDUCATION" | "FREELANCE" | "FOUNDATION";
  title: string;
  institution: string;
  description: string;
  highlights: string[];
  techStack?: string[];
}

const dummyExperiences: Experience[] = [
  {
    year: "2024 - Sekarang",
    type: "EDUCATION",
    title: "S1 Teknik Komputer",
    institution: "Universitas Teknologi Digital Indonesia (UTDI)",
    description: "Berfokus pada rekayasa sistem komputer tingkat lanjut, perancangan sirkuit perangkat keras, serta riset integrasi kecerdasan buatan pada edge perangkat komputasi.",
    highlights: ["Riset Arsitektur IoT Berbasis WebSockets", "Optimalisasi Model AI pada Mikrokontroler"],
    techStack: ["C++", "Python", "TensorFlow", "IoT Gateway"]
  },
  {
    year: "2023 - 2024",
    type: "FREELANCE",
    title: "Full Stack Web Developer",
    institution: "Proyek Independen & Komersial",
    description: "Mengembangkan arsitektur aplikasi web monolitik maupun terpisah untuk klien skala korporat. Melakukan pengujian penetrasi keamanan (pentest) berkala pada infrastruktur cloud.",
    highlights: ["Membangun CMS Kustom Kecepatan Tinggi", "Implementasi OAuth2 & Enkripsi Data Multi-layer"],
    techStack: ["Next.js", "Laravel", "PostgreSQL", "Tailwind CSS"]
  },
  {
    year: "Lulusan",
    type: "FOUNDATION",
    title: "Rekayasa Perangkat Lunak (RPL)",
    institution: "Sekolah Menengah Kejuruan (SMK)",
    description: "Membentuk pondasi fundamental rekayasa perangkat lunak. Mendalami konsep pemrograman berorientasi objek (OOP), normalisasi basis data, dan siklus hidup pengembangan sistem (SDLC).",
    highlights: ["Juara Kompetisi Coding Tingkat Regional", "Lulus dengan Predikat Kompetensi Sempurna"],
    techStack: ["PHP Native", "MySQL", "Java", "HTML5 & CSS3"]
  }
];

// ==========================================
// 2. ORKESTRASI ANIMASI KARTU (FIXED HYDRATION)
// ==========================================
const cardVariants: Variants = {
  hidden: (isEven: boolean) => ({
    opacity: 0,
    // Menggunakan persentase string agar aman dirender di server maupun client.
    // Di mobile (layar kecil), x: "5%" memberikan translasi halus yang setara dengan 20-30px.
    x: isEven ? "-10%" : "10%",
    y: 20
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 14,
      bounce: 0.2
    }
  }
};

// ==========================================
// 3. MAIN EXPORT KOMPONEN
// ==========================================
export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="journey" ref={containerRef} className="py-32 px-6 max-w-7xl mx-auto relative overflow-hidden scroll-mt-24">
      
      {/* Ambient Glow Latar Belakang */}
      <div className="absolute right-0 bottom-1/4 -z-10 h-[400px] w-[400px] bg-emerald-500/5 blur-[150px] rounded-full" />
      <div className="absolute left-0 top-1/4 -z-10 h-[400px] w-[400px] bg-cyan-500/5 blur-[150px] rounded-full" />

      {/* Header Seksi */}
      <div className="text-center mb-28 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-xs font-semibold tracking-wider text-emerald-400 uppercase mb-4"
        >
          ⏳ Chronology
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4"
        >
          The Epic <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Journey</span>
        </motion.h2>
        <p className="max-w-xl text-sm md:text-base text-gray-400 leading-relaxed">
          Evolusi karir dan akademis dari pengembang perangkat lunak konvensional menuju arsitek sistem digital yang komprehensif.
        </p>
      </div>

      {/* Container Utama Lini Masa */}
      <div className="relative mt-12">
        
        {/* 1. Garis Dasar / Background Line */}
        <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5 rounded-full" />

        {/* 2. Garis Pelacak Dinamis Aktif */}
        <motion.div 
          style={{ scaleY }}
          className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-500 via-cyan-400 to-emerald-600 rounded-full origin-top shadow-[0_0_15px_rgba(16,185,129,0.5)]"
        />

        {/* Daftar Riwayat */}
        <div className="flex flex-col gap-20">
          {dummyExperiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row items-stretch ${isEven ? 'md:justify-start' : 'md:justify-end'}`}
              >
                
                {/* Titik Jangkar Tengah (Anchor Point) */}
                <div className="absolute left-[13px] md:left-1/2 w-4 h-4 rounded-full bg-[#0a0a0a] border-2 border-emerald-400 md:-translate-x-1/2 top-8 z-20 shadow-[0_0_10px_rgba(16,185,129,0.6)]" />

                {/* Kartu Konten Interaktif */}
                <motion.div 
                  custom={isEven}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-120px" }}
                  className={`w-full md:w-[46%] pl-10 md:pl-0 ${isEven ? 'md:pr-14' : 'md:pl-14'}`}
                >
                  <div className="group relative h-full bg-gradient-to-b from-white/[0.04] to-transparent border border-white/5 p-8 rounded-3xl backdrop-blur-xl transition-all duration-500 hover:border-emerald-500/30 hover:from-white/[0.07] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                    
                    {/* Elemen Dekoratif Sudut Kartu */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/[0.02] rounded-bl-full group-hover:bg-emerald-500/[0.05] transition-all duration-500" />
                    
                    {/* Badge Waktu & Tipe */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold rounded-xl tracking-wide group-hover:bg-emerald-500 group-hover:text-black transition-colors duration-300">
                        {exp.year}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
                        {exp.type}
                      </span>
                    </div>

                    {/* Judul & Institusi */}
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <h4 className="text-sm text-gray-400 font-medium mb-5 flex items-center gap-2">
                      {exp.institution}
                    </h4>

                    {/* Deskripsi */}
                    <p className="text-sm text-gray-400 leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-6">
                      <ul className="list-disc list-inside text-xs text-gray-400 gap-1 flex flex-col">
                        {exp.highlights.map((hl, i) => (
                          <li key={i} className="hover:text-gray-200 transition-colors">{hl}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    {exp.techStack && (
                      <div className="flex flex-wrap gap-2">
                        {exp.techStack.map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 text-gray-400 text-[10px] font-medium rounded-md">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
