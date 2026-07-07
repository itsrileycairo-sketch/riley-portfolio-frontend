"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ProcessSection() {
  const [workflowDesc, setWorkflowDesc] = useState('Mengubah ide abstrak menjadi arsitektur digital yang presisi melalui metodologi yang terstruktur dan teruji.');

  useEffect(() => {
    fetch('http://localhost:8000/api/settings')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const wf = data.find((item: any) => item.key === 'workflow_desc')?.value;
          if (wf) setWorkflowDesc(wf);
        }
      })
      .catch(console.error);
  }, []);

  const steps = [
    { id: '01', title: 'System Architecture', desc: 'Merancang topologi database dan alur logika sistem sebelum menulis satu baris kode pun.' },
    { id: '02', title: 'API & Hardening', desc: 'Membangun backend yang tangguh, aman dari eksploitasi, dan siap menangani beban tinggi.' },
    { id: '03', title: 'Hardware Integration', desc: 'Menghubungkan mikrokontroler dan sensor fisik ke dalam ekosistem web secara real-time.' }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a] text-white">
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Development <span className="text-emerald-500">Workflow</span></h2>
          {/* INI TEKS DINAMIS DARI DATABASE */}
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">{workflowDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div 
              key={step.id} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111] p-8 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-emerald-500/30 transition-colors"
            >
              <div className="text-6xl font-black text-white/5 absolute -top-4 -right-4 group-hover:text-emerald-500/10 transition-colors">{step.id}</div>
              <h3 className="text-2xl font-bold mb-3 mt-4 relative z-10">{step.title}</h3>
              <p className="text-gray-400 relative z-10 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}