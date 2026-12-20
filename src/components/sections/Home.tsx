"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
} from "lucide-react";
import CutoutPortrait from "@/components/CutoutPortrait";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import TypingRoles from "@/components/ui/TypingRoles";
import { siteConfig, type StatItem, type TabId } from "@/data/siteConfig";

interface HomeProps {
  onNavigateTab: (tab: TabId) => void;
}

function AnimatedStat({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? stat.value : 0,
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(stat.value);
      return;
    }

    const controls = animate(0, stat.value, {
      duration: 1.4,
      delay: index * 0.08,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    });

    return () => controls.stop();
  }, [isInView, index, prefersReducedMotion, stat.value]);

  const formatted =
    stat.decimals && stat.decimals > 0
      ? displayValue.toFixed(stat.decimals)
      : Math.round(displayValue).toString();

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className={prefersReducedMotion ? "" : "animate-float-slow"}
      style={{ animationDelay: `${index * 0.7}s` }}
    >
      <GlassCard tilt className="h-full px-5 py-5 text-center sm:text-left">
        <p className="font-display text-2xl font-bold tracking-tight text-neon-gradient sm:text-3xl">
          {stat.prefix ?? ""}
          {formatted}
          {stat.suffix}
        </p>
        <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
        <p className="mt-0.5 text-xs text-slate-400">{stat.sublabel}</p>
      </GlassCard>
    </motion.div>
  );
}

export default function Home({ onNavigateTab }: HomeProps) {
  const prefersReducedMotion = useReducedMotion();
  const linkedInUrl =
    siteConfig.socials.find((s) => s.id === "linkedin")?.href ?? "#";

  return (
    <section
      aria-label="Hero and overview"
      className="mx-auto flex w-full max-w-6xl flex-col gap-12 sm:gap-16"
    >
      {/* Hero Grid */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Content */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          {/* Location pill */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/28 bg-[#00F0FF]/[0.07] px-4 py-1.5 text-xs font-medium text-cyan-100 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#00F0FF]" />
            <span>{siteConfig.location}</span>
          </div>

          {/* Name Heading with smooth animated gradient */}
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            <span className="mb-2 block text-base font-medium tracking-wide text-slate-300 sm:text-lg">
              Hello, I&apos;m
            </span>
            <span className="text-neon-gradient-animated">
              {siteConfig.name}
            </span>
          </h1>

          {/* Rotating Typing Role */}
          <div className="mt-3">
            <TypingRoles roles={siteConfig.rotatingRoles} />
          </div>

          {/* Full Title Line */}
          <p className="mt-2 max-w-2xl text-xs font-medium tracking-wide text-slate-400 sm:text-sm">
            {siteConfig.title}
          </p>

          {/* Short Bio */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {siteConfig.bio}
          </p>

          {/* CTA Buttons with magnetic hover + shimmer */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <NeonButton
              variant="primary"
              size="lg"
              magnetic
              onClick={() => onNavigateTab("projects")}
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </NeonButton>

            <NeonButton
              variant="secondary"
              size="lg"
              magnetic
              onClick={() => onNavigateTab("contact")}
            >
              <Mail className="h-4 w-4 text-[#00F0FF]" />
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
              <Download className="h-4 w-4 text-[#A855F7]" />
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
              <Linkedin className="h-4 w-4 text-[#A855F7]" />
              <span>LinkedIn</span>
            </NeonButton>
          </div>
        </motion.div>

        {/* Right Showcase: Refined Mid-Chest 3D Cutout Portrait */}
        <motion.div
          initial={
            prefersReducedMotion
              ? undefined
              : { opacity: 0, scale: 0.96, y: 16 }
          }
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.58, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex w-full justify-center lg:order-2 lg:col-span-5"
        >
          <CutoutPortrait
            src={siteConfig.profileImage}
            alt={siteConfig.profileAlt}
          />
        </motion.div>
      </div>

      {/* Animated Stats Row (3 items — no fundraising mention on Home) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {siteConfig.stats.map((stat, index) => (
          <AnimatedStat key={stat.label} stat={stat} index={index} />
        ))}
      </div>

      {/* Awards Highlight Strip */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {siteConfig.awards.map((award, index) => {
          const Icon = index === 0 ? Trophy : Award;
          const accentBg =
            index === 0
              ? "from-[#00F0FF]/14 to-[#8B5CF6]/14 border-[#00F0FF]/28 text-[#00F0FF]"
              : "from-[#8B5CF6]/14 to-[#C084FC]/14 border-[#A855F7]/28 text-[#C084FC]";

          return (
            <GlassCard
              key={award.title}
              tilt
              className="flex items-center gap-4 px-5 py-4"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br ${accentBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white sm:text-base">
                  {award.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                  {award.org}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </motion.div>

      {/* Tagline */}
      <div className="flex items-center justify-center pt-1">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] px-6 py-3 backdrop-blur-xl">
          <Sparkles className="h-4 w-4 text-[#00F0FF]" />
          <p className="font-display text-sm font-semibold tracking-wider text-neon-gradient sm:text-base">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>
          <Sparkles className="h-4 w-4 text-[#A855F7]" />
        </div>
      </div>
    </section>
  );
}
