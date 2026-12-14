"use client";

import { useState, type ComponentType, type ReactNode, type SVGProps } from "react";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { identity } from "@/data/portfolio";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3" />
    </svg>
  );
}

export function DiscordIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M19.6 5.3A17 17 0 0 0 15.3 4l-.5 1.1a15.7 15.7 0 0 0-5.6 0L8.7 4a17 17 0 0 0-4.3 1.3C1.7 9.4 1 13.4 1.3 17.3A17.2 17.2 0 0 0 6.6 20l1.1-1.8c-.6-.2-1.2-.5-1.8-.9l.4-.3a12.3 12.3 0 0 0 11.4 0l.4.3c-.6.4-1.2.7-1.8.9l1.1 1.8a17.1 17.1 0 0 0 5.3-2.7c.4-4.5-.7-8.5-3.1-12ZM8.5 11.8a1.6 1.75 0 1 0 0 3.5 1.6 1.75 0 0 0 0-3.5Zm7 0a1.6 1.75 0 1 0 0 3.5 1.6 1.75 0 0 0 0-3.5Z"
      />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

/** Geometric "B" monogram inside a hexagon. `draw` animates the strokes in. */
export function Monogram({ className = "", draw = false }: { className?: string; draw?: boolean }) {
  const stroke = (delay: number) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] as const },
        }
      : {};
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <motion.path
        d="M24 3 43 14v20L24 45 5 34V14Z"
        className="fill-accent/10 stroke-accent"
        strokeWidth="2.2"
        strokeLinejoin="round"
        {...stroke(0)}
      />
      <motion.path
        d="M17 14h9.5l5 5-5 5H17m0 0h10.5l5 5.5-5 5.5H17V14"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        {...stroke(0.35)}
      />
    </svg>
  );
}

export function externalProps(href: string) {
  return href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** A contact channel: `href` opens a link, `copy` copies text to the clipboard instead. */
export type Social = {
  label: string;
  handle: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  copy?: string;
};

export const socials: Social[] = [
  { label: "Facebook", href: identity.facebook, handle: "billyamfriedrice", icon: FacebookIcon },
  { label: "Instagram", href: identity.instagram, handle: "@billyammm", icon: InstagramIcon },
  { label: "Phone", href: `tel:${identity.phone.replace(/\s/g, "")}`, handle: identity.phone, icon: Phone },
  { label: "Email", href: `mailto:${identity.email}`, handle: identity.email, icon: Mail },
  { label: "Discord", copy: identity.discord, handle: identity.discord, icon: DiscordIcon },
  { label: "GitHub", href: identity.github, handle: "@Billyammm", icon: GitHubIcon },
];

/** Renders a social as a link, or as a copy button; `children` receives whether it was just copied. */
export function SocialAction({
  social,
  className,
  children,
}: {
  social: Social;
  className: string;
  children: (copied: boolean) => ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  if (social.copy) {
    const text = social.copy;
    return (
      <button
        type="button"
        aria-label={`Copy ${social.label} username ${text}`}
        className={className}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // clipboard blocked (e.g. insecure context): the handle stays visible to copy by hand
          }
        }}
      >
        {children(copied)}
      </button>
    );
  }
  const href = social.href ?? "#";
  return (
    <a href={href} aria-label={`${social.label}: ${social.handle}`} {...externalProps(href)} className={className}>
      {children(false)}
    </a>
  );
}

export const ease = [0.22, 1, 0.36, 1] as const;

/* Opacity + translate only: a filter on an ancestor would break the children's backdrop-filter glass. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
