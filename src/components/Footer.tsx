"use client";

import Link from "next/link";
import { navLinks } from "@/data/portfolio";
import { Check } from "lucide-react";
import { SocialAction, socials } from "./ui";

const builds = ["Web Platforms", "Flutter Mobile Apps", "UI/UX & Front-End", "Databases & APIs", "Custom Systems"];

export default function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 pb-24 pt-12">
      <div className="liquid-glass glass-static p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="font-mono text-xs tracking-[0.4em] text-accent">THE LAST FRAME</p>
            <p className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]">
              Let&apos;s build
              <br />
              something
              <br />
              that <span className="text-accent">matters.</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 self-end">
            <nav aria-label="Footer">
              <h2 className="font-mono text-xs tracking-[0.3em] text-white/45">NAVIGATION</h2>
              <ul className="mt-3 space-y-1.5">
                {[...navLinks, { label: "Contact", href: "/contact" }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/70 transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="font-mono text-xs tracking-[0.3em] text-white/45">WHAT I BUILD</h2>
              <ul className="mt-3 space-y-1.5">
                {builds.map((b) => (
                  <li key={b}>
                    <Link href="/services" className="text-sm text-white/70 transition-colors hover:text-accent">
                      {b}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center font-mono text-[11px] tracking-[0.2em] text-white/45">
            DESIGNED &amp; BUILT BY BILLY JOE V. ALMIRO · BILLYAMMM // FWYDRICE
          </p>
          <ul className="grid grid-cols-3 gap-2 sm:flex">
            {socials.map((s) => (
              <li key={s.label}>
                <SocialAction
                  social={s}
                  className="liquid-glass press grid size-11 place-items-center rounded-[14px] text-white/70 hover:text-accent"
                >
                  {(copied) => (copied ? <Check className="size-4 text-accent" /> : <s.icon className="size-4" />)}
                </SocialAction>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
