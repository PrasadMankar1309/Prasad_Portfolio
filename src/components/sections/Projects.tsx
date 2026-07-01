"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Zap } from "lucide-react";
import { GithubIcon } from "@/components/shared/Icons";
import { projects } from "@/lib/data";
import { SectionHeader } from "@/components/shared/SectionHeader";

const categories = ["All", "AI/ML · Mobile", "Full-Stack", "AI/ML", "Research · AI/ML", "Mobile"];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -4 }}
      className="group glass border border-border/50 hover:border-violet-500/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10 flex flex-col"
    >
      {/* Top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${project.color}`} />

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span
              className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full mb-2 ${project.color} bg-gradient-to-r text-transparent bg-clip-text border border-violet-500/20`}
              style={{ WebkitBackgroundClip: "text" }}
            >
              {project.category}
            </span>
            <h3 className="text-sm font-bold leading-snug">{project.title}</h3>
          </div>
          {project.featured && (
            <span className="flex-shrink-0 flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full">
              <Zap className="w-2.5 h-2.5" />
              Featured
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Impact badge */}
        <div className="mb-4 px-3 py-2 rounded-xl bg-gradient-to-r from-violet-500/5 to-indigo-500/5 border border-violet-500/10">
          <p className="text-[10px] font-semibold text-violet-400 uppercase tracking-wider mb-0.5">
            Impact
          </p>
          <p className="text-xs text-muted-foreground">{project.impact}</p>
        </div>

        {/* Expand section */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-4"
            >
              <div className="space-y-3 pt-1">
                <div>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Problem
                  </p>
                  <p className="text-xs text-muted-foreground">{project.problem}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Solution
                  </p>
                  <p className="text-xs text-muted-foreground">{project.solution}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-[10px] font-mono glass border border-border/50 rounded-md text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border/30">
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              Code
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live
            </a>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {expanded ? (
              <>Less <ChevronUp className="w-3 h-3" /></>
            ) : (
              <>Details <ChevronDown className="w-3 h-3" /></>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter || p.category.includes(filter.split(" ·")[0]));

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 50%, hsl(262 83% 58% / 0.05) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          tag="Projects"
          title="What I've Built"
          subtitle="9 production-ready projects across AI/ML, full-stack web, and cross-platform mobile — each solving real-world problems."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-12 mb-10">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                filter === cat
                  ? "bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-md shadow-violet-500/25"
                  : "glass border border-border/50 text-muted-foreground hover:text-foreground"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/PrasadMankar1309"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass border border-border/50 hover:border-violet-500/40 rounded-xl text-sm font-medium transition-all hover:shadow-lg hover:shadow-violet-500/10"
          >
            <GithubIcon className="w-4 h-4" />
            View All Projects on GitHub
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
