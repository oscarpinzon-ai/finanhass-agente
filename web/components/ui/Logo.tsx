import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-extrabold tracking-tight", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
        <ShieldCheck className="h-5 w-5" strokeWidth={2.5} />
      </span>
      <span className="text-lg text-ink dark:text-white">
        Col<span className="text-brand">Red</span> Seguros
      </span>
    </div>
  );
}
