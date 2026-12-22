"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Trophy,
} from "lucide-react";
import CutoutPortrait from "@/components/CutoutPortrait";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import RevealText from "@/components/ui/RevealText";
import TypingRoles from "@/components/ui/TypingRoles";
import { useInViewPause } from "@/components/ui/useInViewPause";
import { siteConfig, type StatItem, type TabId } from "@/data/siteConfig";

interface HomeProps {
  active: boolean;
  onNavigateTab: (tab: TabId) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function AnimatedStat({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(stat.value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current || prefersReducedMotion) return;
    hasAnimated.current = true;

    const controls = animate(0, stat.value, {
      duration: 1.0,
      delay: Math.min(index, 5) * 0.05,
      ease: EASE,
      onUpdate: (latest) => setDisplayValue(latest),
    });

    return () => controls.stop();
  }, [isInView, index, prefersReducedMotion, stat.value]);

  const formatted =
    stat.decimals && stat.decimals > 0
      ? displayValue.toFixed(stat.decimals)
      : Math.round(displayValue).toString();

  return (
    <div
      ref={ref}
      className={`card-enter h-full ${prefersReducedMotion ? "" : "animate-float-gentle"}`}
      style={{
        animationDelay: `${Math.min(index, 5) * 50}ms, ${index * 0.9}s`,
      }}
    >
      <GlassCard className="flex h-full flex-col justify-center p-6">
        <p className="font-display text-[32px] font-semibold leading-none tracking-[-0.02em] text-[var(--accent)]">
          {stat.prefix ?? ""}
          {formatted}
          {stat.suffix}
        </p>
        <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
          {stat.label}
        </p>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
          {stat.sublabel}
        </p>
      </GlassCard>
    </div>
  );
}

export default function Home({ active, onNavigateTab }: HomeProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const awardsRef = useRef<HTMLDivElement>(null);
  const statsPaused = useInViewPause(statsRef);
  const awardsPaused = useInViewPause(awardsRef);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const textDepthY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const portraitDepthY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const linkedInUrl =
    siteConfig.socials.find((s) => s.id === "linkedin")?.href ?? "#";

  return (
    <section
      aria-label="Hero and overview"
      data-paused={!active ? "true" : "false"}
      className="flex flex-col gap-12 sm:gap-16"
    >
      {/* Hero Grid with subtle scroll-linked layer parallax */}
      <div
        ref={heroRef}
        className="grid grid-cols-1 items-center gap-10 overflow-visible lg:grid-cols-12 lg:gap-12"
      >
        <m.div
          style={prefersReducedMotion ? undefined : { y: textDepthY }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="glass-faux-chip mb-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
          >
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.75} />
            <span>{siteConfig.location}</span>
          </m.p>

          <h1 className="font-display text-[40px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[52px] lg:text-[64px]">
            <span className="mb-2 block text-base font-medium tracking-normal text-[var(--text-secondary)] sm:text-lg">
              Hello, I&apos;m
            </span>
            <RevealText
              text={siteConfig.name}
              className="text-name-gradient-animated"
              delay={0.06}
              stagger={0.075}
            />
          </h1>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
            className="mt-4"
          >
            <TypingRoles roles={siteConfig.rotatingRoles} active={active} />
          </m.div>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            className="mt-3 max-w-[65ch] text-sm font-medium text-[var(--text-secondary)]"
          >
            {siteConfig.title}
          </m.p>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]"
          >
            {siteConfig.bio}
          </m.p>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: EASE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <NeonButton
              variant="primary"
              size="lg"
              magnetic
              onClick={() => onNavigateTab("projects")}
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                strokeWidth={1.75}
              />
            </NeonButton>

            <NeonButton
              variant="secondary"
              size="lg"
              magnetic
              onClick={() => onNavigateTab("contact")}
            >
              <Mail className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.75} />
              <span>Get in Touch</span>
            </NeonButton>

            <NeonButton
              variant="secondary"
              size="lg"
              magnetic
              href={siteConfig.cvPath}
              download={siteConfig.cvFilename}
              ariaLabel="Download Muhammad Huzaifa CV as PDF"
            >
              <Download className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.75} />
              <span>Download CV</span>
            </NeonButton>

            <NeonButton
              variant="ghost"
              size="lg"
              magnetic
              href={linkedInUrl}
              external
              ariaLabel="Open Muhammad Huzaifa's LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </NeonButton>
          </m.div>
        </m.div>

        <m.div
          style={prefersReducedMotion ? undefined : { y: portraitDepthY }}
          className="order-1 flex w-full justify-center overflow-visible lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <CutoutPortrait
            src={siteConfig.profileImage}
            alt={siteConfig.profileAlt}
          />
        </m.div>
      </div>

      {/* Stats Row */}
      <div
        ref={statsRef}
        data-paused={statsPaused ? "true" : "false"}
        className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6"
      >
        {siteConfig.stats.map((stat, index) => (
          <AnimatedStat key={stat.label} stat={stat} index={index} />
        ))}
      </div>

      {/* Awards Strip */}
      <div
        ref={awardsRef}
        data-paused={awardsPaused ? "true" : "false"}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6"
      >
        {siteConfig.awards.map((award, index) => {
          const Icon = index === 0 ? Trophy : Award;
          return (
            <div
              key={award.title}
              className={`card-enter h-full ${prefersReducedMotion ? "" : "animate-float-gentle"}`}
              style={{
                animationDelay: `${120 + index * 45}ms, ${0.4 + index * 1.1}s`,
              }}
            >
              <GlassCard className="flex h-full items-center gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04] text-[var(--accent)]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {award.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {award.org}
                  </p>
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>

      {/* Motto */}
      <div className="flex justify-center">
        <p className="glass-faux-chip rounded-full px-6 py-2.5 font-display text-sm font-medium tracking-wide text-[var(--text-primary)] sm:text-base">
          &ldquo;{siteConfig.tagline}&rdquo;
        </p>
      </div>
    </section>
  );
}
