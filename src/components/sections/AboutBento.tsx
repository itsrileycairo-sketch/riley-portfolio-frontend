"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AboutBento() {
  const [bentoData, setBentoData] = useState({
    tech: 'Mengeksekusi sistem menggunakan ekosistem modern yang tangguh dan terukur.',
    about: 'System Engineer yang terobsesi dengan otomasi, efisiensi, dan menjembatani jarak antara perangkat lunak dan perangkat keras fisik.'
  });

  useEffect(() => {
    fetch('http://localhost:8000/api/settings')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const tc = data.find((item: any) => item.key === 'tech_desc')?.value;
          const ab = data.find((item: any) => item.key === 'about_desc')?.value;
          
          setBentoData({
            tech: tc || 'Mengeksekusi sistem menggunakan ekosistem modern yang tangguh dan terukur.',
            about: ab || 'System Engineer yang terobsesi dengan otomasi, efisiensi, dan menjembatani jarak antara perangkat lunak dan perangkat keras fisik.'
          });
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section className="py-24 bg-[#0a0a0a] text-white px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black mb-12 text-center">Behind the <span className="text-emerald-500">Screen</span></h2>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[500px]">
          
          {/* Kotak 1: Beyond Code (Kiri Atas, Besar) */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="md:col-span-2 bg-[#111] border border-white/5 rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden">
             <div className="absolute -right-10 -bottom-10 opacity-5 text-[150px]">💡</div>
             <span className="text-emerald-500 font-bold text-xs tracking-widest uppercase mb-4">Beyond Code</span>
             <h3 className="text-2xl font-bold mb-4">Who am I?</h3>
             {/* TEKS DINAMIS ABOUT */}
             <p className="text-gray-400 text-lg leading-relaxed z-10">{bentoData.about}</p>
          </motion.div>

          {/* Kotak 2: Base / Location (Kanan Atas, Kecil) */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center">
             <span className="text-5xl mb-4">📍</span>
             <h3 className="text-xl font-bold">Base of Operations</h3>
             <p className="text-gray-400 mt-2">Yogyakarta, ID</p>
          </motion.div>

          {/* Kotak 3: Education (Kiri Bawah, Kecil) */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-[#111] border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center group hover:border-emerald-500/30 transition-colors">
             <span className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all">🎓</span>
             <h3 className="text-lg font-bold">Computer Engineering</h3>
             <p className="text-emerald-500 text-sm font-bold mt-1">S1 Undergraduate</p>
          </motion.div>

          {/* Kotak 4: Tech Arsenal (Kanan Bawah, Lebar) */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="md:col-span-2 bg-emerald-500/5 border border-emerald-500/10 rounded-3xl p-8 flex flex-col justify-center">
             <span className="text-emerald-500 font-bold text-xs tracking-widest uppercase mb-4">The Arsenal</span>
             {/* TEKS DINAMIS TECH ARSENAL */}
             <p className="text-gray-300 text-lg leading-relaxed mb-6">{bentoData.tech}</p>
             <div className="flex gap-3 flex-wrap">
                {['Laravel', 'Next.js', 'Python', 'ESP32', 'MySQL', 'IoT'].map(t => (
                  <span key={t} className="bg-black/50 border border-white/10 px-4 py-2 rounded-full text-xs font-bold text-gray-300">{t}</span>
                ))}
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}