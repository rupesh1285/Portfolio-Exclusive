"use client";

import { useState, type CSSProperties } from "react";
import { FAULTS, NORMAL_RUN } from "@/lib/site";

const right = (run: string) => run.split("1").length - 1;

function Run({ label, run }: { label: string; run: string }) {
  return (
    <div>
      <p className="mb-2.5 flex items-baseline justify-between gap-4 text-[15px] text-white/75">
        {label}
        <span className="font-mono text-white tabular-nums">{right(run)} of {run.length} right</span>
      </p>
      <div aria-hidden className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] sm:gap-1">
        {run.split("").map((r, i) => (
          <span key={i} className={`cell aspect-square ${r === "1" ? "bg-white/85" : "scale-[0.62] bg-fault"}`} style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}

/** Recorded results, not a simulation: 40 questions with one part broken, then with it swapped. */
export default function FaultLab() {
  const [picked, setPicked] = useState("matching");
  const fault = FAULTS.find((f) => f.id === picked) ?? FAULTS[0];

  return (
    <div className="bg-ink p-5 text-white sm:p-8">
      <p className="text-lg">Pick a part to break</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {FAULTS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={f.id === picked}
            onClick={() => setPicked(f.id)}
            className="min-h-11 border border-white/20 px-3 text-left font-mono text-sm text-white/80 transition-colors hover:border-white/60 hover:text-white aria-pressed:border-fault aria-pressed:bg-fault aria-pressed:text-white"
          >
            {f.id}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[15px] text-white/70">{fault.what}.</p>
      <div className="mt-7 space-y-6" aria-live="polite">
        <Run label={`With ${fault.id} broken`} run={fault.broken} />
        <Run label="After swapping it" run={fault.fixed} />
        <Run label="Healthy system" run={NORMAL_RUN} />
      </div>
      <p className="mt-6 text-sm leading-relaxed text-white/60">Each square is one of the same 40 questions. Red is a wrong answer. These are recorded results.</p>
    </div>
  );
}
