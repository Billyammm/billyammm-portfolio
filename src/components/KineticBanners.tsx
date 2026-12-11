"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const nodes: [number, number][] = [
  [40, 160], [120, 60], [150, 220], [240, 120], [300, 250], [360, 50], [420, 170], [500, 90],
  [540, 250], [610, 150], [680, 60], [720, 230], [800, 120], [860, 40], [900, 210], [960, 110],
];
const edges = nodes.flatMap(([x1, y1], i) =>
  nodes
    .slice(i + 1)
    .filter(([x2, y2]) => Math.hypot(x2 - x1, y2 - y1) < 160)
    .map(([x2, y2]) => [x1, y1, x2, y2] as const),
);

const Eyebrow = ({ children }: { children: string }) => (
  <p className="text-center font-mono text-xs tracking-[0.45em] text-white/50">{children}</p>
);

export function BuildBanner() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["-8%", "6%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["8%", "-6%"]);

  return (
    <section ref={ref} aria-label="More than websites" className="overflow-hidden py-24 md:py-36">
      <Eyebrow>MORE THAN WEBSITES</Eyebrow>
      <h2 className="mt-6 font-display text-[clamp(3rem,13vw,12rem)] font-bold leading-[0.85] tracking-[-0.05em]">
        <motion.span style={reduce ? undefined : { x: x1 }} className="block whitespace-nowrap text-center">
          I DON&apos;T JUST
        </motion.span>
        <motion.span
          style={reduce ? undefined : { x: x2 }}
          className="block text-center text-accent [text-shadow:0_0_60px_var(--glow)]"
        >
          BUILD.
        </motion.span>
      </h2>
    </section>
  );
}

export function PerformanceBanner() {
  return (
    <section aria-label="Performance in motion" className="overflow-hidden py-24 md:py-32">
      <Eyebrow>PERFORMANCE</Eyebrow>
      <div className="mx-auto mt-10 max-w-6xl px-6">
        <svg viewBox="0 0 1000 300" aria-hidden="true" className="h-auto w-full [filter:drop-shadow(0_0_8px_var(--glow))]">
          {edges.map(([a, b, c, d], i) => (
            <motion.line
              key={i}
              x1={a}
              y1={b}
              x2={c}
              y2={d}
              className="stroke-accent"
              strokeOpacity={0.45}
              strokeWidth={1.2}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: i * 0.04 }}
            />
          ))}
          {nodes.map(([x, y], i) => (
            <g key={i}>
              {i % 4 === 0 && <circle cx={x} cy={y} r={14} className="stroke-accent" strokeOpacity={0.25} fill="none" />}
              <motion.circle
                cx={x}
                cy={y}
                r={i % 4 === 0 ? 6 : 3.5}
                className="fill-accent"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: (i % 5) * 0.4 }}
              />
            </g>
          ))}
        </svg>
        <h2 className="-mt-4 text-center font-display text-[clamp(2.5rem,9vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.045em]">
          PERFORMANCE <span className="text-gradient">IN MOTION</span>
        </h2>
      </div>
    </section>
  );
}
