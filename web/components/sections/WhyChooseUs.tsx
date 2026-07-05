"use client";

import { motion } from "framer-motion";
import { Timer, Mail, FileCheck2, ShieldCheck, BellRing, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { WHY_CHOOSE_US } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  Timer,
  Mail,
  FileCheck2,
  ShieldCheck,
  BellRing,
};

export function WhyChooseUs() {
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
          <h2 className="text-3xl font-extrabold text-ink dark:text-white sm:text-4xl">
            ¿Por qué elegir ColRed Seguros?
          </h2>
          <p className="mt-3 text-lg text-ink-soft dark:text-gray-400">
            La forma más rápida, segura y moderna de proteger tu vehículo.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Card className="h-full">
                  <motion.span
                    whileHover={{ rotate: -8, scale: 1.08 }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow"
                  >
                    <Icon className="h-6 w-6" />
                  </motion.span>
                  <h3 className="mt-4 text-lg font-bold text-ink dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-gray-400">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
