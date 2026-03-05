"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "dark";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
  showArrow?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-green text-white border border-transparent hover:bg-green2",
  secondary:
    "bg-transparent text-ink border border-ink/20 hover:border-ink hover:bg-ink/5",
  dark:
    "bg-ink text-white border border-transparent hover:bg-ink/80",
  ghost:
    "bg-transparent text-ink underline underline-offset-4 hover:text-green !px-0 !py-0",
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  showArrow = true,
  ...props
}: ButtonProps) {
  // Jeśli to ghost button, nie dodajemy zaokrągleń i strzałki w ten sam sposób
  if (variant === "ghost") {
    return (
      <button className={cn("inline-flex items-center gap-2 text-[14px] font-medium transition-all duration-300 group", variants[variant], className)} {...props}>
        {children}
        {showArrow && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
      </button>
    );
  }

  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-[14px] text-[14px] font-medium tracking-wide transition-all duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {showArrow && (
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </span>
        )}
      </span>
    </button>
  );
}
