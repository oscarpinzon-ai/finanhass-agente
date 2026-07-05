"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Stethoscope,
  Accessibility,
  HeartHandshake,
  Ambulance,
  RotateCw,
  type LucideIcon,
} from "lucide-react";
import { COVERAGE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Stethoscope,
  Accessibility,
  HeartHandshake,
  Ambulance,
};

function CoverageCard({ item, index }: { item: (typeof COVERAGE)[number]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = ICONS[item.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-56 [perspective:1200px]"
    >
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-pressed={flipped}
        className="relative h-full w-full text-left focus-visible:outline-none"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="relative h-full w-full [transform-style:preserve-3d]"
        >
          <div
            className={cn(
              "absolute inset-0 flex flex-col justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card dark:border-gray-800 dark:bg-gray-900",
              "[backface-visibility:hidden]"
            )}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-ink dark:text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-ink-soft dark:text-gray-400">{item.summary}</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-brand">
              <RotateCw className="h-3.5 w-3.5" /> Ver cobertura
            </span>
          </div>

          <div
            className={cn(
              "absolute inset-0 flex flex-col justify-center rounded-3xl bg-brand-gradient p-6 text-white shadow-glow-lg",
              "[backface-visibility:hidden] [transform:rotateY(180deg)]"
            )}
          >
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-95">{item.detail}</p>
          </div>
        </motion.div>
      </button>
    </motion.div>
  );
}

export function Coverage() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold text-ink dark:text-white sm:text-4xl">Coberturas de tu SOAT</h2>
          <p className="mt-3 text-lg text-ink-soft dark:text-gray-400">
            Toca una tarjeta para conocer el detalle de cada cobertura.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COVERAGE.map((item, index) => (
            <CoverageCard key={item.title} item={item} index={index} />
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-gray-400">
          Valores en Salarios Mínimos Legales Diarios Vigentes (SMLDV), sujetos a la regulación de la
          Superintendencia Financiera de Colombia.
        </p>
      </div>
    </section>
  );
}
