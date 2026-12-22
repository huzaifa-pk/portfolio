"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface TypingRolesProps {
  roles: string[];
  active?: boolean;
  className?: string;
}

export default function TypingRoles({
  roles,
  active = true,
  className = "",
}: TypingRolesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !active || tabHidden || roles.length === 0) return;

    const currentRole = roles[roleIndex] ?? "";
    let timeoutId: number;

    if (!isDeleting && displayed === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayed === "") {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 280);
    } else {
      const nextLength = isDeleting
        ? displayed.length - 1
        : displayed.length + 1;
      const delay = isDeleting ? 34 : 60;
      timeoutId = window.setTimeout(() => {
        setDisplayed(currentRole.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [active, displayed, isDeleting, prefersReducedMotion, roleIndex, roles, tabHidden]);

  if (prefersReducedMotion) {
    return (
      <p
        className={`font-display text-lg font-medium text-[var(--accent)] sm:text-xl ${className}`}
      >
        {roles.join(" · ")}
      </p>
    );
  }

  return (
    <p
      aria-label={roles.join(", ")}
      data-paused={!active || tabHidden ? "true" : "false"}
      className={`inline-flex min-h-[1.75rem] items-center font-display text-lg font-medium text-[var(--accent)] sm:text-xl ${className}`}
    >
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="animate-cursor-blink ml-0.5 inline-block h-[1.05em] w-[2px] bg-[var(--accent)]"
      />
    </p>
  );
}
