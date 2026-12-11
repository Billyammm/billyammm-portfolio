"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projects, type Project, type ProjectFilter } from "@/data/portfolio";
import ProjectModal, { ProjectLinks, ProjectPreview } from "./ProjectModal";
import { Reveal, SectionHeading, ease } from "./ui";

const FILTERS: ("All" | ProjectFilter)[] = ["All", "Mobile", "Web"];

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const shown = filter === "All" ? projects : projects.filter((p) => p.filters.includes(filter));

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Selected work" title="My Projects" />

      <Reveal className="mb-12 flex justify-center">
        <div role="group" aria-label="Filter projects" className="liquid-glass-pill flex gap-1 p-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`relative isolate min-h-10 rounded-full px-5 text-sm font-medium transition-colors duration-200 ${
                filter === f ? "text-ink" : "text-white/65 hover:text-white"
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
              transition={{ duration: 0.5, ease }}
            >
              <article className="liquid-glass flex h-full flex-col p-2">
                <div className="h-48">
                  <ProjectPreview kind={p.preview} />
                </div>
                <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">{p.kind}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{p.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/65">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <button
                      type="button"
                      onClick={() => setSelected(p)}
                      className="press group inline-flex min-h-10 items-center gap-2 rounded-full bg-white/[0.07] px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-ink"
                    >
                      Read More
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                    <ProjectLinks project={p} />
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
