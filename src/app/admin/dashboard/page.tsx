"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, FolderGit2, Briefcase, Award, FileText, Cpu,
  LogOut, Plus, Edit3, Trash2, Save, X, Search,
  BarChart3, Layers, Zap, Image as ImageIcon, Loader2, Menu, Globe, Sparkles
} from 'lucide-react';

// ======================= KOMPONEN BACKGROUND CANGGIH =======================
const AdvancedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    {/* Grid animasi */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
    
    {/* Orbs berputar */}
    <motion.div
      className="absolute -top-1/2 -left-1/4 w-[150%] h-[150%] rounded-full bg-emerald-500/10 blur-[150px]"
      animate={{ rotate: 360, scale: [1, 1.1, 1] }}
      transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
    />
    <motion.div
      className="absolute -bottom-1/2 -right-1/4 w-[150%] h-[150%] rounded-full bg-blue-500/10 blur-[150px]"
      animate={{ rotate: -360, scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
    />
    
    {/* Partikel kecil */}
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400/20 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  </div>
);

// ======================= DASHBOARD UTAMA =======================
export default function Dashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeMenu, setActiveMenu] = useState('projects');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [dataList, setDataList] = useState<any>({ projects: [], experiences: [], certificates: [], blogs: [], gears: [] });
  const [settings, setSettings] = useState<any>({ hero_name: '', hero_desc: '', phil_title_1: '', phil_title_2: '', phil_desc: '', tech_desc: '', workflow_desc: '', about_desc: '' });
  const [formData, setFormData] = useState<any>({});

  // (Semua fungsi fetch, CRUD, helpers tetap sama persis - tidak boleh diubah)
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) router.push('/admin/login');
    else { setIsAuthenticated(true); fetchAllData(); }
  }, [router]);

  const fetchAllData = () => {
    ['projects', 'experiences', 'certificates', 'blogs', 'gears'].forEach(ep => fetchGeneric(ep));
    fetchSettings();
  };

  const fetchGeneric = async (ep: string) => {
    try {
      const res = await fetch(`http://localhost:8000/api/${ep}`);
      const data = await res.json();
      const finalData = Array.isArray(data) ? data : (data.data || []);
      setDataList((prev: any) => ({ ...prev, [ep]: finalData }));
    } catch (e) { setDataList((prev: any) => ({ ...prev, [ep]: [] })); }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/settings');
      const data = await res.json();
      if (Array.isArray(data)) {
        const s: any = {};
        data.forEach((item: any) => s[item.key] = item.value);
        setSettings(s);
      }
    } catch (e) { console.error("Settings not ready"); }
  };

  const openAddModal = (menu: string) => {
    if (menu === 'projects') setFormData({ id: null, title: '', category: '', tech: '', description: '', link: '', image: null });
    if (menu === 'experiences') setFormData({ id: null, role: '', company: '', date: '', type: 'Professional', description: '', tech: '' });
    if (menu === 'certificates') setFormData({ id: null, title: '', issuer: '', date: '', description: '', icon: '📜', image: null });
    if (menu === 'blogs') setFormData({ id: null, title: '', category: '', date: '', description: '', read_time: '', image: null });
    if (menu === 'gears') setFormData({ id: null, category: '', name: '', description: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (menu: string, item: any) => {
    let itemData = { ...item };
    if (menu === 'projects' && Array.isArray(item.tech)) itemData.tech = item.tech.join(', ');
    if (menu === 'experiences') {
      if (Array.isArray(item.tech)) itemData.tech = item.tech.join(', ');
      if (Array.isArray(item.description)) itemData.description = item.description.join('\n');
    }
    setFormData(itemData);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const token = localStorage.getItem('admin_token');
    let url = `http://localhost:8000/api/${activeMenu}`;
    let method = formData.id ? 'PUT' : 'POST';
    let headers: any = { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' };
    let body: any;
    const isMultipart = ['projects', 'certificates', 'blogs'].includes(activeMenu);
    if (isMultipart) {
      const payload = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null && formData[key] !== undefined) payload.append(key, formData[key]);
      });
      if (formData.id) {
        method = 'POST';
        url += `/${formData.id}`;
        payload.append('_method', 'PUT');
      }
      body = payload;
    } else {
      headers['Content-Type'] = 'application/json';
      let finalData = { ...formData };
      if (activeMenu === 'experiences' && typeof finalData.description === 'string') {
        finalData.description = finalData.description.split('\n').map((i: any) => i.trim()).filter(Boolean);
      }
      if (typeof finalData.tech === 'string') {
        finalData.tech = finalData.tech.split(',').map((i: any) => i.trim()).filter(Boolean);
      }
      if (formData.id) url += `/${formData.id}`;
      body = JSON.stringify(finalData);
    }
    try {
      const res = await fetch(url, { method, headers, body });
      if (res.ok) { setIsModalOpen(false); fetchAllData(); alert("✅ Data Berhasil Disimpan!"); }
      else { const err = await res.text(); alert("💥 Gagal menyimpan:\n" + err); }
    } catch (e: any) { alert("💥 Server Error: " + e.message); } finally { setIsLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return;
    const token = localStorage.getItem('admin_token');
    try {
      const res = await fetch(`http://localhost:8000/api/${activeMenu}/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' } });
      if (res.ok) fetchAllData();
    } catch (e) { console.error(e); }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const token = localStorage.getItem('admin_token');
    try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(settings)
      });
      if (res.ok) alert("✅ Pengaturan Beranda Berhasil Disimpan!");
    } catch (e) { alert("💥 Gagal konek server"); } finally { setIsLoading(false); }
  };

  const stats = {
    projects: dataList.projects?.length || 0,
    experiences: dataList.experiences?.length || 0,
    certificates: dataList.certificates?.length || 0,
    blogs: dataList.blogs?.length || 0,
    gears: dataList.gears?.length || 0,
  };

  const filteredData = (dataList[activeMenu] || []).filter((item: any) =>
    !searchTerm || JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center">
      <Loader2 className="text-emerald-500 animate-spin mb-4" size={48} />
      <p className="text-emerald-400 font-mono animate-pulse">Memverifikasi Otoritas Admin...</p>
    </div>
  );

  const menuItems = [
    { id: 'beranda', icon: Home, label: 'Home / Beranda', gradient: 'from-emerald-400 to-cyan-400' },
    { id: 'projects', icon: FolderGit2, label: 'Projects Vault', gradient: 'from-emerald-400 to-green-500' },
    { id: 'experiences', icon: Briefcase, label: 'Experience & CV', gradient: 'from-blue-400 to-cyan-400' },
    { id: 'certificates', icon: Award, label: 'Certificates', gradient: 'from-amber-400 to-yellow-500' },
    { id: 'blogs', icon: FileText, label: 'Blog & Insights', gradient: 'from-cyan-400 to-blue-500' },
    { id: 'gears', icon: Cpu, label: 'Gear & Lab', gradient: 'from-purple-400 to-pink-500' },
  ];

  return (
    <div className="h-screen bg-[#0a0a0a] text-white flex flex-col md:flex-row overflow-hidden font-sans relative">
      <AdvancedBackground />

      {/* Overlay Sidebar Mobile */}
      {mobileSidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative z-50 w-80 h-full bg-black/40 backdrop-blur-3xl border-r border-white/10 flex flex-col transition-transform duration-500 shadow-2xl`}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Sparkles className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tighter bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                NR<span className="text-emerald-500">.</span>
              </h2>
              <span className="text-[10px] font-medium text-gray-500">CMS Dashboard</span>
            </div>
          </Link>
          <button onClick={() => setMobileSidebarOpen(false)} className="md:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10"><X size={20} /></button>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
          {menuItems.map((m) => {
            const isActive = activeMenu === m.id;
            return (
              <button
                key={m.id}
                onClick={() => { setActiveMenu(m.id); setSearchTerm(''); setMobileSidebarOpen(false); }}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all w-full text-left group relative overflow-hidden ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarBg"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 border border-emerald-500/30 rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <motion.span
                  whileHover={{ rotate: 15, scale: 1.2 }}
                  className={`relative z-10 p-2 rounded-lg transition-colors ${
                    isActive ? 'bg-emerald-500/20 text-emerald-400' : 'text-gray-500 group-hover:text-gray-300'
                  }`}
                >
                  <m.icon size={18} />
                </motion.span>
                <span className="relative z-10 font-semibold text-sm">{m.label}</span>
                {isActive && <motion.div layoutId="activeDot" className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <Globe size={18} />
            <span className="font-bold text-sm">← Kembali ke Portofolio</span>
          </Link>
          <button onClick={() => { localStorage.clear(); router.push('/admin/login'); }} className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut size={18} />
            <span className="font-bold text-sm">Lock & Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-full overflow-hidden backdrop-blur-sm">
        <header className="h-16 md:h-20 border-b border-white/5 bg-black/20 backdrop-blur-xl flex items-center justify-between px-4 md:px-8 z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-gray-400 hover:text-white bg-white/5 rounded-lg" onClick={() => setMobileSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <h1 className="text-lg md:text-xl font-bold capitalize flex items-center gap-3">
              <span className="text-emerald-400">
                {activeMenu === 'beranda' ? <Home size={24} /> : activeMenu === 'projects' ? <FolderGit2 size={24} /> : activeMenu === 'experiences' ? <Briefcase size={24} /> : activeMenu === 'certificates' ? <Award size={24} /> : activeMenu === 'blogs' ? <FileText size={24} /> : <Cpu size={24} />}
              </span>
              <span>Kelola Panel <span className="text-emerald-500">{activeMenu}</span></span>
            </h1>
            <Link href="/" className="hidden md:flex items-center gap-2 text-sm text-gray-400 hover:text-emerald-400 transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full">
              <Globe size={16} />
              <span className="font-medium">Lihat Situs</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="text-xs text-emerald-400 font-mono">System Online</span>
            </div>
            <Link href="/" className="md:hidden p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white"><Globe size={20} /></Link>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl p-4 md:p-8 min-h-full shadow-2xl">
            
            {/* Stats Cards */}
            {activeMenu !== 'beranda' && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 mb-6 md:mb-8">
                {[
                  { label: 'Projects', value: stats.projects, icon: FolderGit2, color: 'emerald' },
                  { label: 'Experiences', value: stats.experiences, icon: Briefcase, color: 'blue' },
                  { label: 'Certificates', value: stats.certificates, icon: Award, color: 'amber' },
                  { label: 'Blogs', value: stats.blogs, icon: FileText, color: 'cyan' },
                  { label: 'Gears', value: stats.gears, icon: Cpu, color: 'purple' },
                ].map(stat => {
                  const colorMap: any = {
                    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
                    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
                    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
                    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
                    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
                  };
                  return (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      key={stat.label}
                      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:border-emerald-500/30 transition-all group cursor-default"
                    >
                      <div className={`p-2 md:p-2.5 rounded-xl ${colorMap[stat.color]} border`}>
                        <stat.icon size={20} />
                      </div>
                      <div>
                        <p className="text-xl md:text-2xl font-bold">{stat.value}</p>
                        <p className="text-xs text-gray-500">{stat.label}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Form Pengaturan */}
            {activeMenu === 'beranda' && (
              <form onSubmit={saveSettings} className="flex flex-col gap-6 max-w-3xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400"><Layers size={24} /></div>
                  <div><h2 className="text-xl md:text-2xl font-bold text-white mb-1">Konten Beranda</h2><p className="text-gray-500 text-xs md:text-sm">Ubah seluruh teks statis halaman depan portofolio Anda.</p></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="text-xs text-gray-400 font-bold mb-1 block">Nama Lengkap (Hero)</label><input type="text" value={settings.hero_name || ''} onChange={e => setSettings({...settings, hero_name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-emerald-400 outline-none focus:border-emerald-500 transition-all" /></div>
                  <div><label className="text-xs text-gray-400 font-bold mb-1 block">Deskripsi Singkat (Hero)</label><textarea rows={3} value={settings.hero_desc || ''} onChange={e => setSettings({...settings, hero_desc: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none resize-none focus:border-emerald-500 transition-all"></textarea></div>
                </div>
                <div className="p-4 md:p-6 border border-white/5 rounded-2xl bg-white/5 space-y-4 backdrop-blur-sm">
                  <h3 className="font-bold text-emerald-500 flex items-center gap-2"><Zap size={18} /> Filosofi Utama</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" value={settings.phil_title_1 || ''} onChange={e => setSettings({...settings, phil_title_1: e.target.value})} className="bg-black border border-white/10 rounded-xl px-4 py-3 text-white outline-none" placeholder="Judul Kiri (Poetry)" />
                    <input type="text" value={settings.phil_title_2 || ''} onChange={e => setSettings({...settings, phil_title_2: e.target.value})} className="bg-black border border-white/10 rounded-xl px-4 py-3 text-white outline-none" placeholder="Judul Kanan (Reality)" />
                  </div>
                  <textarea rows={3} value={settings.phil_desc || ''} onChange={e => setSettings({...settings, phil_desc: e.target.value})} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-gray-300 outline-none resize-none" placeholder="Teks penjelasan filosofi kerja..."></textarea>
                </div>
                <div><label className="text-xs text-gray-400 font-bold mb-1 block">Deskripsi Tech Arsenal</label><textarea rows={2} value={settings.tech_desc || ''} onChange={e => setSettings({...settings, tech_desc: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none resize-none" /></div>
                <div><label className="text-xs text-gray-400 font-bold mb-1 block">Deskripsi Development Workflow</label><textarea rows={2} value={settings.workflow_desc || ''} onChange={e => setSettings({...settings, workflow_desc: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none resize-none" /></div>
                <div><label className="text-xs text-gray-400 font-bold mb-1 block">Deskripsi About Me</label><textarea rows={2} value={settings.about_desc || ''} onChange={e => setSettings({...settings, about_desc: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none resize-none" /></div>
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading} className="bg-emerald-500 font-bold text-black py-4 rounded-xl mt-4 hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] disabled:opacity-50 flex items-center justify-center gap-2">
                  {isLoading ? <Loader2 className="animate-spin" /> : <Save size={18} />}
                  {isLoading ? 'Menyimpan...' : 'Simpan Semua Pengaturan Beranda'}
                </motion.button>
              </form>
            )}

            {/* Data Table */}
            {activeMenu !== 'beranda' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-white capitalize flex items-center gap-2"><BarChart3 className="text-emerald-400" size={24} /> {activeMenu} Database</h2>
                    <p className="text-gray-500 text-xs md:text-sm">Kelola arsip data komponen {activeMenu} portofolio.</p>
                  </div>
                  <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                      <input type="text" placeholder="Cari data..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 bg-black/30 border border-white/10 rounded-xl text-white text-sm outline-none focus:border-emerald-500 w-full" />
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => openAddModal(activeMenu)} className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-4 md:px-6 py-2.5 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center gap-2 whitespace-nowrap">
                      <Plus size={18} /> <span className="hidden sm:inline">Tambah Data</span>
                    </motion.button>
                  </div>
                </div>

                <div className="border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400 min-w-[600px]">
                      <thead className="bg-black/40 text-gray-300 uppercase text-xs font-bold border-b border-white/5">
                        {activeMenu === 'projects' && <tr><th className="px-4 md:px-6 py-3 md:py-4">Judul Proyek</th><th className="px-4 md:px-6 py-3 md:py-4">Kategori</th><th className="px-4 md:px-6 py-3 md:py-4">Teknologi</th><th className="px-4 md:px-6 py-3 md:py-4 text-right">Aksi</th></tr>}
                        {activeMenu === 'experiences' && <tr><th className="px-4 md:px-6 py-3 md:py-4">Posisi/Gelar</th><th className="px-4 md:px-6 py-3 md:py-4">Instansi</th><th className="px-4 md:px-6 py-3 md:py-4">Waktu</th><th className="px-4 md:px-6 py-3 md:py-4 text-right">Aksi</th></tr>}
                        {activeMenu === 'certificates' && <tr><th className="px-4 md:px-6 py-3 md:py-4">Nama Sertifikat</th><th className="px-4 md:px-6 py-3 md:py-4">Penerbit</th><th className="px-4 md:px-6 py-3 md:py-4">Tahun</th><th className="px-4 md:px-6 py-3 md:py-4 text-right">Aksi</th></tr>}
                        {activeMenu === 'blogs' && <tr><th className="px-4 md:px-6 py-3 md:py-4">Judul Artikel</th><th className="px-4 md:px-6 py-3 md:py-4">Kategori</th><th className="px-4 md:px-6 py-3 md:py-4">Waktu Baca</th><th className="px-4 md:px-6 py-3 md:py-4 text-right">Aksi</th></tr>}
                        {activeMenu === 'gears' && <tr><th className="px-4 md:px-6 py-3 md:py-4">Nama Item</th><th className="px-4 md:px-6 py-3 md:py-4">Kategori Lab</th><th className="px-4 md:px-6 py-3 md:py-4 text-right">Aksi</th></tr>}
                      </thead>
                      <tbody>
                        {filteredData.length === 0 ? (
                          <tr><td colSpan={5} className="text-center py-12 text-gray-600 font-medium">Belum ada rekaman data di tabel {activeMenu}.</td></tr>
                        ) : (
                          filteredData.map((item: any) => (
                            <motion.tr
                              key={item.id}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="border-b border-white/5 hover:bg-white/5 transition-all group"
                            >
                              {/* Projects */}
                              {activeMenu === 'projects' && (
                                <>
                                  <td className="px-4 md:px-6 py-4 font-bold text-white flex items-center gap-3 md:gap-4">
                                    {item.image ? <img src={item.image} alt="cover" className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover border border-white/10" /> : <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-white/5 flex items-center justify-center"><ImageIcon size={16} className="text-gray-600" /></div>}
                                    {item.title}
                                  </td>
                                  <td className="px-4 md:px-6 py-4"><span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs">{item.category}</span></td>
                                  <td className="px-4 md:px-6 py-4 text-xs max-w-[120px] md:max-w-xs truncate">{Array.isArray(item.tech) ? item.tech.join(', ') : item.tech}</td>
                                </>
                              )}
                              {/* Experiences */}
                              {activeMenu === 'experiences' && (
                                <>
                                  <td className="px-4 md:px-6 py-4 font-bold text-white">{item.role} <span className="text-xs font-normal text-gray-500">({item.type})</span></td>
                                  <td className="px-4 md:px-6 py-4 text-gray-300">{item.company}</td>
                                  <td className="px-4 md:px-6 py-4 text-xs"><span className="bg-white/5 px-2 py-1 rounded border border-white/10">{item.date}</span></td>
                                </>
                              )}
                              {/* Certificates */}
                              {activeMenu === 'certificates' && (
                                <>
                                  <td className="px-4 md:px-6 py-4 font-bold text-white flex items-center gap-3 md:gap-4">
                                    {item.image ? <img src={item.image} alt="cover" className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover border border-white/10" /> : <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-xl">{item.icon || '📜'}</div>}
                                    {item.title}
                                  </td>
                                  <td className="px-4 md:px-6 py-4 text-emerald-400">{item.issuer}</td>
                                  <td className="px-4 md:px-6 py-4 text-xs text-gray-400">{item.date}</td>
                                </>
                              )}
                              {/* Blogs */}
                              {activeMenu === 'blogs' && (
                                <>
                                  <td className="px-4 md:px-6 py-4 font-bold text-white flex items-center gap-3 md:gap-4">
                                    {item.image ? <img src={item.image} alt="cover" className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover border border-white/10" /> : <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-white/5 flex items-center justify-center"><ImageIcon size={16} className="text-gray-600" /></div>}
                                    {item.title}
                                  </td>
                                  <td className="px-4 md:px-6 py-4 text-xs text-cyan-400">{item.category}</td>
                                  <td className="px-4 md:px-6 py-4 text-xs text-gray-500">{item.read_time}</td>
                                </>
                              )}
                              {/* Gears */}
                              {activeMenu === 'gears' && (
                                <>
                                  <td className="px-4 md:px-6 py-4 font-bold text-white">{item.name}</td>
                                  <td className="px-4 md:px-6 py-4 text-xs text-purple-400 uppercase tracking-widest">{item.category}</td>
                                </>
                              )}
                              <td className="px-4 md:px-6 py-4 text-right">
                                <div className="flex justify-end gap-2 md:gap-3">
                                  <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} onClick={() => openEditModal(activeMenu, item)} className="text-blue-400 hover:text-blue-300 transition-colors p-1.5 rounded-lg hover:bg-blue-400/10"><Edit3 size={16} /></motion.button>
                                  <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300 transition-colors p-1.5 rounded-lg hover:bg-red-400/10"><Trash2 size={16} /></motion.button>
                                </div>
                              </td>
                            </motion.tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </main>

      {/* MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900/90 backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider text-emerald-400">{formData.id ? '✏️ Edit Record Data' : '✨ Tambah Record Baru'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white p-1"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-sm">
                {/* Field-field sama persis */}
                {activeMenu === 'projects' && (
                  <>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Judul Proyek</label><input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Kategori</label><input type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} placeholder="Misal: Web App" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Teknologi (Pisahkan dgn koma)</label><input type="text" value={formData.tech || ''} onChange={e => setFormData({...formData, tech: e.target.value})} placeholder="Laravel, Next.js" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Link URL Demo</label><input type="text" value={formData.link || ''} onChange={e => setFormData({...formData, link: e.target.value})} placeholder="https://github.com/..." className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Deskripsi</label><textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none resize-none focus:border-emerald-500" /></div>
                    <div className="bg-black/40 border border-white/10 p-4 rounded-xl mt-2"><label className="block text-xs text-emerald-400 uppercase font-bold mb-2">Upload Cover File Proyek</label><input type="file" accept="image/*" onChange={e => setFormData({...formData, image: e.target.files?.[0]})} className="text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-500 file:text-black hover:file:bg-emerald-400" /></div>
                  </>
                )}
                {activeMenu === 'experiences' && (
                  <>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Nama Posisi</label><input type="text" value={formData.role || ''} onChange={e => setFormData({...formData, role: e.target.value})} placeholder="Contoh: S1 Teknik Komputer" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Nama Institusi</label><input type="text" value={formData.company || ''} onChange={e => setFormData({...formData, company: e.target.value})} placeholder="Contoh: UTDI" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="text-xs text-gray-400 uppercase font-bold">Tahun Waktu</label><input type="text" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} placeholder="2024 - Sekarang" required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                      <div><label className="text-xs text-gray-400 uppercase font-bold">Klasifikasi</label><select value={formData.type || 'Professional'} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500 h-[46px]"><option value="Education">Education</option><option value="Professional">Professional</option></select></div>
                    </div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Teknologi Terkait</label><input type="text" value={formData.tech || ''} onChange={e => setFormData({...formData, tech: e.target.value})} placeholder="C++, IoT" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-emerald-400 uppercase font-bold mb-1 block">Tugas (Tekan Enter tiap poin)</label><textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} rows={4} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                  </>
                )}
                {activeMenu === 'certificates' && (
                  <>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Nama Sertifikat</label><input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Penerbit (Issuer)</label><input type="text" value={formData.issuer || ''} onChange={e => setFormData({...formData, issuer: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="text-xs text-gray-400 uppercase font-bold">Tahun Terbit</label><input type="text" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                      <div><label className="text-xs text-gray-400 uppercase font-bold">Icon Emoji</label><input type="text" value={formData.icon || '📜'} onChange={e => setFormData({...formData, icon: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    </div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Deskripsi</label><textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none resize-none focus:border-emerald-500" /></div>
                    <div className="bg-black/40 border border-white/10 p-4 rounded-xl mt-2"><label className="block text-xs text-emerald-400 uppercase font-bold mb-2">Upload Gambar Sertifikat</label><input type="file" accept="image/*" onChange={e => setFormData({...formData, image: e.target.files?.[0]})} className="text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-500 file:text-black hover:file:bg-emerald-400" /></div>
                  </>
                )}
                {activeMenu === 'blogs' && (
                  <>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Judul Artikel</label><input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Kategori</label><input type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="text-xs text-gray-400 uppercase font-bold">Bulan Rilis</label><input type="text" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                      <div><label className="text-xs text-gray-400 uppercase font-bold">Waktu Baca</label><input type="text" value={formData.read_time || ''} onChange={e => setFormData({...formData, read_time: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    </div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Cuplikan Artikel</label><textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none resize-none focus:border-emerald-500" /></div>
                    <div className="bg-black/40 border border-white/10 p-4 rounded-xl mt-2"><label className="block text-xs text-emerald-400 uppercase font-bold mb-2">Upload Cover Artikel</label><input type="file" accept="image/*" onChange={e => setFormData({...formData, image: e.target.files?.[0]})} className="text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-500 file:text-black hover:file:bg-emerald-400" /></div>
                  </>
                )}
                {activeMenu === 'gears' && (
                  <>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Nama Perangkat</label><input type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Kategori Lab</label><input type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none focus:border-emerald-500" /></div>
                    <div><label className="text-xs text-gray-400 uppercase font-bold">Spesifikasi</label><textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white outline-none resize-none focus:border-emerald-500" /></div>
                  </>
                )}
                <div className="flex gap-4 mt-6">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/5 text-white hover:bg-white/10 transition-colors"><X size={16} /> Batal</button>
                  <button type="submit" disabled={isLoading} className="flex-1 py-3 rounded-xl font-bold bg-emerald-500 text-black hover:bg-emerald-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                    {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                    {isLoading ? 'Mengirim Data...' : '💾 Simpan Data'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}