"use client";

import { about, approach } from "@/data/portfolio";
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

      <div className="mt-28">
        <SectionHeading
          eyebrow="How I operate"
          title="Five steps. Any situation."
          sub="The same process, whatever the project, team or constraint."
        />
        <ol className="mx-auto grid max-w-3xl auto-rows-fr gap-5 pl-6 sm:pl-10">
          {approach.map(({ label, title, body }) => (
            <li key={label} className="group relative">
              {/* runs from this dot to the next one: row height plus the gap */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-9.5 h-[calc(100%+1.25rem)] w-px -translate-x-1/2 bg-accent/40 group-last:hidden sm:-left-10"
              />
              <span
                aria-hidden="true"
                className="absolute -left-6 top-8 size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_16px_var(--glow)] group-last:shadow-[0_0_24px_8px_var(--glow)] sm:-left-10"
              />
              <Reveal className="h-full">
                <article className="liquid-glass h-full rounded-[20px] p-6 sm:p-7">
                  <p className="font-mono text-xs tracking-[0.15em] text-accent">{label}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-white/60">{body}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
