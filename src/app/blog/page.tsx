"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BlogPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<any | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs`)
      .then(res => res.json())
      .then(data => setBlogs(Array.isArray(data) ? data : data.data || []))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-4 md:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Digital <span className="text-emerald-500">Insights</span></h1>
        <p className="text-gray-400 mb-12 max-w-2xl">Dokumentasi pemikiran, eksperimen hardware, dan eksplorasi kode.</p>

        {blogs.length === 0 ? (
          <div className="animate-pulse text-emerald-500 font-bold">Menyinkronkan data...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((item) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#111] p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col hover:-translate-y-2 transition-transform group">
                {item.image && (
                  <div className="-mx-6 md:-mx-8 -mt-6 md:-mt-8 mb-6 overflow-hidden rounded-t-3xl">
                    <img src={item.image} alt={item.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="flex justify-between items-center mb-6">
                  <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">{item.category}</span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-8 flex-1 line-clamp-3">{item.description}</p>
                <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-4">
                  <span className="text-xs text-gray-500">{item.read_time}</span>
                  <button onClick={() => setSelectedBlog(item)} className="text-emerald-500 font-bold text-sm hover:text-emerald-400">Read More →</button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* POP-UP MEMBACA ARTIKEL (SUDAH DIPERBAIKI) */}
      <AnimatePresence>
        {selectedBlog && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-0 md:p-4" onClick={() => setSelectedBlog(null)}>
            <motion.div 
              initial={{ y: 50, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              exit={{ y: 50, opacity: 0 }} 
              // PERBAIKAN: Max-height 100vh di mobile, scroll lancar
              className="bg-[#0a0a0a] border border-white/10 rounded-none md:rounded-3xl w-full max-w-4xl h-full md:h-auto md:max-h-[90vh] relative overflow-y-auto overscroll-contain custom-scrollbar" 
              onClick={e => e.stopPropagation()}
            >
              
              {/* PERBAIKAN: Tombol Silang (X) Dibuat Fixed/Sticky agar selalu terlihat */}
              <button onClick={() => setSelectedBlog(null)} className="fixed md:absolute top-4 md:top-6 right-4 md:right-8 bg-black/80 backdrop-blur-md w-12 h-12 md:w-10 md:h-10 rounded-full text-white hover:bg-white/10 text-2xl flex items-center justify-center z-[60] shadow-xl border border-white/10">×</button>

              {selectedBlog.image && (
                <div className="w-full h-[30vh] md:h-[40vh] relative">
                  <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                </div>
              )}

              <div className={`px-6 md:px-12 pb-12 ${selectedBlog.image ? '-mt-16 md:-mt-20 relative z-10' : 'pt-20 md:pt-16'}`}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-emerald-500 text-black text-[10px] md:text-xs font-black px-3 py-1 md:px-4 md:py-2 rounded-full uppercase tracking-widest">{selectedBlog.category}</span>
                  <span className="text-xs md:text-sm text-emerald-500 font-bold">{selectedBlog.read_time}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 leading-tight pr-10">{selectedBlog.title}</h1>
                <p className="text-gray-500 text-xs md:text-sm mb-8 md:mb-12 font-medium">Diterbitkan pada: {selectedBlog.date}</p>
                
                <div className="prose prose-invert prose-emerald max-w-none">
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed whitespace-pre-wrap">{selectedBlog.description}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}