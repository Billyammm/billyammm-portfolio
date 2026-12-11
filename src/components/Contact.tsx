"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle, Send } from "lucide-react";
import { identity } from "@/data/portfolio";
import { Modal } from "./ProjectModal";
import { Reveal, SectionHeading, externalProps, socials } from "./ui";

const field =
  "mt-2 w-full rounded-[14px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-accent focus:outline-none";

function ContactForm() {
  const [sent, setSent] = useState(false);

  // No backend: compose the message in the visitor's own mail app.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Project inquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\nReply to: ${data.get("email")}`;
    window.location.href = `mailto:${identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <label className="block text-sm text-white/70">
        Name
        <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
      </label>
      <label className="block text-sm text-white/70">
        Email
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
      </label>
      <label className="block text-sm text-white/70">
        Message
        <textarea name="message" required rows={4} placeholder="Tell me about your project…" className={`${field} resize-none`} />
      </label>
      <button type="submit" className="btn-accent press inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold">
        <Send className="size-4" />
        Send message
      </button>
      <p className="text-center text-xs text-white/45" aria-live="polite">
        {sent ? "Your mail app should open with the message ready to send." : "Opens your email app with the message prefilled."}
      </p>
    </form>
  );
}

export default function Contact() {
  const [open, setOpen] = useState(false);

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Work Together"
        sub="Have a project in mind or an opportunity to discuss? Reach out and I will get back to you."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {socials.map(({ label, href, handle, icon: Icon }, i) => (
          <Reveal key={label} delay={i * 0.06}>
            <a
              href={href}
              {...externalProps(href)}
              className="liquid-glass group isolate flex items-center gap-4 overflow-hidden rounded-[20px] p-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100"
              />
              <span className="grid size-12 shrink-0 place-items-center rounded-[14px] border border-white/10 bg-white/5 text-accent transition-colors duration-300 group-hover:border-ink/20 group-hover:bg-ink/10 group-hover:text-ink">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-semibold transition-colors duration-300 group-hover:text-ink">{label}</span>
                <span className="block truncate text-sm text-white/55 transition-colors duration-300 group-hover:text-ink/70">{handle}</span>
              </span>
              <ArrowUpRight className="size-5 text-white/30 transition-colors duration-300 group-hover:text-ink" />
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-accent press inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold"
        >
          <MessageCircle className="size-5" />
          Start a Conversation
        </button>
      </Reveal>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="contact-modal-title">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">New message</p>
        <h3 id="contact-modal-title" className="mt-2 font-display text-3xl font-bold tracking-tight">
          Start a Conversation
        </h3>
        <ContactForm />
      </Modal>
    </section>
  );
}
