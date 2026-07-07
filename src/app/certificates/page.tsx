"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CertificatesPage() {
  const [certs, setCerts] = useState<any[]>([]);
  const [selectedCert, setSelectedCert] = useState<any | null>(null);

  useEffect(() => {
  fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/certificates`)
      .then(res => res.json())
      .then(data => setCerts(Array.isArray(data) ? data : data.data || []))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-4 md:px-8 text-center flex flex-col">
      <div className="max-w-6xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Certificates <span className="text-emerald-500">& Awards</span></h1>
        <p className="text-gray-400 mb-16">Klik kartu untuk melihat detail sertifikat dan penghargaan.</p>

        {certs.length === 0 ? (
          <div className="text-emerald-500 animate-pulse font-bold">Menyinkronkan data...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {certs.map((item) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#111] border border-white/5 p-6 md:p-8 rounded-3xl hover:border-emerald-500/30 transition-all flex flex-col">
                {item.image ? (
                  <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-2xl mb-6 border border-white/5" />
                ) : (
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-3xl mb-6 border border-emerald-500/20">{item.icon || '📜'}</div>
                )}
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-emerald-500 text-sm font-bold mb-4">{item.issuer}</p>
                <div className="flex justify-between items-center mb-6"><span className="text-xs text-gray-500 font-bold uppercase">{item.date}</span></div>
                <p className="text-gray-400 text-sm mb-8 flex-1 line-clamp-3">{item.description}</p>
                
                <button onClick={() => setSelectedCert(item)} className="text-gray-400 font-bold text-sm uppercase tracking-widest hover:text-white transition-colors text-left w-max">
                  Lihat Detail →
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* POP-UP MODAL (SUDAH DIPERBAIKI UNTUK MOBILE) */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setSelectedCert(null)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }} 
              // PERBAIKAN: Tambah max-h-[85vh], overflow-y-auto, dan overscroll-contain
              className="bg-[#111] border border-white/10 p-6 md:p-8 rounded-3xl w-full max-w-3xl relative text-left max-h-[85vh] overflow-y-auto overscroll-contain custom-scrollbar" 
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setSelectedCert(null)} className="absolute top-4 right-4 md:right-6 text-gray-400 hover:text-white text-3xl font-bold z-10">×</button>
              
              {selectedCert.image ? (
                <img src={selectedCert.image} alt={selectedCert.title} className="w-full max-h-[40vh] object-contain rounded-2xl mb-6 bg-black mt-6 md:mt-0" />
              ) : (
                <div className="w-24 h-24 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-5xl mb-6 mx-auto mt-6 md:mt-0">{selectedCert.icon || '📜'}</div>
              )}
              
              <h2 className="text-2xl md:text-3xl font-black mb-2 pr-8">{selectedCert.title}</h2>
              <p className="text-emerald-500 font-bold text-base md:text-lg mb-6">{selectedCert.issuer} <span className="text-gray-500 text-sm ml-2 md:block inline">• {selectedCert.date}</span></p>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed bg-white/5 p-4 md:p-6 rounded-2xl border border-white/5">{selectedCert.description}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );

}