"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, Download } from "lucide-react";
import Link from "next/link";
import { heroRoles, identity } from "@/data/portfolio";
import { SocialAction, ease, socials } from "./ui";

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const typed = !deleting && text === word;
    const cleared = deleting && text === "";
    const t = setTimeout(
      () => {
        if (typed) setDeleting(true);
        else if (cleared) {
          setDeleting(false);
          setIndex((index + 1) % words.length);
        } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      },
      typed ? 1800 : cleared ? 300 : deleting ? 30 : 60,
    );
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return text;
}

const START = 1.5; // hero choreography starts as the preloader exits
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: START + delay, ease },
});

function AvatarArt() {
  return (
    <svg viewBox="0 0 400 500" className="size-full" role="img" aria-label="Geometric developer avatar wearing a gaming headset">
      <defs>
        <linearGradient id="av-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14161f" />
          <stop offset="1" stopColor="#070709" />
        </linearGradient>
        <radialGradient id="av-glow" cx="0.5" cy="0.42" r="0.5">
          <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.35 }} />
          <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#av-bg)" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="500" stroke="white" strokeOpacity="0.04" />
      ))}
      <circle cx="200" cy="215" r="190" fill="url(#av-glow)" />
      {/* shoulders */}
      <path d="M50 500c10-95 75-140 150-140s140 45 150 140Z" fill="#161922" stroke="white" strokeOpacity="0.12" />
      <path d="m160 364 40 52 40-52" fill="none" className="stroke-accent" strokeWidth="4" strokeLinejoin="round" />
      <rect x="176" y="296" width="48" height="74" rx="14" fill="#1b1e28" />
      {/* head */}
      <path d="M200 118 268 158l8 86-36 60-40 16-40-16-36-60 8-86Z" fill="#1f2330" stroke="white" strokeOpacity="0.16" />
      <path d="m200 118 68 40-68 22-68-22Z" fill="white" fillOpacity="0.04" />
      {/* hair */}
      <path d="m128 172 20-62 52-20 56 14 26 58-20-12-24-22-38 8-40-8-18 24Z" fill="#0b0c11" />
      {/* visor */}
      <rect x="136" y="196" width="128" height="34" rx="17" className="fill-accent" fillOpacity="0.92" />
      <rect x="150" y="203" width="56" height="5" rx="2.5" fill="white" fillOpacity="0.55" />
      {/* headset */}
      <path d="M116 214c0-110 168-110 168 0" fill="none" stroke="#2b2f3c" strokeWidth="10" strokeLinecap="round" />
      <rect x="102" y="198" width="26" height="52" rx="11" fill="#2b2f3c" />
      <rect x="272" y="198" width="26" height="52" rx="11" fill="#2b2f3c" />
      <path d="M114 248c2 34 34 50 66 46" fill="none" stroke="#2b2f3c" strokeWidth="5" strokeLinecap="round" />
      <circle cx="182" cy="294" r="6" className="fill-accent" />
      {/* chest glyph */}
      <text x="200" y="462" textAnchor="middle" fontFamily="var(--font-jetbrains)" fontSize="30" className="fill-accent" fillOpacity="0.85">
        {"</>"}
      </text>
    </svg>
  );
}

export default function Hero() {
  const role = useTypewriter(heroRoles);

  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-[100dvh] max-w-7xl items-center gap-20 px-6 pb-24 pt-36 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
    >
      <div>
        <motion.p {...rise(0)} className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
          <span className="h-px w-10 bg-accent" />
          Hi, I am
        </motion.p>
        <motion.h1
          {...rise(0.1)}
          className="mt-6 font-display text-[clamp(3.5rem,12vw,9rem)] font-bold leading-[0.95] tracking-[-0.045em]"
        >
          Billyammm<span className="text-accent">.</span>
        </motion.h1>
        <motion.div {...rise(0.2)} className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="font-display text-xl font-medium tracking-tight text-white/90 sm:text-2xl">{identity.fullName}</p>
          <span className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-xs text-white/60">
            <span className="size-1.5 rounded-full bg-accent" />
            aka {identity.igns.join(" · ")}
          </span>
        </motion.div>
        <motion.p {...rise(0.25)} className="mt-6 text-lg text-white/75 sm:text-xl">
          {identity.tagline}
        </motion.p>
        <motion.p
          {...rise(0.3)}
          className="mt-10 min-h-[2.6em] border-l-2 border-accent/60 pl-5 font-display text-xl text-white/80 sm:min-h-[1.4em] sm:text-2xl md:text-3xl"
        >
          <span className="sr-only">{heroRoles.join(". ")}</span>
          <span aria-hidden="true">
            {role}
            <span className="caret ml-0.5 text-accent">▍</span>
          </span>
        </motion.p>

        <motion.ul {...rise(0.4)} className="mt-12 flex gap-2 sm:gap-3" aria-label="Social links">
          {socials.map((s) => (
            // shrinks slightly on phones so all six stay on one row
            <li key={s.label} className="max-w-12 flex-1">
              <SocialAction
                social={s}
                className="liquid-glass press grid aspect-square w-full place-items-center rounded-[16px] text-white/80 hover:text-accent"
              >
                {(copied) => (copied ? <Check className="size-5 text-accent" /> : <s.icon className="size-5" />)}
              </SocialAction>
            </li>
          ))}
        </motion.ul>

        <motion.div {...rise(0.5)} className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="btn-accent press inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold">
            Hire Me
            <ArrowRight className="size-4" />
          </Link>
          <a
            href={identity.cvUrl}
            download
            className="liquid-glass-pill press inline-flex items-center gap-2 px-7 py-3.5 font-semibold text-white/90"
          >
            <Download className="size-4" />
            Download CV
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: START + 0.25, ease }}
        className="relative mx-auto w-full max-w-[420px]"
      >
        <div aria-hidden="true" className="portrait-halo" />
        <div className="liquid-glass p-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-ink">
            {identity.avatar ? (
              <>
                {/* the 2:3 photo is cropped to 4:5; 30% keeps the head in frame and trims mostly from the bottom */}
                <Image src={identity.avatar} alt={`Portrait of ${identity.fullName}`} fill priority sizes="(min-width: 1024px) 420px, 90vw" className="object-cover object-[50%_30%]" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink/70 to-transparent" />
              </>
            ) : (
              <AvatarArt />
            )}
          </div>
        </div>
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="liquid-glass-pill absolute -bottom-5 -left-3 flex items-center gap-2.5 whitespace-nowrap bg-ink/60 px-4 py-2.5 font-mono text-xs sm:-left-8"
        >
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative size-2 rounded-full bg-emerald-400" />
          </span>
          Full-Stack Developer · Web & Mobile
        </motion.div>
      </motion.div>
    </section>
  );
}
