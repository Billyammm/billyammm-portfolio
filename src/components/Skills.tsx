"use client";

import type { CSSProperties } from "react";
import { skills } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./ui";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Tech stack" title="Skills & Tools" sub="The technologies I use to design, build and ship web and mobile products." />
      {/* flex-wrap (not grid) so the last row of 13 tiles stays centered */}
      <ul className="flex flex-wrap justify-center gap-4">
        {skills.map(({ name, icon: Icon, color }, i) => (
          <li
            key={name}
            className="w-[calc((100%-2rem)/3)] sm:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-4rem)/5)]"
            style={{ "--brand": color } as CSSProperties}
          >
            <Reveal delay={(i % 5) * 0.05} className="h-full">
              <div className="liquid-glass group flex aspect-square flex-col items-center justify-center gap-3 rounded-[20px] p-3 text-center hover:-translate-y-1 hover:border-[var(--brand)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_20px_40px_rgba(0,0,0,0.45),0_0_36px_-6px_var(--brand)]">
                <Icon className="size-8 text-white/75 transition-colors duration-300 group-hover:text-[var(--brand)] sm:size-9" />
                <span className="text-xs font-medium text-white/80 sm:text-sm">{name}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
