"use client";

import { motion } from "framer-motion";
import { QuoteForm } from "@/components/forms/QuoteForm";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-radial px-5 pb-20 pt-16 sm:pt-24">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-brand-gradient opacity-[0.08] blur-3xl" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold leading-tight tracking-tight text-ink dark:text-white sm:text-5xl md:text-6xl"
        >
          Compra tu SOAT en{" "}
          <span className="bg-brand-gradient bg-clip-text text-transparent">menos de 2 minutos</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 space-y-1 text-lg text-ink-soft dark:text-gray-400"
        >
          <p>Seguro 100% digital.</p>
          <p>Válido en todo Colombia.</p>
          <p>Registro automático.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 w-full"
        >
          <QuoteForm />
        </motion.div>
      </div>
    </section>
  );
}
