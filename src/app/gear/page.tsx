"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function GearPage() {
  const [gears, setGears] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/gears')
      .then(res => res.json())
      .then(data => setGears(Array.isArray(data) ? data : data.data || []))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-black mb-4">My <span className="text-emerald-500">Workspace</span> & Lab</h1>
        <p className="text-gray-400 mb-12 max-w-2xl">Melihat lebih dekat "senjata" perangkat keras dan perangkat lunak yang saya gunakan sehari-hari.</p>

        {gears.length === 0 ? <div className="animate-pulse text-emerald-500">Menyinkronkan data...</div> : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gears.map((item) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#111] p-6 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center mb-4">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                </div>
                <span className="text-xs text-emerald-500 font-bold mb-1 block uppercase tracking-widest">{item.category}</span>
                <h3 className="text-lg font-bold mb-2">{item.name}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}