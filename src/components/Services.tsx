"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./ui";

// Indices 0, 3 and 8 span two columns: 9 cards fill a 3 × 4 bento with no holes.
const WIDE = new Set([0, 3, 8]);

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="What I do"
        title="Services"
        sub="From first wireframe to production deploy. Hover or tap a card to light it up."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ title, body, icon: Icon }, i) => {
          const on = active === i;
          return (
            <Reveal key={title} delay={(i % 3) * 0.06} className={WIDE.has(i) ? "md:col-span-2" : ""}>
              <button
                type="button"
                aria-pressed={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`liquid-glass isolate flex h-full min-h-56 w-full flex-col overflow-hidden rounded-[20px] p-7 text-left ${
                  on ? "border-accent shadow-[0_24px_60px_-12px_var(--glow)]" : ""
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="service-fill"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-accent"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.55 }}
                  />
                )}
                <span className="flex w-full items-start justify-between">
                  <span
                    className={`grid size-12 place-items-center rounded-[14px] transition-colors duration-300 ${
                      on ? "bg-ink/15 text-ink" : "border border-accent/30 bg-accent/10 text-accent"
                    }`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums transition-colors duration-300 ${on ? "text-ink/70" : "text-white/35"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span
                  className={`mt-auto pt-8 font-display text-xl font-semibold leading-snug transition-colors duration-300 ${
                    on ? "text-ink" : "text-white"
                  }`}
                >
                  {title}
                </span>
                <span className={`mt-2 flex items-end justify-between gap-4 text-sm leading-relaxed transition-colors duration-300 ${on ? "text-ink/75" : "text-white/55"}`}>
                  {body}
                  <ArrowUpRight
                    aria-hidden="true"
                    className={`size-5 shrink-0 transition-transform duration-300 ${on ? "translate-x-0.5 -translate-y-0.5 text-ink" : "text-white/30"}`}
                  />
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
