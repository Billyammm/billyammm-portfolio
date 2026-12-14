"use client";

import { useEffect, useRef } from "react";

// Seeded, so the server and the browser draw the same scatter.
function scatter(seed: number, count: number, [r0, r1]: number[], [o0, o1]: number[]) {
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => ({
    cx: `${(next() * 100).toFixed(1)}%`,
    cy: `${(next() * 100).toFixed(1)}%`,
    r: (r0 + next() ** 2 * (r1 - r0)).toFixed(1),
    opacity: (o0 + next() * (o1 - o0)).toFixed(2),
  }));
}

// Farthest plane first. `pointer` is the px shift at the screen edge, `scroll` the px shift per scrolled px.
const planes = [
  { fill: "#fff", pointer: 8, scroll: 0.03, dots: scatter(11, 110, [0.6, 1.3], [0.15, 0.5]) },
  { fill: "var(--accent-2)", pointer: 20, scroll: 0.08, dots: scatter(23, 26, [1.3, 2.6], [0.4, 0.85]) },
  { fill: "url(#bokeh)", pointer: 44, scroll: 0.16, dots: scatter(47, 11, [14, 70], [0.05, 0.16]) },
];
const MAX_SCROLL_SHIFT = 200; // stays inside the 260px the planes extend below the screen

/** Depth field behind every page: dust and soft lights that shift with the cursor and scroll. */
export default function Backdrop() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0;
    let y = 0;
    let frame = 0;
    const draw = () => {
      frame = 0;
      planes.forEach((p, i) => {
        const el = root.current?.children[i] as HTMLElement | undefined;
        if (!el) return;
        const up = Math.min(window.scrollY * p.scroll, MAX_SCROLL_SHIFT);
        el.style.transform = reduce.matches ? "" : `translate(${-x * p.pointer}px, ${-y * p.pointer - up}px)`;
      });
    };
    const queue = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // on touch screens only scrolling moves the planes
      x = (e.clientX / window.innerWidth) * 2 - 1;
      y = (e.clientY / window.innerHeight) * 2 - 1;
      queue();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    reduce.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", queue);
      reduce.removeEventListener("change", queue);
    };
  }, []);

  return (
    // phones show half the dots: the full set crowds the text
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-1 overflow-hidden max-sm:[&_circle:nth-of-type(even)]:hidden"
    >
      {planes.map((p, i) => (
        <svg key={i} fill={p.fill} className="absolute -left-15 -top-15 h-[calc(100%+320px)] w-[calc(100%+120px)] will-change-transform">
          {i === 2 && (
            <radialGradient id="bokeh">
              <stop offset="0.55" style={{ stopColor: "var(--stage)" }} />
              <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
            </radialGradient>
          )}
          {p.dots.map((d, j) => (
            <circle key={j} {...d} />
          ))}
        </svg>
      ))}
    </div>
  );
}
