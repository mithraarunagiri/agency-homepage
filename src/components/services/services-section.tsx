"use client";

import { motion } from "framer-motion";
import { services } from "@/data/site-data";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { ServiceCard } from "./service-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ServicesSection() {
  return (
    <section id="services" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="Strategic services designed for measurable outcomes"
          description="From user research to launch, we deliver end-to-end experiences that blend aesthetics, function, and growth."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={fadeUp}>
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
