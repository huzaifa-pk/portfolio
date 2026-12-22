"use client";

import { useState, type FormEvent } from "react";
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
import SectionHeader from "@/components/ui/SectionHeader";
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
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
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
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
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

    if (Object.keys(validationErrors).length > 0) return;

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

  const inputClass =
    "glass-input min-h-[44px] w-full rounded-[12px] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-[border-color,background-color] duration-200 focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/25";

  return (
    <section
      aria-label="Contact information and message form"
      className="flex flex-col gap-10"
    >
      <SectionHeader
        eyebrow="Let's Connect"
        title="Get in Touch"
        description={siteConfig.closingLine}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <GlassCard className="flex h-full flex-col gap-5 p-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Direct Channels
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.75} />
                {siteConfig.location}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              {siteConfig.socials.map((social) => {
                const Icon = socialIcons[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={`${social.label}: ${social.handle}`}
                    className="glass-faux-chip flex min-h-[56px] items-center gap-3 rounded-[12px] px-4 py-3 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.08] bg-white/[0.04] text-[var(--accent)]">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[var(--text-muted)]">
                        {social.label}
                      </p>
                      <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                        {social.handle}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-auto flex flex-col gap-2.5 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="glass-faux-chip flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-[var(--text-primary)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.75} />
                    <span className="text-[var(--accent)]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.75} />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <NeonButton
                variant="secondary"
                size="md"
                href={siteConfig.cvPath}
                download={siteConfig.cvFilename}
                className="w-full"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.75} />
                <span>Download CV (PDF)</span>
              </NeonButton>
            </div>
          </GlassCard>
        </div>

        <div className="lg:col-span-7">
          <GlassCard variant="glass-3" className="h-full p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Messages are sent directly to{" "}
              <span className="text-[var(--text-primary)]">
                {siteConfig.email}
              </span>
              .
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col gap-5"
            >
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
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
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
                    className={inputClass}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[var(--accent)]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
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
                    className={inputClass}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[var(--accent)]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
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
                  className={`${inputClass} resize-y`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--accent)]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-[12px] border border-[rgba(34,211,238,0.3)] bg-[rgba(34,211,238,0.08)] px-4 py-3 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
                  <span>{serverMessage}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-[12px] border border-[var(--border-hover)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-secondary)]"
                >
                  {serverMessage}
                </div>
              )}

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
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.75} />
                      <span>Send Message</span>
                    </>
                  )}
                </NeonButton>

                <NeonButton
                  variant="ghost"
                  size="lg"
                  href={`mailto:${siteConfig.email}?subject=Portfolio%20Inquiry`}
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.75} />
                  <span>Open Email App</span>
                </NeonButton>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
