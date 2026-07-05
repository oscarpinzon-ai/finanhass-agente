"use client";

import { motion } from "framer-motion";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ } from "@/lib/constants";

export function FAQSection() {
  return (
    <section className="bg-gray-50 px-5 py-20 dark:bg-gray-900/40">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold text-ink dark:text-white sm:text-4xl">Preguntas frecuentes</h2>
          <p className="mt-3 text-lg text-ink-soft dark:text-gray-400">
            Todo lo que necesitas saber antes de comprar tu SOAT.
          </p>
        </motion.div>

        <div className="mt-12">
          <Accordion items={FAQ} />
        </div>
      </div>
    </section>
  );
}
