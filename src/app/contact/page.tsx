"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-32 pb-24 px-4 w-full flex items-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Kiri: Teks & Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Let's Build <br/>
            <span className="text-emerald-500">Something Great.</span>
          </h1>
          <p className="text-gray-400 text-lg mb-12 max-w-md">
            Punya ide proyek revolusioner, butuh arsitektur sistem yang solid, atau sekadar ingin diskusi soal tech? Jangan ragu untuk menyapa!
          </p>
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-emerald-400 text-xl border border-white/10">📧</div>
              <span>nolan.fortino.ramadhany@gmail.com</span>
            </div>
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-emerald-400 text-xl border border-white/10">📍</div>
              <span>Bantul, Yogyakarta, Indonesia</span>
            </div>
          </div>
        </motion.div>

        {/* Kanan: Form Eksklusif (Nanti bisa disambung ke API Laravel/Telegram) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#111] border border-white/10 p-8 md:p-12 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <form className="relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">Nama Lengkap</label>
              <input type="text" placeholder="John Doe" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">Email</label>
              <input type="email" placeholder="john@example.com" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">Pesan / Diskusi</label>
              <textarea rows={4} placeholder="Halo Riley, saya ingin berkolaborasi untuk proyek..." className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none"></textarea>
            </div>
            <button className="w-full mt-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              Kirim Pesan &rarr;
            </button>
          </form>
        </motion.div>

      </div>
    </main>
  );
}