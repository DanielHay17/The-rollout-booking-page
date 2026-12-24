import * as React from "react";

import { cn } from "@/lib/utils";

type NodeRef = React.RefObject<HTMLElement | null>;

/**
 * A pulse of light that travels along a line from one element to another.
 * Adapted from 21st.dev/@abushaidislam7/components/animated-beam-integration:
 * brand colours, and a CSS animation so it needs no library and stops for
 * people who ask for less motion.
 */
export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  delay = 0,
  className,
}: {
  containerRef: NodeRef;
  fromRef: NodeRef;
  toRef: NodeRef;
  curvature?: number;
  delay?: number;
  className?: string;
}) {
  const id = React.useId();
  const [line, setLine] = React.useState<{ w: number; h: number; x1: number; y1: number; x2: number; y2: number }>();

  React.useEffect(() => {
    const box = containerRef.current;
    if (!box) return;
    const measure = () => {
      if (!fromRef.current || !toRef.current) return;
      const c = box.getBoundingClientRect();
      const a = fromRef.current.getBoundingClientRect();
      const b = toRef.current.getBoundingClientRect();
      setLine({
        w: c.width,
        h: c.height,
        x1: a.left - c.left + a.width / 2,
        y1: a.top - c.top + a.height / 2,
        x2: b.left - c.left + b.width / 2,
        y2: b.top - c.top + b.height / 2,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [containerRef, fromRef, toRef]);

  if (!line) return null;
  const { w, h, x1, y1, x2, y2 } = line;
  const d = `M ${x1},${y1} Q ${(x1 + x2) / 2},${(y1 + y2) / 2 - curvature} ${x2},${y2}`;

  return (
    <svg
      fill="none"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="25%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="#2f7a6b" />
        </linearGradient>
      </defs>
      <path d={d} stroke="var(--primary)" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
      {/* pathLength makes every line 200 units long, so one pulse fits any size. */}
      <path
        d={d}
        pathLength={200}
        stroke={`url(#${id})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="45 200"
        className="animate-beam motion-reduce:hidden"
        style={{ animationDelay: `${delay}s` }}
      />
    </svg>
  );
}
