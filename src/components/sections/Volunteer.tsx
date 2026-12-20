"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  Award,
  CalendarDays,
  HeartHandshake,
  Sparkles,
  Trophy,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import {
  fundraisingHighlight,
  volunteerImpactCards,
  volunteerTimeline,
} from "@/data/volunteerData";

function FundraisingCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [val, setVal] = useState(
    prefersReducedMotion ? fundraisingHighlight.value : 0,
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setVal(fundraisingHighlight.value);
      return;
    }

    const controls = animate(0, fundraisingHighlight.value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setVal(latest),
    });
    return () => controls.stop();
  }, [isInView, prefersReducedMotion]);

  const formatted = val >= 1.95 ? "2" : val.toFixed(1);

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard
        rounded="3xl"
        tilt
        className="border-[#00F0FF]/25 bg-gradient-to-br from-[#00F0FF]/[0.07] via-[#0A0A14]/70 to-[#8B5CF6]/[0.09] p-6 sm:p-8"
      >
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]">
              <HeartHandshake className="h-7 w-7" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/90">
                {fundraisingHighlight.label} · {fundraisingHighlight.period}
              </p>
              <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-neon-gradient sm:text-4xl">
                {fundraisingHighlight.prefix}
                {formatted}
                {fundraisingHighlight.suffix}
              </p>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                {fundraisingHighlight.detail}
              </p>
            </div>
          </div>

          <Badge accent="cyan" interactive={false} className="font-mono">
            {fundraisingHighlight.period}
          </Badge>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function Volunteer() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Volunteer and community leadership"
      className="mx-auto flex w-full max-w-6xl flex-col gap-12"
    >
      {/* Header */}
      <div className="text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A855F7]">
          Community &amp; Service
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-neon-gradient">Volunteer &amp; Leadership</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Student society leadership, community outreach, developer ecosystems,
          and ambassador representation — kept distinct from professional work.
        </p>
      </div>

      {/* Top Highlight Card */}
      <FundraisingCounter />

      {/* Volunteer Timeline */}
      <div>
        <h3 className="mb-6 flex items-center gap-2.5 font-display text-xl font-bold text-white sm:text-2xl">
          <Sparkles className="h-5 w-5 text-[#00F0FF]" />
          <span>Leadership Timeline</span>
        </h3>

        <div className="relative pl-6 sm:pl-8">
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? undefined : { scaleY: 0 }}
            animate={prefersReducedMotion ? undefined : { scaleY: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[#00F0FF]/70 via-[#8B5CF6]/60 to-[#A855F7]/30 sm:left-[9px]"
          />

          <div className="flex flex-col gap-5">
            {volunteerTimeline.map((item, index) => {
              const isCyan = item.accent === "cyan";
              return (
                <motion.div
                  key={item.id}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, x: -16 }
                  }
                  animate={
                    prefersReducedMotion ? undefined : { opacity: 1, x: 0 }
                  }
                  transition={{ duration: 0.42, delay: 0.1 + index * 0.07 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#050505] sm:-left-[28px] sm:h-4 sm:w-4 ${
                      isCyan
                        ? "bg-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.65)]"
                        : "bg-[#A855F7] shadow-[0_0_10px_rgba(168,85,247,0.65)]"
                    }`}
                  />

                  <GlassCard tilt className="p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h4 className="font-display text-base font-bold text-white sm:text-lg">
                          {item.role}
                        </h4>
                        <p className="mt-0.5 text-sm font-medium text-cyan-200/90">
                          {item.organization}
                        </p>
                      </div>
                      <Badge
                        accent={isCyan ? "cyan" : "purple"}
                        interactive={false}
                        className="w-fit font-mono"
                      >
                        {item.period}
                      </Badge>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Impact & Awards Cards */}
      <div>
        <h3 className="mb-6 flex items-center gap-2.5 font-display text-xl font-bold text-white sm:text-2xl">
          <Trophy className="h-5 w-5 text-[#A855F7]" />
          <span>Impact &amp; Recognition</span>
        </h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {volunteerImpactCards.map((card, index) => {
            const Icon =
              card.kind === "Award"
                ? Award
                : card.kind === "Initiative"
                  ? HeartHandshake
                  : CalendarDays;
            const accent =
              card.kind === "Award"
                ? "cyan"
                : card.kind === "Initiative"
                  ? "purple"
                  : "magenta";

            return (
              <motion.div
                key={card.id}
                initial={
                  prefersReducedMotion ? undefined : { opacity: 0, y: 18 }
                }
                animate={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.4, delay: 0.35 + (index % 3) * 0.08 }}
              >
                <GlassCard tilt className="flex h-full flex-col gap-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#00F0FF]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <Badge accent={accent} interactive={false}>
                      {card.kind}
                    </Badge>
                  </div>
                  <h4 className="font-display text-base font-bold text-white">
                    {card.title}
                  </h4>
                  <p className="text-xs font-medium text-cyan-200/80">
                    {card.subtitle}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {card.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
