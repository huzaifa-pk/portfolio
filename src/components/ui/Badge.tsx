import type { ReactNode } from "react";

export type BadgeAccent = "cyan" | "neutral";

interface BadgeProps {
  children: ReactNode;
  accent?: BadgeAccent;
  className?: string;
}

const accentStyles: Record<BadgeAccent, string> = {
  cyan: "border border-[rgba(34,211,238,0.32)] bg-[rgba(34,211,238,0.10)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#22D3EE]",
  neutral: "glass-faux-chip text-[var(--text-secondary)]",
};

export default function Badge({
  children,
  accent = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium leading-none tracking-wide ${accentStyles[accent]} ${className}`}
    >
      {children}
    </span>
  );
}
