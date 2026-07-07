"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// --- UTILITIES ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- MAGNETIC WRAPPER (sama seperti sebelumnya) ---
const Magnetic = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const position = { x: useMotionValue(0), y: useMotionValue(0) };

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    position.x.set(middleX * 0.15);
    position.y.set(middleY * 0.15);
  };

  const reset = () => {
    position.x.set(0);
    position.y.set(0);
  };

  const { x, y } = position;
  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: xSpring, y: ySpring }}
    >
      {children}
    </motion.div>
  );
};

// --- ICONS ---
const MenuIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="relative z-50"
  >
    <motion.path
      d="M4 8H20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      animate={isOpen ? { d: "M6 18L18 6", rotate: 0 } : { d: "M4 8H20", rotate: 0 }}
    />
    <motion.path
      d="M4 16H20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      animate={isOpen ? { d: "M6 6L18 18", rotate: 0 } : { d: "M4 16H20", rotate: 0 }}
    />
  </svg>
);

// --- NAVBAR UTAMA ---
export default function Navbar() {
  // ---------- HOOKS (selalu dipanggil, urutan tetap) ----------
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const pathname = usePathname();

  // Admin check – di sini hanya kita simpan variabel, bukan return
  const isAdmin = pathname.startsWith("/admin");

  // Scroll Intelligence
  useMotionValueEvent(scrollY, "change", (latest) => {
    // Jika admin, abaikan semua efek scroll (agar tidak sia-sia)
    if (isAdmin) return;

    const diff = latest - lastScrollY.current;
    if (Math.abs(diff) > 5) {
      setHidden(diff > 0 && latest > 100);
    }
    setScrolled(latest > 50);
    lastScrollY.current = latest;
  });

  // Hash Detection
  useEffect(() => {
    // Jika admin, tidak perlu deteksi hash
    if (isAdmin) return;

    setActiveHash(window.location.hash);
    const handleHashChange = () => setActiveHash(window.location.hash);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [isAdmin]);

  // ---------- NAVIGASI ----------
  const navLinks = [
    { name: "Beranda", path: "/", hash: "" },
    { name: "Projects", path: "/projects", hash: "" },
    { name: "Experience", path: "/experience", hash: "" },
    { name: "Gear", path: "/gear", hash: "" },
    { name: "Certs", path: "/certificates", hash: "" },
    { name: "Insights", path: "/blog", hash: "" },
    { name: "Contact", path: "/contact", hash: "" },
  ];

  const checkIsActive = (link: { path: string; hash: string }) => {
    if (link.hash) return pathname === "/" && activeHash === link.hash;
    if (link.path === "/") return pathname === "/" && activeHash === "";
    return pathname === link.path;
  };

  // ---------- RENDER ----------
  // Setelah semua hook, baru kita bisa kembalikan null jika di admin
  if (isAdmin) return null;

  return (
    <>
      {/* --- DESKTOP NAV --- */}
      <motion.nav
        variants={{
          visible: { y: 0, transition: { duration: 0.3, ease: "easeInOut" } },
          hidden: { y: -100, transition: { duration: 0.3, ease: "easeInOut" } },
        }}
        animate={hidden ? "hidden" : "visible"}
        className={cn(
          "fixed top-0 inset-x-0 z-50 flex justify-center py-4 px-4 transition-all duration-300",
          scrolled ? "py-4" : "py-6"
        )}
      >
        <div
          className={cn(
            "relative flex items-center justify-between w-full max-w-5xl rounded-full border transition-all duration-300 px-6 py-3",
            scrolled
              ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              : "bg-transparent border-transparent"
          )}
        >
          {scrolled && (
            <div className="absolute inset-0 opacity-[0.03] rounded-full pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          )}

          <Link href="/" onClick={() => setActiveHash("")} className="relative z-10 group">
            <span className="text-xl font-black tracking-tighter text-white flex items-center gap-1">
              NR
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="text-emerald-500"
              >
                ✦
              </motion.span>
            </span>
          </Link>

          <ul className="hidden md:flex gap-1 relative z-10">
            {navLinks.map((link) => {
              const isActive = checkIsActive(link);
              const isHovered = hoveredPath === link.name;
              return (
                <Magnetic key={link.name}>
                  <Link
                    href={link.path}
                    onClick={() => (link.hash ? setActiveHash(link.hash) : setActiveHash(""))}
                    onMouseEnter={() => setHoveredPath(link.name)}
                    onMouseLeave={() => setHoveredPath(null)}
                    className="relative px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:text-white"
                  >
                    {(isActive || isHovered) && (
                      <motion.div
                        layoutId="nav-pill"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        className={cn(
                          "absolute inset-0 rounded-full -z-10",
                          isActive ? "bg-emerald-500/20" : "bg-white/5"
                        )}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="active-dot"
                        className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                      />
                    )}
                    <span className={cn("relative z-10", isActive ? "text-emerald-400" : "")}>
                      {link.name}
                    </span>
                  </Link>
                </Magnetic>
              );
            })}
          </ul>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative z-50 p-2 text-white/90 hover:text-white"
          >
            <MenuIcon isOpen={isOpen} />
          </motion.button>
        </div>
      </motion.nav>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.2 } }}
            className="fixed inset-0 z-40 bg-[#050505] flex flex-col justify-center px-8 md:hidden"
          >
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-20%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="flex flex-col gap-6 relative z-10">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                Navigation
              </span>
              {navLinks.map((link, idx) => {
                const isActive = checkIsActive(link);
                return (
                  <motion.div
                    key={idx}
                    custom={idx}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 50, opacity: 0 }}
                    transition={{
                      delay: 0.1 * idx,
                      type: "spring",
                      stiffness: 100,
                      damping: 20,
                    }}
                  >
                    <Link
                      href={link.path}
                      onClick={() => {
                        if (link.hash) setActiveHash(link.hash);
                        else setActiveHash("");
                        setIsOpen(false);
                      }}
                      className="group flex items-center gap-4"
                    >
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full transition-all duration-300 group-hover:scale-150",
                          isActive
                            ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]"
                            : "bg-gray-800 group-hover:bg-emerald-400/50"
                        )}
                      />
                      <span
                        className={cn(
                          "text-4xl sm:text-5xl font-bold tracking-tighter transition-all duration-300 group-hover:translate-x-2",
                          isActive ? "text-white" : "text-gray-500 group-hover:text-gray-200"
                        )}
                      >
                        {link.name}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 left-8 right-8 pt-8 border-t border-white/10 flex justify-between items-center"
            >
              <div className="flex flex-col">
                <span className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                  Contact
                </span>
                <span className="text-white text-sm">nolan.fortino.ramadhany@gmail.com</span>
              </div>
              <div className="flex gap-4">{/* social icons */}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}