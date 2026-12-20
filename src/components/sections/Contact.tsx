"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  type LucideIcon,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import { siteConfig, type SocialLink } from "@/data/siteConfig";

const socialIcons: Record<SocialLink["id"], LucideIcon> = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

interface FormValues {
  name: string;
  email: string;
  message: string;
  website: string; // Honeypot field for bots
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = siteConfig.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setServerMessage("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerMessage(
          data.error ??
            "Something went wrong. Please use the Open Email App button below.",
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ?? "Your message has been delivered. Thank you!",
      );
      setValues({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to send right now. Please email me directly using the button below.",
      );
    }
  };

  const inputBaseClass =
    "w-full rounded-xl border border-white/14 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md transition-all duration-200 focus:border-[#00F0FF]/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/25";

  return (
    <section
      aria-label="Contact information and message form"
      className="mx-auto flex w-full max-w-6xl flex-col gap-10"
    >
      {/* Header */}
      <div className="text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00F0FF]">
          Let&apos;s Connect
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-neon-gradient">Get in Touch</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {siteConfig.closingLine}
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Social Links, Copy Email & Download CV */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.42 }}
          className="flex flex-col gap-5 lg:col-span-5"
        >
          <GlassCard rounded="3xl" className="flex flex-col gap-5 p-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#00F0FF]" />
                {siteConfig.location}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {siteConfig.socials.map((social) => {
                const Icon = socialIcons[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={`${social.label}: ${social.handle}`}
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-[#00F0FF]/40 hover:bg-white/[0.06] hover:shadow-[0_0_16px_rgba(0,240,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-gradient-to-br from-[#00F0FF]/12 to-[#8B5CF6]/12 text-[#00F0FF] transition-transform duration-300 group-hover:scale-105 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-400">
                        {social.label}
                      </p>
                      <p className="truncate text-sm font-semibold text-white">
                        {social.handle}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Copy Email + Download CV */}
            <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#A855F7]/35 bg-[#A855F7]/[0.09] px-5 py-2.5 text-sm font-medium text-purple-100 transition-all duration-300 hover:border-[#00F0FF]/55 hover:bg-[#00F0FF]/12 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="inline-flex items-center gap-2 text-[#00F0FF]"
                    >
                      <Check className="h-4 w-4" />
                      <span>Copied!</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4" />
                      <span>Copy Email Address</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <NeonButton
                variant="secondary"
                size="md"
                href={siteConfig.cvPath}
                download={siteConfig.cvFilename}
                className="w-full"
              >
                <Download className="h-4 w-4 text-[#00F0FF]" />
                <span>Download CV (PDF)</span>
              </NeonButton>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <GlassCard rounded="3xl" className="p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Messages are sent directly to{" "}
              <span className="text-slate-200">{siteConfig.email}</span>.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col gap-5"
            >
              {/* Hidden honeypot field (spam protection) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, website: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }));
                      if (errors.name)
                        setErrors((er) => ({ ...er, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.name ? "border-fuchsia-400/70" : ""
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-fuchsia-300"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email)
                        setErrors((er) => ({ ...er, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.email ? "border-fuchsia-400/70" : ""
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-fuchsia-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, event, or opportunity..."
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }));
                    if (errors.message)
                      setErrors((er) => ({ ...er, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={`${inputBaseClass} resize-y ${
                    errors.message ? "border-fuchsia-400/70" : ""
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-fuchsia-300"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    key="success"
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2.5 rounded-xl border border-[#00F0FF]/35 bg-[#00F0FF]/[0.08] px-4 py-3 text-sm text-cyan-100"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00F0FF]" />
                    <span>{serverMessage}</span>
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    key="error"
                    role="alert"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/10 px-4 py-3 text-sm text-fuchsia-100"
                  >
                    {serverMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <NeonButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  magnetic
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </NeonButton>

                <NeonButton
                  variant="ghost"
                  size="lg"
                  href={`mailto:${siteConfig.email}?subject=Portfolio%20Inquiry`}
                >
                  <Mail className="h-4 w-4 text-[#00F0FF]" />
                  <span>Open Email App</span>
                </NeonButton>
              </div>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
