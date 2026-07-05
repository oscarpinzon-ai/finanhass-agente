"use client";

import { ButtonHTMLAttributes, forwardRef, MouseEvent, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

interface RippleDot {
  id: number;
  x: number;
  y: number;
  size: number;
}

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration"
>;

export interface ButtonProps extends NativeButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-gradient text-white shadow-glow-lg hover:brightness-105 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand",
  secondary:
    "bg-white text-ink border-2 border-brand/20 hover:border-brand/50 shadow-soft dark:bg-gray-900 dark:text-white",
  ghost: "bg-transparent text-brand hover:bg-brand/10",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-base rounded-2xl",
  lg: "px-8 py-4 text-lg rounded-3xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, onClick, disabled, ...props }, ref) => {
    const [ripples, setRipples] = useState<RippleDot[]>([]);

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.4;
      const ripple: RippleDot = {
        id: Date.now(),
        x: event.clientX - rect.left - size / 2,
        y: event.clientY - rect.top - size / 2,
        size,
      };
      setRipples((prev) => [...prev, ripple]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 650);
      onClick?.(event);
    }

    return (
      <motion.button
        ref={ref}
        whileHover={disabled || isLoading ? undefined : { scale: 1.03 }}
        whileTap={disabled || isLoading ? undefined : { scale: 0.97 }}
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={cn(
          "relative isolate overflow-hidden font-semibold tracking-tight transition-all duration-200",
          "disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:brightness-100",
          "inline-flex items-center justify-center gap-2",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      >
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="pointer-events-none absolute rounded-full bg-white/40 animate-ping-once"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
          />
        ))}
        {isLoading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Cotizando...
          </>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
