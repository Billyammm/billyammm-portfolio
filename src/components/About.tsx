"use client";

import { about } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./ui";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <SectionHeading eyebrow="Who I am" title="About Me" sub={about.bio} />
      <div className="grid gap-5 sm:grid-cols-2">
        {about.pillars.map(({ title, body, icon: Icon }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <article className="liquid-glass h-full rounded-[20px] p-7">
              <span className="grid size-12 place-items-center rounded-[14px] border border-accent/30 bg-accent/10 text-accent">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-white/60">{body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
