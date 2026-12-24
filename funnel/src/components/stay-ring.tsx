import * as React from "react";

const RADIUS = 52;
const LENGTH = 2 * Math.PI * RADIUS;

/** A ring filled to `percent`, which fills up when it scrolls into view. */
export function StayRing({ percent }: { percent: number }) {
  const box = React.useRef<HTMLDivElement>(null);
  const [waiting, setWaiting] = React.useState(false);

  React.useEffect(() => {
    if (!box.current || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setWaiting(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWaiting(false);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="relative h-[4.5rem] w-[4.5rem] shrink-0" aria-hidden="true">
      <svg viewBox="0 0 120 120" fill="none" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={RADIUS} stroke="var(--primary)" strokeOpacity="0.2" strokeWidth="11" />
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          stroke="var(--primary)"
          strokeWidth="11"
          strokeDasharray={LENGTH}
          strokeDashoffset={waiting ? LENGTH : LENGTH * (1 - percent / 100)}
          className="transition-[stroke-dashoffset] duration-[1400ms] ease-out motion-reduce:transition-none"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-serif text-xl font-bold">
        {percent}%
      </span>
    </div>
  );
}
