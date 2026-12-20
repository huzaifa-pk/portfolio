"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
  ariaLabel?: string;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  download?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  external?: boolean;
  download?: string | boolean;
  onClick?: () => void;
}

type NeonButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#C084FC] text-[#05050A] font-semibold shadow-[0_0_16px_rgba(0,240,255,0.22),0_0_28px_rgba(139,92,246,0.18)] hover:shadow-[0_0_22px_rgba(0,240,255,0.34),0_0_38px_rgba(139,92,246,0.26)] hover:brightness-105",
  secondary:
    "border border-[#00F0FF]/35 bg-white/[0.05] text-white backdrop-blur-md shadow-[0_0_12px_rgba(0,240,255,0.09)] hover:border-[#00F0FF]/65 hover:bg-[#00F0FF]/10 hover:shadow-[0_0_18px_rgba(0,240,255,0.18),0_0_26px_rgba(139,92,246,0.14)]",
  ghost:
    "border border-white/15 bg-white/[0.04] text-slate-200 backdrop-blur-md hover:border-[#A855F7]/45 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_0_16px_rgba(139,92,246,0.16)]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-5 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base gap-2",
};

export default function NeonButton(props: NeonButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    magnetic = false,
    className = "",
    ariaLabel,
  } = props;

  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothX = useSpring(magX, { stiffness: 260, damping: 20, mass: 0.4 });
  const smoothY = useSpring(magY, { stiffness: 260, damping: 20, mass: 0.4 });

  const enableMagnetic = magnetic && !prefersReducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enableMagnetic || !wrapperRef.current) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    magX.set(dx * 4.5);
    magY.set(dy * 4.5);
  };

  const handleMouseLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  const classes = `btn-shimmer-track inline-flex items-center justify-center rounded-full font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const control =
    typeof props.href === "string" ? (
      <a
        href={props.href}
        download={props.download}
        target={props.external ? "_blank" : undefined}
        rel={props.external ? "noopener noreferrer" : undefined}
        onClick={props.onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    ) : (
      <button
        type={props.type ?? "button"}
        disabled={props.disabled}
        onClick={props.onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </button>
    );

  if (!enableMagnetic) {
    return control;
  }

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: smoothX, y: smoothY }}
      className="inline-flex"
    >
      {control}
    </motion.div>
  );
}
