"use client";

import Image from "next/image";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { credentialTiers, identity, type Credential, type CredentialTier } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./ui";

const linkClass =
  "inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-medium text-white/80 transition-colors hover:border-accent hover:text-accent";

function CredentialLinks({ item }: { item: Credential }) {
  if (!item.verify && !item.certificate) return null;
  return (
    <span className="flex flex-wrap gap-2">
      {item.verify && (
        <a href={item.verify} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${item.name} on Credly`} className={linkClass}>
          <ShieldCheck className="size-3.5" />
          Verify on Credly
        </a>
      )}
      {item.certificate && (
        <a href={item.certificate} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${item.name}`} className={linkClass}>
          <FileText className="size-3.5" />
          View certificate
        </a>
      )}
    </span>
  );
}

/** Skill chips as Credly lists them; `max` truncates with a "+N" count. */
function SkillChips({ skills, max, className = "" }: { skills?: string[]; max?: number; className?: string }) {
  if (!skills?.length) return null;
  const shown = max ? skills.slice(0, max) : skills;
  const rest = skills.length - shown.length;
  return (
    <ul aria-label="Verified skills" className={`flex flex-wrap gap-1.5 ${className}`}>
      {shown.map((s) => (
        <li key={s} className="rounded-full border border-accent/20 bg-accent/[0.07] px-2.5 py-0.5 text-[11px] text-white/75">
          {s}
        </li>
      ))}
      {rest > 0 && (
        <li className="px-1 py-0.5 font-mono text-[11px] text-white/40" title={skills.slice(max).join(", ")}>
          +{rest} more
        </li>
      )}
    </ul>
  );
}

/** Badge image when there is one, otherwise the item's icon in an accent tile. */
function Mark({ item, size }: { item: Credential; size: string }) {
  if (item.image)
    return (
      <div className={`relative shrink-0 ${size}`}>
        <Image src={item.image} alt={`${item.name} badge`} fill sizes="112px" className="object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)]" />
      </div>
    );
  const Icon = item.icon ?? ShieldCheck;
  return (
    <div className={`grid shrink-0 place-items-center rounded-[18px] border border-accent/30 bg-accent/10 text-accent ${size}`}>
      <Icon className="size-1/2" strokeWidth={1.5} />
    </div>
  );
}

function FeatureCard({ item }: { item: Credential }) {
  return (
    <article className="liquid-glass flex h-full flex-col gap-6 rounded-[20px] border-accent/40 p-6 shadow-[0_20px_50px_-20px_var(--glow)] sm:flex-row sm:items-start sm:p-7">
      <Mark item={item} size="size-24 sm:size-28" />
      <div className="min-w-0">
        {item.level && <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">{item.level}</p>}
        <h4 className="mt-1.5 font-display text-lg font-semibold leading-snug sm:text-xl">{item.name}</h4>
        <p className="mt-1 text-sm text-white/60">{item.issuer}</p>
        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-white/55">
          <ShieldCheck className="size-3.5 text-emerald-400" />
          {item.date}
        </p>
        <SkillChips skills={item.skills} className="mt-4" />
        <div className="mt-5">
          <CredentialLinks item={item} />
        </div>
      </div>
    </article>
  );
}

function CourseCard({ item }: { item: Credential }) {
  return (
    <article className="liquid-glass flex h-full flex-col gap-5 rounded-[20px] p-5 sm:flex-row sm:items-start sm:p-6">
      <Mark item={item} size="size-20" />
      <div className="min-w-0">
        <h4 className="font-display text-lg font-semibold leading-snug">{item.name}</h4>
        <p className="mt-1 text-sm text-white/60">{item.issuer}</p>
        <p className="mt-1.5 font-mono text-xs text-white/50">{item.date}</p>
        <SkillChips skills={item.skills} max={8} className="mt-4" />
        <div className="mt-5">
          <CredentialLinks item={item} />
        </div>
      </div>
    </article>
  );
}

function BadgeTile({ item }: { item: Credential }) {
  return (
    <article className="liquid-glass group flex h-full flex-col items-center rounded-[20px] p-5 text-center">
      <div className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
        <Mark item={item} size="size-20" />
      </div>
      <h4 className="mt-4 text-sm font-semibold leading-snug">{item.name}</h4>
      <p className="mt-1 text-xs text-white/55">{item.issuer}</p>
      <p className="mt-1.5 font-mono text-[11px] text-white/40">{item.date}</p>
      <SkillChips skills={item.skills} max={2} className="mt-3 justify-center" />
      {item.verify && (
        <a
          href={item.verify}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${item.name} on Credly`}
          className="mt-auto inline-flex min-h-8 items-center gap-1 pt-3 text-xs font-medium text-accent hover:underline"
        >
          Verify <ArrowUpRight className="size-3.5" />
        </a>
      )}
    </article>
  );
}

function SeminarRow({ item }: { item: Credential }) {
  return (
    <article className="liquid-glass flex flex-col gap-4 rounded-[20px] p-5 sm:flex-row sm:items-center">
      <Mark item={item} size="size-12" />
      <div className="min-w-0 flex-1">
        <h4 className="font-semibold leading-snug">{item.name}</h4>
        <p className="mt-1 text-sm text-white/55">{item.issuer}</p>
      </div>
      <div className="flex items-center gap-3 sm:shrink-0">
        <span className="font-mono text-xs text-white/50">{item.date}</span>
        <CredentialLinks item={item} />
      </div>
    </article>
  );
}

function TierItems({ tier }: { tier: CredentialTier }) {
  const grid = {
    feature: "grid gap-5 md:grid-cols-2",
    card: "grid gap-5 md:grid-cols-2",
    tile: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5",
    row: "grid gap-4",
  }[tier.layout];
  const Item = { feature: FeatureCard, card: CourseCard, tile: BadgeTile, row: SeminarRow }[tier.layout];
  return (
    <ul className={grid}>
      {tier.items.map((item) => (
        <li key={item.name}>
          <Item item={item} />
        </li>
      ))}
    </ul>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Credentials"
        title="Certifications & Badges"
        sub="Ranked from industry certifications to professional development, earned through AWS, Cisco and the University of Batangas."
      />
      <ol className="space-y-16">
        {credentialTiers.map((tier, i) => (
          <li key={tier.title}>
            <Reveal>
              <header className="mb-7 flex items-end gap-5 border-b border-white/10 pb-5">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl font-bold leading-none tabular-nums text-transparent [-webkit-text-stroke:1.5px_var(--accent)] sm:text-6xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">
                    <span className="sr-only">Rank {i + 1}: </span>
                    {tier.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/55">{tier.caption}</p>
                </div>
                <span className="ml-auto hidden shrink-0 font-mono text-xs tabular-nums text-white/40 sm:block">
                  {tier.items.length} {tier.items.length === 1 ? "item" : "items"}
                </span>
              </header>
              <TierItems tier={tier} />
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className="mt-14 flex justify-center">
        <a
          href={identity.credly}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass-pill press inline-flex items-center gap-2 px-7 py-3.5 font-semibold text-white/90"
        >
          <ShieldCheck className="size-4 text-accent" />
          View all on Credly
          <ArrowUpRight className="size-4" />
        </a>
      </Reveal>
    </section>
  );
}
