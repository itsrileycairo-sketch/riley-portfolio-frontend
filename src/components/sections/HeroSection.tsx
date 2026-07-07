"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const [heroData, setHeroData] = useState({
    name: 'Memuat Data...',
    desc: 'Sedang menyinkronkan dengan server backend...'
  });

  useEffect(() => {
    // Siapkan controller untuk memutus koneksi jika kelamaan
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const fetchSettings = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/settings', {
          signal: controller.signal
        });
        
        clearTimeout(timeoutId); // Matikan timer kalau sukses
        
        if (!res.ok) throw new Error("Gagal mengambil data");
        const data = await res.json();
        
        // Data Cadangan kalau API kosong
        let nameVal = 'Nolan Fortino Ramadhany';
        let descVal = 'Membangun solusi sistem terintegrasi berskala besar. Memadukan arsitektur web modern yang tangguh dengan presisi rekayasa perangkat keras dan otomatisasi.';

        if (Array.isArray(data) && data.length > 0) {
          const nameSetting = data.find((item: any) => item.key === 'hero_name');
          const descSetting = data.find((item: any) => item.key === 'hero_desc');
          
          if (nameSetting && nameSetting.value) nameVal = nameSetting.value;
          if (descSetting && descSetting.value) descVal = descSetting.value;
        }
        
        setHeroData({ name: nameVal, desc: descVal });

      } catch (error: any) {
        // PERBAIKAN: Gunakan console.log biasa agar Next.js tidak melempar layar merah
        if (error.name === 'AbortError') {
           console.log("Info: Fetch API Beranda dibatalkan (Timeout/Unmount). Menggunakan data default.");
        } else {
           console.log("Info: API belum siap, menggunakan data cadangan.");
        }

        // Tampilkan data asli/default kalau server error / macet
        setHeroData({
          name: 'Nolan Fortino Ramadhany',
          desc: 'Membangun solusi sistem terintegrasi berskala besar. Memadukan arsitektur web modern yang tangguh dengan presisi rekayasa perangkat keras dan otomatisasi.'
        });
      }
    };

    fetchSettings();

    // PERBAIKAN: Cleanup function agar tidak ada memori bocor saat pindah halaman
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const nameParts = heroData.name.split(' ');
  const firstName = nameParts.slice(0, Math.ceil(nameParts.length / 2)).join(' ');
  const lastName = nameParts.slice(Math.ceil(nameParts.length / 2)).join(' ');

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-block">
          <span className="border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full">
            ● System Engineer
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-6xl md:text-8xl font-black tracking-tighter mb-6">
          <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">{firstName}</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            {lastName || ' '}
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          {heroData.desc}
        </motion.p>

       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Tombol Explore diarahkan ke halaman Projects */}
          <a href="/projects" className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-4 px-8 rounded-full transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center gap-2 group">
            Explore Masterpieces <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          {/* Tombol Collaborate langsung membuka email */}
          <a href="mailto:nolan.fortino.ramadhany@gmail.com" className="border border-white/20 hover:border-emerald-500 hover:text-emerald-400 text-white font-bold py-4 px-8 rounded-full transition-all">
            Let's Collaborate
          </a>
        </motion.div>
        
      </div>
    </section>
  );
}