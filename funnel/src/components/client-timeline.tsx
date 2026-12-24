import * as React from "react";

import { config } from "@/config";
import { cn } from "@/lib/utils";

const { checkedOn, clients } = config.tutoring.retention;

const day = (iso: string) => Date.parse(iso) / 86_400_000;
const first = Math.min(...clients.map((client) => day(client.from)));
const span = day(checkedOn) - first;
const percent = (iso: string) => ((day(iso) - first) / span) * 100;

export const CLIENT_COUNT = clients.length;
export const CLIENTS_STILL_HERE = clients.filter((client) => !client.to).length;

/** The first of each month the chart covers. */
const MONTHS = ["2026-10-01", "2026-11-01", "2026-12-01"];

/**
 * One bar per client, from the day they joined. Bars for people who left stop
 * early and are paler. They carry no names or job types, so nobody can be
 * picked out. The heading beside it says the same in words.
 */
export function ClientTimeline() {
  const box = React.useRef<HTMLSpanElement>(null);
  const [waiting, setWaiting] = React.useState(false);

  // Bars grow in when they scroll into view. They stay drawn without JS support.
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
      { threshold: 0.3 },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={box} className="block" aria-hidden="true">
      <span className="relative block space-y-[3px]">
        {MONTHS.map((month) => (
          <span key={month} className="absolute inset-y-0 w-px bg-border" style={{ left: `${percent(month)}%` }} />
        ))}
        {clients.map((client, i) => (
          <span
            key={i}
            className={cn(
              "relative block h-[5px] origin-left rounded-full transition-transform duration-700 ease-out motion-reduce:transition-none",
              client.to ? "bg-primary/35" : "bg-primary",
              waiting && "scale-x-0",
            )}
            style={{
              marginLeft: `${percent(client.from)}%`,
              width: `${percent(client.to ?? checkedOn) - percent(client.from)}%`,
              transitionDelay: `${i * 45}ms`,
            }}
          />
        ))}
      </span>
      <span className="relative mt-2 block h-4 text-xs text-muted-foreground">
        {MONTHS.map((month) => (
          <span key={month} className="absolute" style={{ left: `${percent(month)}%` }}>
            {new Date(month).toLocaleDateString("en-AU", { month: "short", timeZone: "UTC" })}
          </span>
        ))}
        <span className="absolute right-0">Now</span>
      </span>
    </span>
  );
}
