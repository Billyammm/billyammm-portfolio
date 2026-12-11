"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";
import { Monogram, ease } from "./ui";

type Mode = "dev" | "gamer";

// The mode lives on <html data-mode>; an inline script in layout.tsx restores it before paint.
const subscribe = (cb: () => void) => {
  window.addEventListener("modechange", cb);
  return () => window.removeEventListener("modechange", cb);
};
const getMode = (): Mode => (document.documentElement.dataset.mode === "gamer" ? "gamer" : "dev");

function setMode(mode: Mode) {
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem("mode", mode);
  } catch {}
  window.dispatchEvent(new Event("modechange"));
}

function ModeSwitch() {
  const mode = useSyncExternalStore(subscribe, getMode, () => "dev" as Mode);
  return (
    <div
      role="group"
      aria-label="Accent mode"
      className="flex rounded-full border border-white/10 bg-black/40 p-1 font-mono text-[11px] font-semibold tracking-[0.18em]"
    >
      {(["dev", "gamer"] as const).map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => setMode(m)}
          aria-pressed={mode === m}
          className={`relative isolate min-h-9 rounded-full px-3.5 uppercase transition-colors duration-200 ${
            mode === m ? "text-ink" : "text-white/60 hover:text-white"
          }`}
        >
          {mode === m && (
            <motion.span
              layoutId="mode-thumb"
              className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_0_18px_var(--glow)]"
              transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
            />
          )}
          {m}
        </button>
      ))}
    </div>
  );
}

const NAV_OFFSET = 96; // matches section scroll-margin-top (6rem) under the floating navbar

/** Eased glide to an in-page anchor; any wheel/touch/key input hands control back to the user. */
function glideTo(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return false;
  const to = hash === "#home" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET);
  history.pushState(null, "", hash);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: to, behavior: "instant" });
    return true;
  }
  const distance = Math.abs(to - window.scrollY);
  const controls = animate(window.scrollY, to, {
    duration: Math.min(1.4, 0.5 + distance / 3000),
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (y) => window.scrollTo({ top: y, behavior: "instant" }),
  });
  const stop = () => controls.stop();
  const events = ["wheel", "touchstart", "keydown"] as const;
  events.forEach((ev) => window.addEventListener(ev, stop, { once: true, passive: true }));
  controls.then(() => events.forEach((ev) => window.removeEventListener(ev, stop)));
  return true;
}

/** Tracks which section sits under the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState("#home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  // One delegated handler gives every in-page link (nav, drawer, Hire Me, footer) the same glide.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (hash && hash.length > 1 && glideTo(hash)) e.preventDefault();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Primary"
        className="liquid-glass-pill mx-auto flex max-w-5xl items-center justify-between gap-3 bg-ink/40 py-2 pl-2.5 pr-2"
      >
        <a href="#home" className="flex items-center gap-2.5 rounded-full pr-2" aria-label="Billyammm, back to top">
          <Monogram className="size-9 text-white" />
          <span className="hidden font-display text-[15px] font-bold tracking-tight sm:block">Billyammm</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={`relative isolate block rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                  active === l.href ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {active === l.href && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_0_20px_-6px_var(--glow)]"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.55 }}
                  >
                    <span className="absolute inset-x-3 -bottom-px h-px bg-accent" />
                  </motion.span>
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ModeSwitch />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="press grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-ink/95 px-6 pb-10 pt-6 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <div className="flex items-center justify-between">
              <Monogram className="size-10 text-white" />
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="press grid size-11 place-items-center rounded-full border border-white/10 bg-white/5"
              >
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-16 flex flex-col gap-2">
              {[...navLinks, { label: "Contact", href: "#contact" }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-2 font-display text-4xl font-bold tracking-tight text-white/90 hover:text-accent sm:text-5xl"
                  >
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mt-auto font-mono text-xs tracking-[0.3em] text-white/40">BILLYAMMM // FWYDRICE</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
