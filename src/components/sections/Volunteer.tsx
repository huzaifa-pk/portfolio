"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Award, CalendarDays, HeartHandshake, Trophy } from "lucide-react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import TimelineItem, { TimelineRail } from "@/components/ui/TimelineItem";
import {
  fundraisingHighlight,
  volunteerImpactCards,
  volunteerTimeline,
} from "@/data/volunteerData";

const EASE = [0.22, 1, 0.36, 1] as const;

function FundraisingCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [val, setVal] = useState(fundraisingHighlight.value);
  const [pulsing, setPulsing] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current || prefersReducedMotion) return;
    hasAnimated.current = true;

    const controls = animate(0, fundraisingHighlight.value, {
      duration: 1.15,
      ease: EASE,
      onUpdate: (latest) => setVal(latest),
      onComplete: () => setPulsing(true),
    });
    return () => controls.stop();
  }, [isInView, prefersReducedMotion]);

  const formatted = val >= 1.95 ? "2" : val.toFixed(1);

  return (
    <div ref={ref} className="relative">
      {pulsing && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="count-pulse-ring pointer-events-none absolute inset-0 rounded-[12px] border border-[var(--accent)]/60"
        />
      )}
      <GlassCard variant="glass-3" className="p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#22D3EE]/[0.08] via-transparent to-[#A855F7]/[0.04]"
        />
        <div className="relative flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-[rgba(34,211,238,0.28)] bg-[rgba(34,211,238,0.08)] text-[var(--accent)]">
              <HeartHandshake className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {fundraisingHighlight.label}
              </p>
              <p className="mt-1 font-display text-[32px] font-semibold leading-tight tracking-[-0.02em] text-[var(--accent)] sm:text-[40px]">
                {fundraisingHighlight.prefix}
                {formatted}
                {fundraisingHighlight.suffix}
              </p>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {fundraisingHighlight.detail}
              </p>
            </div>
          </div>

          <Badge accent="cyan" className="font-mono">
            {fundraisingHighlight.period}
          </Badge>
        </div>
      </GlassCard>
    </div>
  );
}

export default function Volunteer() {
  return (
    <section
      aria-label="Volunteer and community leadership"
      className="flex flex-col gap-12"
    >
      <SectionHeader
        eyebrow="Community & Service"
        title="Volunteer & Leadership"
        description="Student society leadership, community outreach, developer ecosystems, and ambassador representation — kept distinct from professional work."
      />

      <FundraisingCounter />

      {/* Leadership Timeline */}
      <div>
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
          <HeartHandshake className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
          <span>Leadership Timeline</span>
        </h3>

        <div className="relative pl-6 sm:pl-8">
          <TimelineRail />
          <div className="flex flex-col gap-4">
            {volunteerTimeline.map((item, index) => (
              <TimelineItem
                key={item.id}
                index={index}
                highlight={item.accent === "cyan"}
              >
                <GlassCard className="p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h4 className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                        {item.role}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                        {item.organization}
                      </p>
                    </div>
                    <Badge accent={item.accent} className="w-fit font-mono">
                      {item.period}
                    </Badge>
                  </div>
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </GlassCard>
              </TimelineItem>
            ))}
          </div>
        </div>
      </div>

      {/* Impact & Recognition */}
      <div>
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
          <Trophy className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
          <span>Impact & Recognition</span>
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {volunteerImpactCards.map((card, index) => {
            const Icon =
              card.kind === "Award"
                ? Award
                : card.kind === "Initiative"
                  ? HeartHandshake
                  : CalendarDays;

            return (
              <div
                key={card.id}
                className="card-enter h-full"
                style={{ animationDelay: `${Math.min(index, 5) * 40}ms` }}
              >
                <GlassCard className="flex h-full flex-col gap-3 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04] text-[var(--accent)]">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <Badge accent={card.kind === "Award" ? "cyan" : "neutral"}>
                      {card.kind}
                    </Badge>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {card.title}
                  </h4>
                  <p className="text-xs font-medium text-[var(--accent)]">
                    {card.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
