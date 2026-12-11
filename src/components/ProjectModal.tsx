"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GitHubIcon, ease } from "./ui";

/** Frosted glass dialog: Esc / backdrop closes, focus is trapped and restored. */
export function Modal({
  open,
  onClose,
  labelledBy,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("button, a, input, textarea")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onCloseRef.current();
      if (e.key !== "Tab" || !dialog) return;
      const items = dialog.querySelectorAll<HTMLElement>("button, a[href], input, textarea");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-ink/70 backdrop-blur-md" onClick={onClose} />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className="liquid-glass glass-static relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto bg-ink/80 p-6 sm:p-8"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } }}
            exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.15 } }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="press absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:text-white"
            >
              <X className="size-5" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Custom mini UI mockup per project, used as the card banner and modal hero. */
export function ProjectPreview({ kind }: { kind: Project["preview"] }) {
  const frame =
    "relative grid h-full place-items-center overflow-hidden rounded-[20px] bg-[radial-gradient(120%_90%_at_50%_0%,var(--glow),transparent_70%)] bg-ink";

  return (
    <div className={frame} aria-hidden="true">
      <Image src={kind} alt="" fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover object-top" />
    </div>
  );

}

/** Icon link with a small label that pops up on hover or keyboard focus. */
function LinkIcon({ href, label, tip, children }: { href: string; label: string; tip: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group/link press relative grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-accent hover:text-accent"
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-ink px-2 py-1 font-mono text-[11px] text-white opacity-0 shadow-lg transition-opacity group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
      >
        {tip}
      </span>
    </a>
  );
}

export function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {project.live && (
        <LinkIcon href={project.live} label={`${project.title} live site`} tip="Live site">
          <ExternalLink className="size-4" />
        </LinkIcon>
      )}
      {project.apk && (
        <LinkIcon href={project.apk} label={`${project.title} Android APK download`} tip="Download APK">
          <Download className="size-4" />
        </LinkIcon>
      )}
      {project.repo && (
        <LinkIcon href={project.repo} label={`${project.title} source code on GitHub`} tip="GitHub">
          <GitHubIcon className="size-4" />
        </LinkIcon>
      )}
    </div>
  );
}

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Modal open={project !== null} onClose={onClose} labelledBy="project-modal-title">
      {project && (
        <>
          <div className="h-52 sm:h-60">
            <ProjectPreview kind={project.preview} />
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-accent">{project.kind}</p>
          <h3 id="project-modal-title" className="mt-2 font-display text-3xl font-bold tracking-tight">
            {project.title}
          </h3>
          <p className="mt-4 leading-relaxed text-white/70">{project.description}</p>
          <h4 className="mt-7 font-mono text-xs uppercase tracking-[0.25em] text-white/45">Highlights</h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-white/80">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/70">
                  {s}
                </li>
              ))}
            </ul>
            <ProjectLinks project={project} />
          </div>
        </>
      )}
    </Modal>
  );
}
