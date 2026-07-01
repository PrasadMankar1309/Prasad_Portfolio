"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personal, typewriterWords, stats } from "@/lib/data";
import { Mail, ArrowRight, Download, ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/Icons";
import { ResumeModal } from "@/components/ui/ResumeModal";

const techFloaters = [
  { label: "Python", color: "#3B82F6", x: "8%", y: "20%", delay: 0 },
  { label: "Flutter", color: "#06B6D4", x: "88%", y: "15%", delay: 0.2 },
  { label: "TensorFlow", color: "#F59E0B", x: "5%", y: "65%", delay: 0.4 },
  { label: "React", color: "#38BDF8", x: "85%", y: "60%", delay: 0.6 },
  { label: "Node.js", color: "#22C55E", x: "15%", y: "85%", delay: 0.8 },
  { label: "Docker", color: "#3B82F6", x: "78%", y: "82%", delay: 1.0 },
  { label: "Firebase", color: "#F97316", x: "50%", y: "8%", delay: 0.3 },
  { label: "Java", color: "#EF4444", x: "92%", y: "40%", delay: 0.5 },
];

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((b) => !b), 530);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1800);
      return;
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const timeout = setTimeout(
      () => setSubIndex((s) => s + (deleting ? -1 : 1)),
      deleting ? 60 : 100
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, words]);

  return (
    <span className="gradient-text">
      {words[index].substring(0, subIndex)}
      <span
        className="ml-0.5"
        style={{ opacity: blink ? 1 : 0, transition: "opacity 0.1s" }}
      >
        |
      </span>
    </span>
  );
}

export function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 70% at 50% 0%, hsl(262 83% 58% / 0.12) 0%, transparent 60%)",
        }}
      />

      {/* Animated orbs */}
      <div
        className="hero-orb w-96 h-96 opacity-30 dark:opacity-20"
        style={{
          background: "radial-gradient(circle, #7c3aed, transparent)",
          top: "10%",
          left: "-5%",
          animationDelay: "0s",
        }}
      />
      <div
        className="hero-orb w-80 h-80 opacity-20 dark:opacity-15"
        style={{
          background: "radial-gradient(circle, #2563eb, transparent)",
          top: "30%",
          right: "-5%",
          animationDelay: "3s",
        }}
      />
      <div
        className="hero-orb w-72 h-72 opacity-15 dark:opacity-10"
        style={{
          background: "radial-gradient(circle, #06b6d4, transparent)",
          bottom: "10%",
          left: "20%",
          animationDelay: "1.5s",
        }}
      />

      {/* Floating tech badges */}
      {techFloaters.map((tech) => (
        <motion.div
          key={tech.label}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: tech.delay + 1.2, duration: 0.5, type: "spring" }}
          className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-xs font-medium border border-border/50 shadow-lg"
          style={{ left: tech.x, top: tech.y }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: tech.delay,
            }}
            className="flex items-center gap-1.5"
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: tech.color }}
            />
            {tech.label}
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs font-medium border border-violet-500/20 text-violet-400">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Available for Opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
        >
          Prasad{" "}
          <span className="gradient-text text-glow">Mankar</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 h-10"
        >
          <Typewriter words={typewriterWords} />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {personal.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 px-6 py-3 font-semibold bg-gradient-to-r from-violet-500 to-indigo-600 text-white rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </motion.a>

          <motion.button
            onClick={() => setIsResumeModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 font-semibold glass border border-border/60 rounded-xl hover:border-violet-500/40 hover:bg-violet-500/5 transition-all cursor-pointer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download className="w-4 h-4" /> Resume
          </motion.button>

          <motion.a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-2 px-6 py-3 font-semibold glass border border-border/60 rounded-xl hover:border-violet-500/40 hover:bg-violet-500/5 transition-all"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail className="w-4 h-4" /> Contact
          </motion.a>
        </motion.div>

        {/* Socials */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-3 mb-16"
        >
          {[
            { icon: GithubIcon, href: personal.github, label: "GitHub" },
            { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 glass rounded-xl flex items-center justify-center border border-border/50 text-muted-foreground hover:text-foreground hover:border-violet-500/50 hover:bg-violet-500/10 transition-all"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-4 h-4" />
            </motion.a>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-xl px-4 py-3 border border-border/50"
            >
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />
    </section>
  );
}
