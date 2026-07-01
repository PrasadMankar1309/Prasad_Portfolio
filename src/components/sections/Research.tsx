"use client";

import { motion } from "framer-motion";
import { ExternalLink, BookOpen, Award, Trophy, Star } from "lucide-react";
import { research, achievements } from "@/lib/data";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Research() {
  return (
    <section id="research" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 80% 50%, hsl(262 83% 58% / 0.07) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          tag="Research & Achievements"
          title="Published & Recognized"
          subtitle="IEEE-published researcher with international recognition, combining rigorous research with practical AI/ML applications."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {research.map((paper, index) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group glass border ${paper.borderColor} rounded-2xl p-6 transition-all duration-300 hover:shadow-xl flex flex-col`}
            >
              {/* Icon + journal */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${paper.color} flex items-center justify-center text-xl shadow-lg`}
                >
                  {paper.icon}
                </div>
                <div className="text-right">
                  <div
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r ${paper.color} text-white`}
                  >
                    <BookOpen className="w-3 h-3" />
                    {paper.journal}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {paper.year} · {paper.type}
                  </p>
                </div>
              </div>

              <h3 className="text-sm font-bold leading-snug mb-3">{paper.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-4">
                {paper.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {paper.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[10px] font-mono glass border border-border/40 rounded-md text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Impact */}
              <div className="pt-3 border-t border-border/30 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {paper.impact}
                </div>
                <a
                  href={paper.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View Paper
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-lg font-bold text-center mb-8 flex items-center justify-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            Achievements & Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className={`glass border border-border/50 rounded-xl p-4 flex items-start gap-4 transition-all hover:border-violet-500/30 ${item.bgColor}`}
              >
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-semibold">{item.title}</p>
                  </div>
                  <p className="text-xs text-muted-foreground leading-snug">
                    {item.description}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1.5 font-mono">
                    {item.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recommendation highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 glass border border-violet-500/20 rounded-2xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-br from-violet-500/10 to-transparent pointer-events-none" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                NLA
              </div>
              <div>
                <p className="font-semibold text-sm">Suman Sengupta</p>
                <p className="text-xs text-muted-foreground">
                  Director, Northern Light Analytics Private Limited
                </p>
              </div>
            </div>
            <blockquote className="text-sm text-muted-foreground leading-relaxed italic">
              &ldquo;Prasad possesses a strong foundation in software development and has shown considerable promise in AI and Machine Learning technologies. He is quick to grasp new concepts, eager to learn emerging technologies, and capable of applying his knowledge effectively to real-world problems. What distinguishes Prasad most is his character — sincere, hardworking, dependable, and highly professional.&rdquo;
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
