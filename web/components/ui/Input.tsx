"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isValid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, isValid, className, id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            placeholder=" "
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={cn(
              "peer w-full rounded-2xl border-2 bg-white/90 px-4 pt-6 pb-2 text-lg font-medium text-ink outline-none transition-all duration-200",
              "dark:bg-gray-900/60 dark:text-white",
              "placeholder-transparent",
              error
                ? "border-red-400 focus:border-red-500 focus:shadow-[0_0_0_4px_rgba(248,113,113,0.18)]"
                : isValid
                ? "border-brand focus:border-brand focus:shadow-glow"
                : "border-gray-200 focus:border-brand focus:shadow-glow dark:border-gray-700",
              className
            )}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={cn(
              "pointer-events-none absolute left-4 top-4 text-base text-gray-400 transition-all duration-200",
              "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base",
              "peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand-dark dark:peer-focus:text-brand-light",
              "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
            )}
          >
            {label}
          </label>
          <AnimatePresence>
            {(isValid || error) && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {error ? (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 text-brand" />
                )}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              id={`${inputId}-error`}
              initial={{ opacity: 0, y: -4, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -4, height: 0 }}
              role="alert"
              className="mt-1.5 pl-1 text-sm font-medium text-red-500"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = "Input";
