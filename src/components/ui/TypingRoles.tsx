"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface TypingRolesProps {
  roles: string[];
  className?: string;
}

export default function TypingRoles({
  roles,
  className = "",
}: TypingRolesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || roles.length === 0) return;

    const currentRole = roles[roleIndex] ?? "";
    let timeoutId: number;

    if (!isDeleting && displayed === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayed === "") {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 280);
    } else {
      const nextLength = isDeleting
        ? displayed.length - 1
        : displayed.length + 1;
      const delay = isDeleting ? 34 : 62;
      timeoutId = window.setTimeout(() => {
        setDisplayed(currentRole.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, prefersReducedMotion, roleIndex, roles]);

  if (prefersReducedMotion) {
    return (
      <p className={`font-display text-base font-medium text-cyan-200 sm:text-lg ${className}`}>
        {roles.join(" · ")}
      </p>
    );
  }

  return (
    <p
      aria-label={roles.join(", ")}
      className={`inline-flex min-h-[1.75rem] items-center font-display text-base font-medium text-cyan-200 sm:text-lg ${className}`}
    >
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-pulse bg-[#00F0FF]"
      />
    </p>
  );
}
