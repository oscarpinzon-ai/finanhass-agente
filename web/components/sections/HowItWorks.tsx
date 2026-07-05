"use client";

import { motion } from "framer-motion";
import { KeySquare, ClipboardCheck, CreditCard, MailCheck, type LucideIcon } from "lucide-react";
import { HOW_IT_WORKS } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  KeySquare,
  ClipboardCheck,
  CreditCard,
  MailCheck,
};

export function HowItWorks() {
  return (
    <section className="bg-gray-50 px-5 py-20 dark:bg-gray-900/40">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold text-ink dark:text-white sm:text-4xl">¿Cómo funciona?</h2>
          <p className="mt-3 text-lg text-ink-soft dark:text-gray-400">Cuatro pasos, cero complicaciones.</p>
        </motion.div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-8 hidden h-0.5 origin-left bg-brand-gradient lg:block"
          />
          {HOW_IT_WORKS.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.12 }}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow-lg">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="mt-4 text-xs font-bold uppercase tracking-widest text-brand">
                  Paso {item.step}
                </span>
                <h3 className="mt-1 text-lg font-bold text-ink dark:text-white">{item.title}</h3>
                <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-ink-soft dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
