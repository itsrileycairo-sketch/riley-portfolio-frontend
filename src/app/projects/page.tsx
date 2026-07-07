"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/projects')
      .then(res => res.json())
      .then(data => setProjects(Array.isArray(data) ? data : data.data || []))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-black mb-4">The <span className="text-emerald-500">Projects Vault</span></h1>
        <p className="text-gray-400 mb-12 max-w-2xl">Koleksi lengkap arsitektur perangkat lunak yang pernah saya bangun.</p>

        {projects.length === 0 ? <div className="animate-pulse text-emerald-500">Menyinkronkan data...</div> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((item, index) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#111] rounded-3xl border border-white/5 overflow-hidden flex flex-col">
              {/* VISUAL PENGGANTI GAMBAR */}
                {item.image ? (
                  <img src={item.image} alt={item.title} className="w-full h-48 object-cover object-center border-b border-white/5" />
                ) : (
                  <div className={`h-48 w-full flex items-center justify-center bg-gradient-to-br ${index % 2 === 0 ? 'from-emerald-900/40 to-black' : 'from-cyan-900/40 to-black'}`}>
                     <span className="text-6xl opacity-20">💻</span>
                  </div>
                )}
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="mb-4"><span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase">{item.category}</span></div>
                  <h3 className="text-2xl font-bold mt-2 mb-3">{item.title}</h3>
                  <p className="text-gray-400 mb-6 flex-1">{item.description}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {item.tech && item.tech.map((t: string, i: number) => (
                      <span key={i} className="bg-white/5 text-gray-300 text-xs px-3 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                  <a href={item.link || '#'} className="text-emerald-500 font-bold hover:text-emerald-400">Explore Project →</a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}