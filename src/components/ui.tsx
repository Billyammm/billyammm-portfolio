"use client";

import type { ComponentType, ReactNode, SVGProps } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { identity } from "@/data/portfolio";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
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

export const socials: {
  label: string;
  href: string;
  handle: string;
  icon: ComponentType<{ className?: string }>;
}[] = [
  { label: "GitHub", href: identity.github, handle: "@Billyammm", icon: GitHubIcon },
  { label: "LinkedIn", href: identity.linkedin, handle: "in/billyammm", icon: LinkedInIcon },
  { label: "Discord", href: identity.discord, handle: identity.igns[0], icon: DiscordIcon },
  { label: "Email", href: `mailto:${identity.email}`, handle: identity.email, icon: Mail },
];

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
