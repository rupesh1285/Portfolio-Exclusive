import Image from "next/image";
import type { ReactNode } from "react";
import { PROJECTS, READINGS, RUN_TIMES, SITES, type Project } from "@/lib/site";
import FaultLab from "./FaultLab";

function Links({ title, live, code, liveLabel = "Open the live site" }: { title: string; live: string; code: string; liveLabel?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`${liveLabel}: ${title}`} className="inline-flex min-h-12 items-center bg-black px-6 font-medium text-white transition-colors hover:bg-black/80">{liveLabel}</a>
      <a href={code} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${title} on GitHub`} className="link inline-flex min-h-12 items-center">Code</a>
    </div>
  );
}

function Feature({ project: p, children, flip = false }: { project: Project; children: ReactNode; flip?: boolean }) {
  return (
    <article className="border-t border-black/20 pt-8 md:pt-12">
      <div className="reveal grid items-end gap-x-12 gap-y-4 lg:grid-cols-[1.15fr_1fr]">
        <h3 className="font-display text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.03] text-balance">{p.title}</h3>
        <p className="max-w-[34ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-snug text-black/80">{p.line}</p>
      </div>
      <div className="mt-9 grid gap-x-12 gap-y-10 lg:mt-12 lg:grid-cols-[1.15fr_1fr]">
        <div className={`reveal min-w-0 ${flip ? "lg:order-2" : ""}`}>{children}</div>
        <div className="reveal flex min-w-0 flex-col gap-8">
          <p className="max-w-[58ch] leading-relaxed text-black/75">{p.body}</p>
          <dl className="divide-y divide-black/15 border-y border-black/15">
            {p.stats.map((s) => (
              <div key={s.value} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3.5 sm:grid-cols-[8.5rem_1fr]">
                <dt className="order-2 text-[15px] leading-snug text-black/75">{s.label}</dt>
                <dd className="font-display text-[clamp(1.5rem,2.3vw,2.1rem)] leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-[58ch] text-[15px] leading-relaxed text-black/75">
            <strong className="font-semibold text-black">Where it falls short.</strong> {p.limit}
          </p>
          <p className="max-w-[58ch] font-mono text-[13px] leading-relaxed text-black/65">{p.stack}</p>
          <Links title={p.title} live={p.live} code={p.code} />
        </div>
      </div>
    </article>
  );
}

function LitmusStrips() {
  return (
    <div className="bg-[#dcd6ea] p-5 sm:p-8">
      <p className="text-lg text-[#24163f]">How sure is it that each message is an attack?</p>
      <ul className="mt-5 space-y-3">
        {READINGS.map((r) => {
          const attack = r.score > 50;
          return (
            <li key={r.text} className="grid grid-cols-[1fr_auto] items-center gap-4 bg-[#f6f3fb] p-4 text-[#24163f] sm:p-5" style={{ boxShadow: `inset 6px 0 0 ${attack ? "#d6336c" : "#3b5bdb"}` }}>
              <span className="min-w-0 pl-1.5">
                <span className="block font-serif text-[1.3rem] italic leading-tight sm:text-[1.5rem]">{r.text}</span>
                <span className="mt-1.5 block text-sm text-[#24163f]/75">{r.note}</span>
              </span>
              <span className="font-mono text-lg tabular-nums sm:text-xl">{r.score}%</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-[#24163f]/75">Real scores from the model that runs in the demo, one mistake included.</p>
    </div>
  );
}

function FinalistShot() {
  return (
    <div>
      <Image src="/work/finalist.webp" alt="Finalist workspace: the problem on the left, the code editor on the right" width={1920} height={1200} sizes="(min-width: 1024px) 50vw, 90vw" className="h-auto w-full" />
      <div className="bg-ink p-5 text-white sm:p-8">
        <p className="text-lg">Median time to compile and run Java</p>
        <div className="mt-4 space-y-3">
          {RUN_TIMES.map((t, i) => (
            <div key={t.label} className="grid grid-cols-[6.5rem_1fr_3rem] items-center gap-3 text-[15px]">
              <span className="text-white/75">{t.label}</span>
              <span className={`h-3 ${i ? "bg-white" : "bg-white/35"}`} style={{ width: `${(t.seconds / 8.2) * 100}%` }} />
              <span className="text-right font-mono tabular-nums">{t.seconds.toFixed(1)} s</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SceneTwo() {
  return (
    <section id="work" className="relative z-10 bg-stone text-[#0c0c0c]">
      <div className="wrap pb-24 pt-24 md:pb-36 md:pt-36">
        <h2 className="heading reveal">Selected work</h2>
        <div className="mt-14 space-y-20 md:mt-24 md:space-y-32">
          <Feature project={PROJECTS.rag}><FaultLab /></Feature>
          <Feature project={PROJECTS.litmus} flip><LitmusStrips /></Feature>
          <Feature project={PROJECTS.finalist}><FinalistShot /></Feature>
          <div className="border-t border-black/20 pt-8 md:pt-12">
            <h3 className="reveal font-display text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.03]">Websites</h3>
            <div className="mt-9 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:mt-12">
              {SITES.map((s) => (
                <article key={s.title} className="reveal flex flex-col">
                  <div className="overflow-hidden">
                    <Image src={s.image} alt={`Home page of ${s.title}`} width={1440} height={900} sizes="(min-width: 768px) 45vw, 90vw" className="h-auto w-full transition-transform duration-700 ease-out-expo hover:scale-[1.03]" />
                  </div>
                  <h4 className="mt-6 text-2xl font-medium">{s.title}</h4>
                  <p className="mt-2 max-w-[48ch] leading-relaxed text-black/75">{s.body}</p>
                  <p className="mb-6 mt-3 font-mono text-[13px] text-black/65">{s.stack}</p>
                  <div className="mt-auto"><Links title={s.title} live={s.live} code={s.code} /></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
