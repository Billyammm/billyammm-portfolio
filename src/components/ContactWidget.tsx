"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, MessageCircle, X } from "lucide-react";
import { identity } from "@/data/portfolio";
import { Monogram, SocialAction, ease, socials } from "./ui";

/** Floating contact button. The contact page already lists the same links, so it is hidden there. */
export default function ContactWidget() {
  const pathname = usePathname();
  // keyed by page so navigating closes the panel
  return pathname === "/contact" ? null : <Launcher key={pathname} />;
}

function Launcher() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The button comes first in the DOM so Tab moves from it into the panel drawn above it.
  return (
    <div ref={rootRef} className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close contact panel" : "Contact me"}
        aria-expanded={open}
        aria-controls={open ? "contact-panel" : undefined}
        className="btn-accent press grid size-14 place-items-center rounded-full"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="contact-panel"
            role="group"
            aria-label="Contact links"
            className="absolute bottom-full right-0 mb-3 max-h-[calc(100dvh-11rem)] w-[min(22rem,calc(100vw-2rem))] origin-bottom-right overflow-y-auto rounded-[28px] border border-white/15 bg-ink/90 p-4 shadow-2xl backdrop-blur-xl"
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.2, duration: 0.45 } }}
            exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.15 } }}
          >
            <div className="flex items-center gap-3">
              <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-accent">
                {identity.avatar ? (
                  // zoomed to the face: the photo is a half-body portrait
                  <Image src={identity.avatar} alt="" fill sizes="96px" className="origin-[53%_20%] scale-200 object-cover object-top" />
                ) : (
                  <Monogram className="size-8 text-white" />
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display font-semibold">{identity.fullName}</p>
                <p className="font-mono text-xs text-accent">{identity.name}</p>
              </div>
            </div>

            <motion.p
              className="mt-4 rounded-[18px] rounded-tl-md border border-white/10 bg-white/[0.07] px-4 py-3 text-sm leading-relaxed text-white/85"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.35, ease }}
            >
              Hi, I&apos;m Billy! Have a project or an opportunity in mind? Here&apos;s where to reach me.
            </motion.p>

            <ul className="mt-3 space-y-1">
              {socials.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 + i * 0.04, duration: 0.35, ease }}
                >
                  <SocialAction
                    social={s}
                    className="press group flex w-full items-center gap-3 rounded-[16px] p-2 text-left transition-colors hover:bg-white/[0.07] focus-visible:-outline-offset-2"
                  >
                    {(copied) => {
                      const Action = !s.copy ? ArrowUpRight : copied ? Check : Copy;
                      return (
                        <>
                          <span className="grid size-10 shrink-0 place-items-center rounded-[12px] border border-white/10 bg-white/5 text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
                            <s.icon className="size-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold">{s.label}</span>
                            <span aria-live="polite" className="block truncate text-xs text-white/60">
                              {copied ? "Copied to clipboard" : s.handle}
                            </span>
                          </span>
                          <Action className={`mr-1 size-4 shrink-0 transition-colors group-hover:text-accent ${copied ? "text-accent" : "text-white/40"}`} />
                        </>
                      );
                    }}
                  </SocialAction>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
