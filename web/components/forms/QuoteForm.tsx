"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw, ShieldCheck, Lock, BadgeCheck, Zap, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { quoteSchema, type QuoteFormInput, type QuoteFormValues } from "@/lib/validations/quote";
import { getMockQuote, type QuoteResultData } from "@/lib/mock-quote";
import { formatCOP } from "@/lib/utils";
import { TRUST_INDICATORS } from "@/lib/constants";

const TRUST_ICONS = [ShieldCheck, Lock, BadgeCheck, Zap];

type Status = "idle" | "loading" | "success";

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<QuoteResultData | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, touchedFields, isValid },
  } = useForm<QuoteFormInput, unknown, QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    mode: "onChange",
    defaultValues: { plate: "", document: "" },
  });

  const plateValue = watch("plate");
  const documentValue = watch("document");

  async function onSubmit(data: QuoteFormValues) {
    setStatus("loading");
    const quote = await getMockQuote(data.plate);
    setResult(quote);
    setStatus("success");
  }

  function handleReset() {
    setResult(null);
    setStatus("idle");
    reset();
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <AnimatePresence mode="wait">
        {status !== "success" ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-3xl border border-gray-100 bg-white/90 p-6 shadow-card backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80 sm:p-8"
          >
            <div className="flex flex-col gap-4">
              <Input
                label="Placa del vehículo"
                maxLength={6}
                autoComplete="off"
                className="uppercase tracking-[0.2em]"
                error={touchedFields.plate ? errors.plate?.message : undefined}
                isValid={Boolean(touchedFields.plate && !errors.plate && plateValue)}
                disabled={status === "loading"}
                {...register("plate")}
              />
              <Input
                label="Número de documento"
                inputMode="numeric"
                maxLength={10}
                autoComplete="off"
                error={touchedFields.document ? errors.document?.message : undefined}
                isValid={Boolean(touchedFields.document && !errors.document && documentValue)}
                disabled={status === "loading"}
                {...register("document")}
              />
            </div>

            <Button type="submit" size="lg" isLoading={status === "loading"} disabled={!isValid} className="mt-6 w-full">
              Cotizar Ahora
              <ArrowRight className="h-5 w-5" />
            </Button>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {TRUST_INDICATORS.map((item, index) => {
                const Icon = TRUST_ICONS[index];
                return (
                  <span
                    key={item.label}
                    className="flex items-center gap-1.5 text-sm font-medium text-ink-soft dark:text-gray-400"
                  >
                    <Icon className="h-4 w-4 text-brand" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="rounded-3xl border border-brand/30 bg-white p-8 text-center shadow-glow-lg dark:bg-gray-900"
          >
            <div className="mx-auto flex h-16 w-16 animate-check-pop items-center justify-center rounded-full bg-brand/15">
              <CheckCircle2 className="h-9 w-9 text-brand" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-ink dark:text-white">¡Tu SOAT está listo!</h3>
            <p className="mt-1 text-ink-soft dark:text-gray-400">
              {result?.category} · Placa {result?.plate}
            </p>
            <p className="mt-6 text-4xl font-extrabold text-brand-dark dark:text-brand-light">
              {result ? formatCOP(result.price) : ""}
            </p>
            <p className="mt-1 text-sm text-ink-soft dark:text-gray-400">Vigente hasta el {result?.validUntil}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="flex-1">
                Continuar con el pago
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="secondary" size="lg" type="button" onClick={handleReset} className="flex-1">
                <RotateCcw className="h-4 w-4" />
                Cotizar otro
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
