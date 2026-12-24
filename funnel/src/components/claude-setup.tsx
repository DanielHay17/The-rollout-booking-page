import * as React from "react";
import { BookOpen, Check, FileText, FolderOpen, Users } from "lucide-react";

import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";

/** "What we set up together": the tools feeding Claude, its memory, its skills. */
export function ClaudeSetup() {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <Panel
        step={1}
        title="Your tools"
        body="We connect Claude to what you already use, so you stop copying and pasting."
        className="sm:col-span-2"
      >
        <ToolBeams />
      </Panel>
      <Panel
        step={2}
        title="A memory"
        body="Claude forgets between chats. We give it one place that holds your files, your data and how your business works."
      >
        <Rows rows={MEMORY} />
      </Panel>
      <Panel
        step={3}
        title="Skills"
        body="A skill is like an SOP. Once a job works, we save it, so Claude does it the same way next time."
      >
        <Rows rows={SKILL} joined />
      </Panel>
    </div>
  );
}

const MEMORY = [
  { icon: Users, label: "Your clients" },
  { icon: FolderOpen, label: "Your files and numbers" },
  { icon: BookOpen, label: "How you like things done" },
];

const SKILL = [
  { icon: FileText, label: "Open the approved claim" },
  { icon: FolderOpen, label: "Add it to the next pay run" },
  { icon: Check, label: "You check it" },
];

function Panel({
  step,
  title,
  body,
  className,
  children,
}: {
  step: number;
  title: string;
  body: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-md border bg-card", className)}>
      <div className="border-b bg-[#eef6f4]">{children}</div>
      <div className="px-4 py-4 sm:px-5">
        <h3 className="text-lg leading-snug font-bold">
          <span className="mr-2 text-primary-hover">{step}</span>
          {title}
        </h3>
        <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

/** Three rows that light up in turn. */
function Rows({ rows, joined }: { rows: typeof MEMORY; joined?: boolean }) {
  return (
    <ul className={cn("mx-auto flex h-52 max-w-[16rem] flex-col justify-center", joined ? "gap-0" : "gap-2.5")}>
      {rows.map(({ icon: Icon, label }, i) => (
        <li key={label}>
          {joined && i > 0 ? <span className="ml-6 block h-3.5 w-0.5 bg-primary/50" /> : null}
          <span
            className="flex animate-row-glow items-center gap-3 rounded-md border bg-card px-3.5 py-2.5 text-sm font-medium motion-reduce:animate-none"
            style={{ animationDelay: `${i * 1.5}s` }}
          >
            <Icon className="h-4 w-4 shrink-0 text-primary-hover" aria-hidden="true" />
            {label}
          </span>
        </li>
      ))}
    </ul>
  );
}

const LEFT = [
  { name: "Xero", logo: "xero" },
  { name: "Outlook", logo: "outlook" },
  { name: "Excel", logo: "excel" },
];
const RIGHT = [
  { name: "Gmail", logo: "gmail" },
  { name: "Google Drive", logo: "google-drive" },
  { name: "Meta Ads", logo: "meta" },
];
const CURVES = [-40, 0, 40];

function ToolBeams() {
  const box = React.useRef<HTMLDivElement>(null);
  const hub = React.useRef<HTMLDivElement>(null);
  const nodes = React.useMemo(
    () => [...LEFT, ...RIGHT].map(() => React.createRef<HTMLDivElement>()),
    [],
  );

  return (
    <div ref={box} className="relative px-4 py-7 sm:px-10 sm:py-8">
      {nodes.map((node, i) => (
        <AnimatedBeam
          key={i}
          containerRef={box}
          fromRef={node}
          toRef={hub}
          curvature={CURVES[i % 3]}
          delay={i * 0.45}
        />
      ))}
      <div className="relative mx-auto flex max-w-[34rem] items-center justify-between">
        <ToolColumn tools={LEFT} refs={nodes.slice(0, 3)} />
        {/* Lifted by half a label, to line up with the middle logos. */}
        <div className="-translate-y-[11px]">
          <div
            ref={hub}
            className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-primary bg-card p-4 ring-8 ring-primary/15 sm:h-24 sm:w-24 sm:p-5"
          >
            <img src="/assets/logos/claude.svg" alt="Claude" width={56} height={56} className="h-full w-full" />
          </div>
        </div>
        <ToolColumn tools={RIGHT} refs={nodes.slice(3)} />
      </div>
    </div>
  );
}

function ToolColumn({
  tools,
  refs,
}: {
  tools: typeof LEFT;
  refs: React.RefObject<HTMLDivElement | null>[];
}) {
  return (
    <ul className="w-20 space-y-4">
      {tools.map((tool, i) => (
        <li key={tool.name} className="flex flex-col items-center gap-1.5">
          <div
            ref={refs[i]}
            className="flex h-14 w-14 items-center justify-center rounded-xl border border-primary/50 bg-card p-3"
          >
            <img
              src={`/assets/logos/${tool.logo}.svg`}
              alt=""
              width={32}
              height={32}
              className="h-full w-full object-contain"
            />
          </div>
          <span className="rounded bg-[#eef6f4] px-1 text-xs font-medium whitespace-nowrap">{tool.name}</span>
        </li>
      ))}
    </ul>
  );
}
