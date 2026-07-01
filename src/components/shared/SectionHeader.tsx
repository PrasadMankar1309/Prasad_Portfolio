"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  tag,
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={cn("flex items-center gap-2 mb-3", align === "center" && "justify-center")}
      >
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-violet-500" />
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
          {tag}
        </span>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-violet-500" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={cn(
          "text-muted-foreground text-base sm:text-lg mt-4 leading-relaxed",
          align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"
        )}
      >
        {subtitle}
      </motion.p>
    </div>
  );
}
