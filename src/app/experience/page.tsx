"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/experiences')
      .then(res => res.json())
      .then(data => setExperiences(Array.isArray(data) ? data : data.data || []))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-black mb-4">The Epic <span className="text-emerald-500">Journey</span></h1>
        <p className="text-gray-400 mb-12">Evolusi karir dan akademis dari pengembang konvensional menuju arsitek sistem digital.</p>

        {experiences.length === 0 ? <div className="animate-pulse text-emerald-500">Menyinkronkan data...</div> : (
          <div className="space-y-8">
            {experiences.map((item) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#111] p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{item.role}</h3>
                    <p className="text-gray-400">{item.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">{item.date}</span>
                    <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">{item.type}</p>
                  </div>
                </div>
                <ul className="space-y-3 mt-6">
                  {item.description && item.description.map((desc: string, i: number) => (
                    <li key={i} className="text-gray-400 text-sm flex gap-3"><span className="text-emerald-500">●</span> {desc}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-6">
                  {item.tech && item.tech.map((t: string, i: number) => (
                    <span key={i} className="bg-black border border-white/10 text-gray-300 text-xs px-3 py-1 rounded-md">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}