"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function PhilosophySection() {
  const [philData, setPhilData] = useState({
    title1: 'Code is Poetry.',
    title2: 'Hardware is Reality.',
    desc: 'Bagi saya, perangkat lunak dan perangkat keras bukanlah dua entitas yang terpisah. Keduanya adalah instrumen untuk menciptakan solusi yang berdampak.'
  });

  useEffect(() => {
    fetch('http://localhost:8000/api/settings')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const t1 = data.find((item: any) => item.key === 'phil_title_1')?.value;
          const t2 = data.find((item: any) => item.key === 'phil_title_2')?.value;
          const d = data.find((item: any) => item.key === 'phil_desc')?.value;
          
          setPhilData({
            title1: t1 || 'Code is Poetry.',
            title2: t2 || 'Hardware is Reality.',
            desc: d || 'Bagi saya, perangkat lunak dan perangkat keras bukanlah dua entitas yang terpisah. Keduanya adalah instrumen untuk menciptakan solusi yang berdampak.'
          });
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section className="py-32 bg-[#050505] text-white relative overflow-hidden border-t border-white/5">
      {/* Efek Latar Belakang */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-8 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-5xl md:text-7xl font-black mb-8 tracking-tighter"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
            {philData.title1}
          </span>
          <br />
          <span className="text-emerald-500">
            {philData.title2}
          </span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed"
        >
          {philData.desc}
        </motion.p>
      </div>
    </section>
  );
}