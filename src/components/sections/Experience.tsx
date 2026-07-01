"use client";

import { motion } from "framer-motion";
import { ExternalLink, MapPin, Calendar } from "lucide-react";
import { GithubIcon } from "@/components/shared/Icons";
import { experience } from "@/lib/data";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          tag="Experience"
          title="Where I've Worked"
          subtitle="Professional internship experience spanning AI/ML engineering, full-stack development, and mobile applications."
        />

        <div className="mt-14 relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px timeline-line hidden sm:block" />

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 top-6 w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} hidden sm:flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-violet-500/20 z-10`}
                >
                  {exp.logo}
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -3 }}
                  className={`group glass border ${exp.borderColor} rounded-2xl p-6 transition-all duration-300 hover:shadow-xl`}
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`inline-block w-8 h-8 rounded-lg bg-gradient-to-br ${exp.color} sm:hidden flex items-center justify-center text-white font-bold text-xs`}
                        >
                          {exp.logo}
                        </span>
                        <h3 className="text-base font-bold">{exp.company}</h3>
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {exp.role}
                      </p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1 flex-shrink-0">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </div>
                      <span
                        className={`mt-1 px-2.5 py-0.5 text-xs font-medium rounded-full ${exp.bgColor} border ${exp.borderColor}`}
                      >
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2.5">
                    {exp.highlights.map((h, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${exp.color} mt-1.5 flex-shrink-0`}
                        />
                        <span
                          dangerouslySetInnerHTML={{
                            __html: h.replace(
                              /\*\*(.*?)\*\*/g,
                              '<strong class="text-foreground font-semibold">$1</strong>'
                            ),
                          }}
                        />
                      </motion.li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className="flex gap-3 mt-5 pt-5 border-t border-border/30">
                    {exp.githubUrl && exp.githubUrl !== "#" && (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    )}
                    {"liveUrl" in exp && exp.liveUrl && exp.liveUrl !== "#" && (
                      <a
                        href={exp.liveUrl as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live App
                      </a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
