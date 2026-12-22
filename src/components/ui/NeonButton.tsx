"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { usePointer } from "@/components/ui/PointerProvider";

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
  onClick?: (event: MouseEvent<HTMLElement>) => void;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  external?: boolean;
  download?: string | boolean;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
}

type NeonButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "btn-primary-shimmer bg-gradient-to-r from-[#22D3EE] to-[#A855F7] text-[#09090B] font-semibold hover:brightness-105 hover:-translate-y-0.5",
  secondary:
    "glass-1-surface text-[var(--text-primary)] hover:-translate-y-0.5",
  ghost:
    "glass-1-ghost text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:-translate-y-0.5",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs gap-1.5",
  md: "min-h-[44px] px-5 py-2.5 text-sm gap-2",
  lg: "min-h-[44px] px-6 py-2.5 text-sm gap-2",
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
  const pointer = usePointer();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothX = useSpring(magX, { stiffness: 260, damping: 20, mass: 0.4 });
  const smoothY = useSpring(magY, { stiffness: 260, damping: 20, mass: 0.4 });

  const enableMagnetic = magnetic && !prefersReducedMotion;

  useEffect(() => {
    if (!enableMagnetic || !pointer || !wrapperRef.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const el = wrapperRef.current;
    return pointer.subscribe(({ x, y, inside }) => {
      if (!inside) {
        magX.set(0);
        magY.set(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const pad = 16;
      if (
        x >= rect.left - pad &&
        x <= rect.right + pad &&
        y >= rect.top - pad &&
        y <= rect.bottom + pad
      ) {
        const dx =
          (x - (rect.left + rect.width / 2)) / Math.max(1, rect.width / 2);
        const dy =
          (y - (rect.top + rect.height / 2)) / Math.max(1, rect.height / 2);
        magX.set(Math.max(-7, Math.min(7, dx * 7)));
        magY.set(Math.max(-7, Math.min(7, dy * 7)));
      } else {
        magX.set(0);
        magY.set(0);
      }
    });
  }, [enableMagnetic, magX, magY, pointer]);

  const classes = `group/btn inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-[transform,border-color,background-color,color,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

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

  if (!enableMagnetic) return control;

  return (
    <m.div ref={wrapperRef} style={{ x: smoothX, y: smoothY }} className="inline-flex">
      {control}
    </m.div>
  );
}
