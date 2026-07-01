"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Download, FileText, BrainCircuit, Smartphone } from "lucide-react";
import { useState } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const resumeCategories = [
  {
    id: "software",
    label: "Software Developer",
    icon: FileText,
    fileUrl: "/resumes/software-developer.pdf",
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    borderColor: "border-blue-400/20",
  },
  {
    id: "aiml",
    label: "AI / ML",
    icon: BrainCircuit,
    fileUrl: "/resumes/ai-ml.pdf",
    color: "text-violet-400",
    bgColor: "bg-violet-400/10",
    borderColor: "border-violet-400/20",
  },
  {
    id: "android",
    label: "Android Developer",
    icon: Smartphone,
    fileUrl: "/resumes/android-developer.pdf",
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    borderColor: "border-emerald-400/20",
  },
];

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [activeCategory, setActiveCategory] = useState(resumeCategories[0]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border/50 bg-muted/30">
                <h2 className="text-xl font-bold tracking-tight">Select Resume Profile</h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex flex-col sm:flex-row gap-2 p-4 bg-muted/10 border-b border-border/50">
                {resumeCategories.map((category) => {
                  const isActive = activeCategory.id === category.id;
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all border ${
                        isActive
                          ? `bg-card border-border shadow-md ${category.color}`
                          : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* Content Area (PDF Preview) */}
              <div className="flex-1 min-h-[400px] sm:min-h-[500px] bg-muted/20 relative p-4">
                <div className="absolute inset-4 rounded-xl border border-border/50 overflow-hidden bg-background shadow-inner">
                  <iframe
                    key={activeCategory.fileUrl} // Force re-render on tab change
                    src={`${activeCategory.fileUrl}#view=FitH`}
                    className="w-full h-full border-0"
                    title={`${activeCategory.label} Resume Preview`}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between p-4 border-t border-border/50 bg-card">
                <div className="text-sm text-muted-foreground">
                  Previewing: <span className={`font-semibold ${activeCategory.color}`}>{activeCategory.label}</span>
                </div>
                <a
                  href={activeCategory.fileUrl}
                  download
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-white shadow-lg transition-all hover:scale-105 active:scale-95 ${
                    activeCategory.id === "software"
                      ? "bg-blue-500 hover:bg-blue-600 shadow-blue-500/25"
                      : activeCategory.id === "aiml"
                      ? "bg-violet-500 hover:bg-violet-600 shadow-violet-500/25"
                      : "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/25"
                  }`}
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
