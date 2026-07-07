"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';

// Nanti data ini ditarik dari Laravel API (/api/services)
const services = [
  {
    icon: "💻",
    title: "Full Stack Web Architecture",
    description: "Membangun ekosistem web end-to-end berkinerja tinggi menggunakan arsitektur modern seperti Laravel, Next.js, dan database relasional yang aman & terukur."
  },
  {
    icon: "⚙️",
    title: "IoT & Embedded Systems",
    description: "Mengintegrasikan dunia digital dan fisik. Merancang purwarupa perangkat keras cerdas menggunakan mikrokontroler, sensor presisi, dan protokol komunikasi real-time."
  },
  {
    icon: "🤖",
    title: "AI & Automation Integration",
    description: "Menginjeksi kecerdasan buatan ke dalam sistem untuk otomatisasi alur kerja, chatbot pintar, dan pengolahan data analitik tingkat lanjut."
  }
];

// Menambahkan tipe data Variants secara eksplisit agar TypeScript tidak error
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 100, damping: 12 } 
  }
};

export default function ServicesSection() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-white mb-4"
        >
          What I <span className="text-emerald-400">Bring to the Table</span>
        </motion.h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
          Kombinasi unik antara rekayasa perangkat lunak dan arsitektur perangkat keras untuk menciptakan solusi digital tanpa batas.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {services.map((service, index) => (
          <motion.div 
            key={index}
            variants={cardVariants}
            /* Efek Hover 3D Tilt & Magnetic */
            whileHover={{ y: -15, scale: 1.02 }}
            className="group relative p-[1px] rounded-3xl bg-gradient-to-b from-white/10 to-transparent overflow-hidden"
          >
            {/* Efek Cahaya Glow di belakang kartu saat di hover */}
            <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/10 transition-colors duration-500 blur-xl"></div>
            
            <div className="relative h-full bg-[#0a0a0a]/90 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-start overflow-hidden">
              
              {/* Ornamen Latar (lingkaran abstrak) */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-500"></div>

              <div className="text-5xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 origin-bottom-left">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
              
              {/* Garis progres kecil di bawah */}
              <div className="mt-8 h-1 w-0 bg-emerald-500 rounded-full group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
