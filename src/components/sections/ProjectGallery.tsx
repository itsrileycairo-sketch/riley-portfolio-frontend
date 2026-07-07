"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ProjectGallery() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/projects')
      .then(res => res.json())
      .then(data => setProjects(Array.isArray(data) ? data : data.data || []))
      .catch(console.error);
  }, []);

  return (
    <section className="py-20 px-8 bg-[#0a0a0a] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">Our Masterpieces</span>
          <h2 className="text-5xl font-black mt-6 mb-4">Featured <span className="text-emerald-500">Projects</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Koleksi karya digital terbaik yang menggabungkan inovasi teknologi mutakhir, estetika visual memukau, dan performa tanpa batas.</p>
        </div>

        {projects.length === 0 ? (
           <div className="text-center text-emerald-500 animate-pulse font-bold">Menyinkronkan data...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Kita pakai slice(0,4) agar di Beranda cuma muncul 4 project terbaru saja */}
            {projects.slice(0, 4).map((item, index) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#111] rounded-3xl border border-white/5 overflow-hidden flex flex-col group hover:border-emerald-500/30 transition-all">
                
                {/* SENSOR GAMBAR: Munculkan gambar kalau ada, kalau kosong pakai gradient */}
                {item.image ? (
                  <div className="overflow-hidden h-64 border-b border-white/5">
                     <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                ) : (
                  <div className={`h-64 w-full flex items-center justify-center bg-gradient-to-br ${index % 2 === 0 ? 'from-emerald-900/40 to-black' : 'from-cyan-900/40 to-black'}`}>
                     <span className="text-6xl opacity-20">💻</span>
                  </div>
                )}
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="mb-4"><span className="text-emerald-500 text-xs font-bold uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">{item.category}</span></div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 mb-6 flex-1 line-clamp-2">{item.description}</p>
                  <Link href={`/projects`} className="text-white font-bold hover:text-emerald-400 transition-colors">Explore Project →</Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        
        <div className="text-center mt-16">
           <Link href="/projects" className="inline-block border border-white/20 hover:border-emerald-500 hover:text-emerald-400 text-white font-bold py-4 px-8 rounded-full transition-all">
             Lihat Semua Project
           </Link>
        </div>
      </div>
    </section>
  );
}