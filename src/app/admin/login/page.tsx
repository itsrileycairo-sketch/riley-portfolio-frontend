"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      // Menembak API Laravel yang ada di localhost:8000
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Simpan token ke localStorage sebagai "Kunci Masuk"
        localStorage.setItem('admin_token', data.token);
        
        // Pindah ke halaman Dashboard
        router.push('/admin/dashboard');
      } else {
        // Tampilkan pesan error dari Laravel
        setErrorMsg(data.message || 'Login gagal.');
      }
    } catch (error) {
      setErrorMsg('Gagal terhubung ke server Backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col justify-center items-center px-4">
      {/* Tombol kembali ke Beranda */}
      <a href="/" className="absolute top-8 left-8 text-white font-black text-2xl hover:text-emerald-400 transition-colors">
        NR<span className="text-emerald-500">.</span>
      </a>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#111] border border-white/10 p-8 md:p-12 rounded-3xl w-full max-w-md relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="text-center mb-8 relative z-10">
          <h1 className="text-3xl font-black text-white mb-2">Admin <span className="text-emerald-500">Access</span></h1>
          <p className="text-gray-400 text-sm">Masuk untuk mengelola sistem portofolio raksasa Anda.</p>
        </div>

        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-sm p-3 rounded-xl mb-6 text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-6 relative z-10">
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nolan.fortino.ramadhany@gmail.com" 
              className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">Password / Security Key</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••" 
              className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              required
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-emerald-500 hover:bg-emerald-400 disabled:bg-gray-600 text-[#0a0a0a] font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          >
            {loading ? 'Mengautentikasi...' : 'Inisialisasi Sistem'}
          </button>
        </form>
      </motion.div>
    </main>
  );
}