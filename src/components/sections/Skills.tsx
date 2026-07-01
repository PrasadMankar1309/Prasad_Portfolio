"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/lib/data";
import { SectionHeader } from "@/components/shared/SectionHeader";

const categories = Object.keys(skills);

export function Skills() {
  const [active, setActive] = useState(categories[0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, hsl(262 83% 58% / 0.06) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          tag="Skills"
          title="My Technical Arsenal"
          subtitle="Spanning full-stack engineering, AI/ML research, and cross-platform mobile development."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-12 mb-10">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${
                active === cat
                  ? "bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                  : "glass border border-border/50 text-muted-foreground hover:text-foreground hover:border-violet-500/30"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
          >
            {skills[active].map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.03 }}
                className="group glass border border-border/50 hover:border-violet-500/40 rounded-xl p-4 flex flex-col items-center gap-2 cursor-default transition-all hover:shadow-lg hover:shadow-violet-500/10"
              >
                {/* Skill level ring */}
                <div className="relative w-12 h-12">
                  <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-border"
                    />
                    <motion.circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="url(#skillGrad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 20}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
                      animate={{
                        strokeDashoffset:
                          2 * Math.PI * 20 * (1 - skill.level / 100),
                      }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                    <defs>
                      <linearGradient id="skillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#38bdf8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-muted-foreground">
                      {skill.level}%
                    </span>
                  </div>
                </div>
                <span className="text-xs font-medium text-center leading-tight">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Tech marquee */}
        <div className="mt-16 overflow-hidden">
          <p className="text-center text-xs text-muted-foreground mb-4 uppercase tracking-widest">
            Also working with
          </p>
          <div className="flex gap-3 animate-marquee whitespace-nowrap">
            {[
              "NumPy", "Pandas", "Matplotlib", "Seaborn", "Power BI",
              "Keras", "Hugging Face", "FastAPI", "Flask", "Expo",
              "Xcode", "SQLAlchemy", "Prisma", "Redis", "R", "SQL",
              "NumPy", "Pandas", "Matplotlib", "Seaborn", "Power BI",
              "Keras", "Hugging Face", "FastAPI", "Flask", "Expo",
            ].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="inline-flex items-center px-3 py-1.5 glass border border-border/30 rounded-lg text-xs text-muted-foreground font-mono flex-shrink-0"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
