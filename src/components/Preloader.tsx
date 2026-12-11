"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Monogram, ease } from "./ui";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduce ? 400 : 1700);
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.6, ease } }}
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow opacity-40 blur-[90px]"
          />
          <div className="relative flex flex-col items-center text-center">
            <Monogram draw className="size-20 text-white" />
            <motion.p
              className="mt-8 font-display text-3xl font-bold tracking-[0.35em] sm:text-4xl"
              initial={{ opacity: 0, y: 16, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.35em" }}
              transition={{ duration: 0.9, delay: 0.45, ease }}
            >
              BILLYAMMM
            </motion.p>
            <motion.p
              className="mt-3 font-mono text-[11px] tracking-[0.3em] text-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              FULL-STACK DEVELOPER // FWYDRICE
            </motion.p>
            <div className="mt-8 h-px w-40 overflow-hidden bg-white/10">
              <motion.div
                className="h-full origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
