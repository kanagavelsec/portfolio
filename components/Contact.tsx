"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE_CONFIG } from "@/lib/profile";
import { cn, isValidEmail } from "@/lib/utils";
import { Button } from "@/ui/Button";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validateClient = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!isValidEmail(form.email)) {
      errors.email = "Please provide a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    }
    return errors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateClient();

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setStatus("error");
        setStatusMessage(
          data.error ||
            "Unable to send message right now. Please contact directly via email."
        );
        return;
      }

      setStatus("success");
      setStatusMessage(
        data.message || "Thank you! Your message has been sent."
      );
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setStatusMessage(
        "Network error while sending message. Please reach out directly via email."
      );
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="10 // CONTACT"
          title="Let's build a more"
          highlight="secure digital world."
          subtitle="Open to Cybersecurity Analyst and SOC Analyst roles, VAPT collaborations, security research discussions, and technical knowledge sharing."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <GlassCard className="p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Direct Communication
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#F0F9FF]">
                {PROFILE_CONFIG.fullName}
              </h3>
              <p className="mt-1 text-sm text-[#94A3B8]">
                {PROFILE_CONFIG.title} · {PROFILE_CONFIG.brand}
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href={PROFILE_CONFIG.contact.emailHref}
                  className="flex items-center gap-3.5 rounded-xl border border-[#7DD3FC]/15 bg-[#06111F]/70 p-3.5 transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#94A3B8]">EMAIL</p>
                    <p className="truncate text-sm font-medium text-[#F0F9FF]">
                      {PROFILE_CONFIG.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_CONFIG.contact.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-[#7DD3FC]/15 bg-[#06111F]/70 p-3.5 transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-[#94A3B8]">PHONE</p>
                    <p className="text-sm font-medium text-[#F0F9FF]">
                      {PROFILE_CONFIG.contact.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_CONFIG.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-[#7DD3FC]/15 bg-[#06111F]/70 p-3.5 transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#7DD3FC]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#94A3B8]">
                      LINKEDIN
                    </p>
                    <p className="truncate text-sm font-medium text-[#F0F9FF]">
                      linkedin.com/in/kanagavelsec
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-xl border border-[#7DD3FC]/12 bg-[#06111F]/50 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#7DD3FC]/20 bg-white/[0.04] text-[#7DD3FC]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-[#94A3B8]">
                      LOCATION
                    </p>
                    <p className="text-sm font-medium text-[#F0F9FF]">
                      {PROFILE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#7DD3FC]/12 pt-5">
                <a
                  href={PROFILE_CONFIG.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7DD3FC]/20 bg-white/[0.04] text-[#7DD3FC] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/10"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                {PROFILE_CONFIG.contact.github ? (
                  <a
                    href={PROFILE_CONFIG.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7DD3FC]/20 bg-white/[0.04] text-[#7DD3FC] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/10"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    title="GitHub profile link configurable in .env.local"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#7DD3FC]/12 bg-white/[0.02] px-3 font-mono text-[11px] text-[#94A3B8]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Pending</span>
                  </span>
                )}
                <a
                  href={PROFILE_CONFIG.contact.emailHref}
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7DD3FC]/20 bg-white/[0.04] text-[#7DD3FC] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/10"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#7DD3FC]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-name-error" : undefined
                      }
                      placeholder="Your full name"
                      className={cn(
                        "mt-2 w-full rounded-xl border bg-[#06111F]/80 px-4 py-3 text-sm text-[#F0F9FF] placeholder-[#94A3B8]/55 transition-colors focus:outline-none",
                        fieldErrors.name
                          ? "border-rose-400/70 focus:border-rose-400"
                          : "border-[#7DD3FC]/20 focus:border-[#38BDF8]"
                      )}
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#7DD3FC]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-email-error" : undefined
                      }
                      placeholder="you@domain.com"
                      className={cn(
                        "mt-2 w-full rounded-xl border bg-[#06111F]/80 px-4 py-3 text-sm text-[#F0F9FF] placeholder-[#94A3B8]/55 transition-colors focus:outline-none",
                        fieldErrors.email
                          ? "border-rose-400/70 focus:border-rose-400"
                          : "border-[#7DD3FC]/20 focus:border-[#38BDF8]"
                      )}
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-[#7DD3FC]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? "contact-subject-error" : undefined
                    }
                    placeholder="Security assessment, collaboration, or opportunity"
                    className={cn(
                      "mt-2 w-full rounded-xl border bg-[#06111F]/80 px-4 py-3 text-sm text-[#F0F9FF] placeholder-[#94A3B8]/55 transition-colors focus:outline-none",
                      fieldErrors.subject
                        ? "border-rose-400/70 focus:border-rose-400"
                        : "border-[#7DD3FC]/20 focus:border-[#38BDF8]"
                    )}
                  />
                  {fieldErrors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#7DD3FC]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    placeholder="Share details about your inquiry..."
                    className={cn(
                      "mt-2 w-full resize-y rounded-xl border bg-[#06111F]/80 px-4 py-3 text-sm text-[#F0F9FF] placeholder-[#94A3B8]/55 transition-colors focus:outline-none",
                      fieldErrors.message
                        ? "border-rose-400/70 focus:border-rose-400"
                        : "border-[#7DD3FC]/20 focus:border-[#38BDF8]"
                    )}
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div aria-live="polite">
                  {status === "success" && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-400/10 p-3.5 text-xs text-emerald-200 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{statusMessage}</span>
                    </div>
                  )}

                  {status === "error" && statusMessage && (
                    <div className="flex flex-col gap-2 rounded-xl border border-rose-400/35 bg-rose-400/10 p-3.5 text-xs text-rose-200 sm:text-sm">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{statusMessage}</span>
                      </div>
                      <a
                        href={`${PROFILE_CONFIG.contact.emailHref}?subject=${encodeURIComponent(
                          form.subject || "Portfolio Inquiry"
                        )}`}
                        className="ml-6 inline-flex w-fit items-center gap-1.5 font-mono text-xs text-[#7DD3FC] underline underline-offset-4 hover:text-[#22D3EE]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open direct email client</span>
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    Server-side validation &amp; delivery enabled.
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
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
                  </Button>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
