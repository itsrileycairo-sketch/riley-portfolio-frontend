"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

// ===================== TYPEWRITER (AUTO SCROLL & NO LOOP) =====================
const TypewriterText = ({
  text,
  containerRef,
  onComplete,
}: {
  text: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onComplete?: () => void;
}) => {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    indexRef.current = 0;
    setDone(false);

    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed((prev) => prev + text[indexRef.current]);
        indexRef.current++;
        // Auto-scroll mengikuti teks
        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      } else {
        clearInterval(interval);
        setDone(true);
        onComplete?.();
      }
    }, 10);

    return () => clearInterval(interval);
  }, [text, containerRef, onComplete]);

  return (
    <span>
      {displayed}
      {!done && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="inline-block w-[2px] h-4 bg-emerald-400 ml-0.5 align-middle"
        />
      )}
    </span>
  );
};

// ===================== QUICK REPLIES =====================
const QUICK_REPLIES = [
  "Apa keahlian utama Kak Riley?",
  "Pengalaman IoT apa saja?",
  "Tech stack yang dipakai?",
  "Kontak untuk kolaborasi?",
];

// ===================== TIPE PESAN =====================
interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
}

// ===================== MAIN COMPONENT =====================
export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);

  // Drag state
  const [dragging, setDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragStart = useRef({ x: 0, y: 0 });
  
  // Refs
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isAtBottom = useRef(true);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Tombol 3D tilt
  const buttonX = useMotionValue(0);
  const buttonY = useMotionValue(0);
  const rotateX = useSpring(useTransform(buttonY, [-100, 100], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(buttonX, [-100, 100], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  // ===================== SCROLL =====================
  const scrollToBottom = useCallback(() => {
    const container = chatContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, []);

  const checkScrollPosition = useCallback(() => {
    const container = chatContainerRef.current;
    if (!container) return;
    const threshold = 40;
    const bottom =
      container.scrollHeight - container.scrollTop - container.clientHeight < threshold;
    isAtBottom.current = bottom;
    setShowScrollBtn(!bottom);
  }, []);

  useEffect(() => {
    if (isAtBottom.current) {
      scrollToBottom();
    } else {
      if (conversation.length > 0) {
        const lastMsg = conversation[conversation.length - 1];
        if (lastMsg.role === "ai") {
          setUnreadCount((prev) => prev + 1);
        }
      }
    }
    checkScrollPosition();
  }, [conversation, isLoading, isOpen, scrollToBottom, checkScrollPosition]);

  const handleScroll = () => {
    checkScrollPosition();
    if (isAtBottom.current) setUnreadCount(0);
  };

  const handleScrollToBottom = () => {
    scrollToBottom();
    setShowScrollBtn(false);
    setUnreadCount(0);
  };

  // ===================== KIRIM PESAN DIRECT KE GEMINI =====================
  const sendMessage = async (text?: string) => {
    const msg = text || message;
    if (!msg.trim() || isLoading) return;

    const userMsg = msg;
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: userMsg,
    };
    setConversation((prev) => [...prev, userMessage]);
    setMessage("");
    setIsLoading(true);
    setUnreadCount(0);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;
try {
      // KITA KEMBALI KE JALUR BENAR: Nembak ke Backend Laravel Kakak!
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMsg }),
      signal: controller.signal,
    });

      const data = await res.json();
      
      // Ambil balasan dari Laravel
      const reply = data.reply || "Maaf, sistem AI di backend sedang tidur nih.";

      const aiId = Date.now().toString();
      const aiMessage: Message = {
        id: aiId,
        role: "ai",
        text: reply,
      };
      setConversation((prev) => [...prev, aiMessage]);
      setTypingMessageId(aiId);
      
    } catch (error: any) {
      if (error.name !== "AbortError") {
        const errorMessage: Message = {
          id: Date.now().toString(),
          role: "ai",
          text: `Waduh, gagal terhubung ke Backend Laravel: ${error.message}`,
        };
        setConversation((prev) => [...prev, errorMessage]);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
      inputRef.current?.focus();
    }
  };

  // ===================== CLEAR CHAT (YANG SEMPAT HILANG) =====================
  const clearChat = () => {
    setConversation([]);
    setUnreadCount(0);
    setTypingMessageId(null);
  };

  // ===================== DRAG =====================
  const handleDragStart = (e: React.PointerEvent) => {
    if (
      (e.target as HTMLElement).tagName === "BUTTON" ||
      (e.target as HTMLElement).closest("button")
    )
      return;
    setDragging(true);
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handleDragEnd = () => {
    setDragging(false);
  };

  // ===================== RENDER =====================
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, y: 20, filter: "blur(4px)" }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{ x: position.x, y: position.y }}
            className="mb-4 w-80 md:w-96 h-[500px] bg-[#0a0a0f]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden origin-bottom-right relative"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-900/10 via-transparent to-cyan-900/10 animate-pulse" />
            <div className="absolute inset-0 -z-10 bg-[url('/grid.svg')] opacity-5" />

            {/* Header */}
            <div
              onPointerDown={handleDragStart}
              onPointerMove={handleDragMove}
              onPointerUp={handleDragEnd}
              className="bg-emerald-500/20 border-b border-emerald-500/30 p-4 flex justify-between items-center cursor-grab active:cursor-grabbing select-none"
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
                />
                <h3 className="font-bold text-emerald-400 text-sm">
                  AI Assistant Riley
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={clearChat}
                  className="text-gray-400 hover:text-white text-xs bg-white/5 px-2 py-1 rounded transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setUnreadCount(0);
                  }}
                  className="text-gray-400 hover:text-white text-xl leading-none transition-colors"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Area chat */}
            <div
              ref={chatContainerRef}
              onScroll={handleScroll}
              className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 text-sm custom-scrollbar relative"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 text-gray-200 p-3 rounded-xl rounded-tl-none self-start max-w-[85%] leading-relaxed backdrop-blur-sm border border-white/5"
              >
                Halo! Aku asisten AI buat portofolio Nolan Fortino Ramadhany
                (Riley). Tanyakan apapun tentang keahlian Full Stack, IoT, atau
                kolaborasi! 🚀
              </motion.div>

              <AnimatePresence>
                {conversation.map((msg) => {
                  const isTyping = msg.id === typingMessageId;
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                      }}
                      className={`p-3 rounded-xl max-w-[85%] whitespace-pre-wrap leading-relaxed ${
                        msg.role === "user"
                          ? "bg-emerald-600 text-white self-end rounded-tr-none shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                          : "bg-white/5 text-gray-200 self-start rounded-tl-none border border-white/5 backdrop-blur-sm"
                      }`}
                    >
                      {isTyping ? (
                        <TypewriterText
                          text={msg.text}
                          containerRef={chatContainerRef}
                          onComplete={() => setTypingMessageId(null)}
                        />
                      ) : (
                        msg.text
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 self-start px-4 py-2 rounded-xl flex items-center gap-2"
                >
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                  <span className="text-xs text-gray-400">Thinking...</span>
                </motion.div>
              )}

              <div ref={bottomRef} />

              {showScrollBtn && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={handleScrollToBottom}
                  className="absolute bottom-4 right-4 bg-emerald-500 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg z-10 hover:bg-emerald-400 transition-colors"
                >
                  ↓
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </motion.button>
              )}
            </div>

            {/* Quick replies */}
            <div className="px-3 py-2 flex gap-2 overflow-x-auto custom-scrollbar border-t border-white/5">
              {QUICK_REPLIES.map((q, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(q)}
                  className="whitespace-nowrap text-xs bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 text-gray-300 px-3 py-1.5 rounded-full transition-all"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-white/10 flex gap-2 bg-[#050508]"
            >
              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ketik pesan..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 text-sm transition-colors focus:shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                autoFocus
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isLoading}
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-lg font-bold disabled:opacity-50 transition-colors shadow-[0_0_10px_rgba(16,185,129,0.3)] flex items-center justify-center"
              >
                ➤
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tombol utama */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) {
            setPosition({ x: 0, y: 0 });
            setUnreadCount(0);
          }
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          buttonX.set(e.clientX - rect.left - rect.width / 2);
          buttonY.set(e.clientY - rect.top - rect.height / 2);
        }}
        onMouseLeave={() => {
          buttonX.set(0);
          buttonY.set(0);
        }}
        style={{ rotateX, rotateY }}
        className="relative w-16 h-16 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20" />
        <motion.span
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="text-2xl"
        >
          🤖
        </motion.span>
        {[...Array(6)].map((_, i) => {
          const top = (50 + 45 * Math.sin((i * Math.PI) / 3)).toFixed(2);
          const left = (50 + 45 * Math.cos((i * Math.PI) / 3)).toFixed(2);
          return (
            <motion.span
              key={i}
              className="absolute w-1.5 h-1.5 bg-emerald-300 rounded-full"
              style={{ top: `${top}%`, left: `${left}%` }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          );
        })}
        {!isOpen && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow">
            {unreadCount}
          </span>
        )}
      </motion.button>
    </div>
  );
}