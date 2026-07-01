"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const NAME_LETTERS = "Prasad Mankar".split("");

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"enter" | "fill" | "done">("enter");

  useEffect(() => {
    // Phase 1: start filling much sooner
    const enterTimer = setTimeout(() => setPhase("fill"), 600);

    return () => clearTimeout(enterTimer);
  }, []);

  useEffect(() => {
    if (phase !== "fill") return;

    // Fast progress — fills up very quickly
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setPhase("done"), 150);
          return 100;
        }
        return Math.min(p + Math.random() * 15 + 10, 100);
      });
    }, 25);

    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") {
      // Short pause before unmounting
      const t = setTimeout(() => setLoading(false), 200);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -20,
            filter: "blur(12px)",
            scale: 1.04,
          }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-background overflow-hidden"
        >
          {/* Background grid */}
          <div className="absolute inset-0 bg-grid opacity-40" />

          {/* Radial glow */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              background:
                "radial-gradient(ellipse 70% 70% at 50% 50%, hsl(262 83% 58% / 0.12) 0%, transparent 65%)",
            }}
          />

          {/* Outer pulsing ring */}
          <motion.div
            className="absolute w-64 h-64 rounded-full border border-violet-500/10"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.15, 1.05], opacity: [0, 0.5, 0.2] }}
            transition={{ duration: 0.8, delay: 0.05, ease: "easeOut" }}
          />
          <motion.div
            className="absolute w-48 h-48 rounded-full border border-violet-500/20"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.1, 1.0], opacity: [0, 0.6, 0.25] }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          />

          {/* Main content */}
          <div className="relative flex flex-col items-center gap-8 z-10">

            {/* Logo icon */}
            <motion.div
              initial={{ scale: 0, rotate: -200, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 140,
                damping: 18,
                delay: 0,
              }}
              className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-violet-500/50"
            >
              {/* Shimmer overlay */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/20 to-transparent"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: [0, 0.6, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
              />
              <span className="text-white font-bold text-3xl font-mono tracking-tight">PM</span>
            </motion.div>

            {/* Letter-by-letter name reveal */}
            <motion.div className="text-center">
              <div className="flex justify-center gap-[1px] overflow-hidden">
                {NAME_LETTERS.map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.15 + i * 0.02,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`text-2xl font-bold ${char === " " ? "w-2" : "gradient-text"}`}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.35 }}
                className="text-sm text-muted-foreground mt-2 tracking-widest uppercase font-mono"
              >
                Portfolio
              </motion.p>
            </motion.div>

            {/* Progress bar container */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
              className="w-60 h-[2px] bg-border/50 rounded-full overflow-hidden origin-left"
            >
              <motion.div
                className="h-full loading-bar rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </motion.div>

            {/* Percentage */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.3 }}
              className="text-xs text-muted-foreground font-mono tabular-nums -mt-4"
            >
              {Math.min(Math.round(progress), 100)}%
            </motion.span>

          </div>

          {/* Bottom decorative line */}
          <motion.div
            className="absolute bottom-10 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.3 }}
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-violet-500/40" />
            <span className="text-[10px] text-muted-foreground font-mono tracking-widest uppercase">
              AI · ML · Mobile
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-violet-500/40" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
