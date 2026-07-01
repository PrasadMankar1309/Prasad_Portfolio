"use client";

import { motion } from "framer-motion";
import { BookOpen, Code2, Cpu, Trophy, Zap } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";

const story = [
  {
    icon: Code2,
    title: "Software Engineer",
    description:
      "Software Engineer with hands-on experience building RESTful backend services, scalable application components, and enterprise-grade systems using Spring Boot, Node.js, Python, and MySQL. Delivered production software across logistics-adjacent, healthcare, and Agri-tech domains through internships and academic projects. Strong foundations in OOP, design patterns, SDLC, unit testing, and version control. Experienced in applying AI-assisted development tools (GitHub Copilot) to accelerate code generation, test creation, and documentation. Published IEEE researcher; NPTEL Certified in Java Programming.",
    color: "from-violet-500 to-indigo-600",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    icon: Cpu,
    title: "AI/ML Researcher & Builder",
    description:
      "Machine Learning Engineer with hands-on experience developing predictive models, NLP pipelines, and deep learning systems using Python, TensorFlow, and PyTorch. I build production AI solutions — from federated learning systems to RAG pipelines and LLM applications — that transform data into actionable intelligence.",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
  },
  {
    icon: Zap,
    title: "Mobile App Developer",
    description:
      "Cross-platform mobile developer with deep expertise in Flutter and React Native. I've shipped live apps to production — from AI-powered crop insurance platforms serving 500+ farmers to donor-matching apps with 70% engagement lifts — using Firebase, FCM, Google Maps API, and real-time databases.",
    color: "from-cyan-500 to-teal-600",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
  },
  {
    icon: BookOpen,
    title: "Published IEEE Researcher",
    description:
      "Published 3 research papers — 2 in IEEE Xplore 2025 (EEG depression classification, Lumpy Skin Disease detection) and 1 in IJRCIT 2024 (climate-based crop planning). Winner of the International AI Paper Award for applied ML research. R&D Cell Coordinator at SVCPET, mentoring junior researchers toward publication.",
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/20",
  },
  {
    icon: Trophy,
    title: "Hackathon Competitor",
    description:
      "Ranked Top 16 out of 200+ teams in a national-level AI & software engineering hackathon. Technical Workshop Facilitator for 50+ students. With 1.5+ years of professional internship experience across AI/ML, full-stack, and mobile development, I bring a rare combination of research depth and engineering execution.",
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          tag="About Me"
          title="The Story Behind the Code"
          subtitle="From a diploma student in Amravati to an IEEE-published researcher and full-stack AI/ML engineer — here's my journey."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14"
        >
          {story.map((item, index) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className={`relative p-6 glass rounded-2xl border ${item.borderColor} hover:shadow-xl transition-all duration-300 group ${index === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
              whileHover={{ y: -4 }}
            >
              {/* Glow on hover */}
              <div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${item.bgColor}`}
              />

              <div className="relative">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <item.icon className="w-5 h-5 text-white" />
                </div>

                <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 glass rounded-2xl border border-border/50 p-6 md:p-8"
        >
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">
            Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                degree: "B.Tech in Information Technology",
                institution: "St. Vincent Pallotti College of Engineering & Technology",
                location: "Nagpur, India",
                period: "Sep 2023 – Apr 2026",
                cgpa: "CGPA: 7.90/10",
                color: "from-violet-500 to-indigo-600",
              },
              {
                degree: "Diploma in Information Technology",
                institution: "Government Polytechnic College",
                location: "Amravati, India",
                period: "Nov 2020 – Jul 2023",
                cgpa: "80.26%",
                color: "from-emerald-500 to-teal-600",
              },
            ].map((edu) => (
              <div key={edu.degree} className="flex gap-4">
                <div
                  className={`w-1 rounded-full bg-gradient-to-b ${edu.color} flex-shrink-0`}
                />
                <div>
                  <p className="font-semibold text-sm">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {edu.location} · {edu.period}
                  </p>
                  <span className="inline-block mt-2 px-2.5 py-0.5 text-xs font-medium glass rounded-full border border-border/50">
                    {edu.cgpa}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
