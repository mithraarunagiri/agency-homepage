"use client";

import { motion } from "framer-motion";
import { Code2, Gem, Megaphone, Palette } from "lucide-react";
import type { ServiceItem } from "@/types";

const iconMap = {
  Palette,
  Code2,
  Gem,
  Megaphone,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon];

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group rounded-2xl border border-white/30 bg-white/45 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/45"
    >
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/25 text-indigo-600 dark:text-indigo-300">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {service.description}
      </p>
      <div className="mt-5 h-1 w-0 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-300 group-hover:w-20" />
    </motion.article>
  );
}
