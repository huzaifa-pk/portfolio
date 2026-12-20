import type { ReactNode } from "react";

export type BadgeAccent = "cyan" | "purple" | "magenta" | "neutral";

interface BadgeProps {
  children: ReactNode;
  accent?: BadgeAccent;
  interactive?: boolean;
  className?: string;
}

const accentStyles: Record<BadgeAccent, { base: string; hover: string }> = {
  cyan: {
    base: "border-[#00F0FF]/28 bg-[#00F0FF]/[0.08] text-cyan-100",
    hover:
      "hover:-translate-y-0.5 hover:border-[#00F0FF]/55 hover:bg-[#00F0FF]/14 hover:shadow-[0_0_14px_rgba(0,240,255,0.22)]",
  },
  purple: {
    base: "border-[#A855F7]/28 bg-[#A855F7]/[0.09] text-purple-100",
    hover:
      "hover:-translate-y-0.5 hover:border-[#A855F7]/55 hover:bg-[#A855F7]/16 hover:shadow-[0_0_14px_rgba(139,92,246,0.24)]",
  },
  magenta: {
    base: "border-[#E879F9]/26 bg-[#E879F9]/[0.08] text-fuchsia-100",
    hover:
      "hover:-translate-y-0.5 hover:border-[#E879F9]/52 hover:bg-[#E879F9]/14 hover:shadow-[0_0_14px_rgba(232,121,249,0.20)]",
  },
  neutral: {
    base: "border-white/14 bg-white/[0.05] text-slate-200",
    hover:
      "hover:-translate-y-0.5 hover:border-[#00F0FF]/40 hover:bg-white/[0.08] hover:shadow-[0_0_12px_rgba(0,240,255,0.14)]",
  },
};

export default function Badge({
  children,
  accent = "cyan",
  interactive = true,
  className = "",
}: BadgeProps) {
  const styles = accentStyles[accent];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide backdrop-blur-md transition-all duration-300 ${
        styles.base
      } ${interactive ? styles.hover : ""} ${className}`}
    >
      {children}
    </span>
  );
}
