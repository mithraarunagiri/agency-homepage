"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/lib/animations";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pb-20 pt-20 lg:px-8 lg:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl text-center">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-500"
        >
          Premium Digital Design Agency
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-display text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-7xl"
        >
          We Build High-Impact Digital Products That Grow Your Business
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
        >
          NovaForge combines strategic design, development excellence, and
          growth-focused execution to transform ideas into category-leading
          digital experiences.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="#contact">
            <Button className="w-full sm:w-auto">Book a Strategy Call</Button>
          </Link>
          <Link href="#portfolio">
            <Button variant="secondary" className="w-full sm:w-auto">
              View Our Work <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <motion.a
          href="#services"
          aria-label="Scroll to services"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 0.6, repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="mx-auto mt-16 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/70 bg-white/70 text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  );
}
