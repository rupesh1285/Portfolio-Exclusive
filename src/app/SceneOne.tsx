import Image from "next/image";
import type { CSSProperties } from "react";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

function Name({ text, from, className = "" }: { text: string; from: number; className?: string }) {
  return (
    <span className={`block ${className}`}>
      {text.split("").map((c, i) => (
        <span key={i} className="char-in" style={{ "--i": from + i } as CSSProperties}>{c}</span>
      ))}
    </span>
  );
}

/** The real layers of the RAG project: the model on top, the search in the middle, the index below. */
function Layers() {
  const plate = "iso-layer border bg-black/60 p-4";
  const label = "font-mono text-[11px] text-white/60";
  return (
    <div aria-hidden className="rise-in absolute -right-16 top-[44%] hidden h-[34rem] w-[32rem] -translate-y-1/2 items-center justify-center [perspective:1200px] min-[1180px]:flex" style={delay("0.9s")}>
      <div className="iso relative size-72">
        <div className={`${plate} border-white/15`} style={{ "--z": "-60px" } as CSSProperties}>
          <p className={label}>Index</p>
          <div className="mt-5 grid grid-cols-8 gap-2">
            {Array.from({ length: 48 }, (_, i) => <span key={i} className={`aspect-square ${i % 7 === 3 ? "bg-white/45" : "bg-white/10"}`} />)}
          </div>
        </div>
        <div className={`${plate} border-white/25`} style={{ "--z": "45px", animationDelay: "-1s" } as CSSProperties}>
          <p className={label}>Search</p>
          <div className="mt-6 space-y-3">
            {[92, 74, 61, 40, 22].map((w) => <span key={w} className="block h-3 bg-white/20" style={{ width: `${w}%` }} />)}
          </div>
        </div>
        <div className={`${plate} border-white/45`} style={{ "--z": "150px", animationDelay: "-2s" } as CSSProperties}>
          <p className={label}>Model</p>
          <div className="mt-8 flex h-32 items-end gap-2">
            {[20, 34, 88, 46, 28, 62, 18, 38].map((h, i) => <span key={i} className="flex-1 bg-white/25" style={{ height: `${h}%` }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SceneOne() {
  return (
    <section id="top" className="hero-pin hero relative overflow-hidden bg-ink">
      <div className="hero-leave absolute inset-0">
        <div aria-hidden className="grid-lines absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_65%_55%,rgb(245_242_228/0.13),transparent_60%)]" />
        <Layers />

        <div className="rise-in absolute bottom-0 right-1/2 aspect-[733/766] h-[min(46svh,100vw)] translate-x-1/2 md:right-[2vw] md:h-[min(84svh,50vw)] md:translate-x-0 min-[1180px]:right-[11vw] min-[1180px]:h-[min(86svh,44vw)]" style={delay("0.45s")}>
          <Image src="/Hero.png" alt="Portrait of Rupesh Agarwal in glasses and a dark hoodie" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain object-bottom" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="wrap relative flex h-full flex-col pt-[clamp(5.5rem,14svh,8rem)] md:justify-center md:pt-0">
          <h1 className="font-display text-[clamp(2.75rem,min(13.5vw,13svh),5.5rem)] font-medium leading-[1.02] tracking-[0.02em] text-white md:text-[clamp(3.25rem,min(7vw,15svh),8.5rem)]">
            <span className="sr-only">Rupesh Agarwal</span>
            <span aria-hidden>
              <Name text="RUPESH" from={0} />
              <Name text="AGARWAL" from={6} className="outline-text" />
            </span>
          </h1>
          <p className="rise-in mt-5 max-w-[22ch] font-serif text-[clamp(1.5rem,2.5vw,2.4rem)] italic leading-[1.15] text-white/90 max-md:max-w-[26ch]" style={delay("0.6s")}>
            I build AI systems, then measure where they break.
          </p>
          <p className="rise-in mt-4 max-w-[38ch] text-base leading-relaxed text-white/70 max-md:hidden" style={delay("0.75s")}>
            Final-year computer science student at IIIT Sonepat. I work on RAG, LLM evaluation and full-stack web apps.
          </p>
          <div className="rise-in mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-9" style={delay("0.9s")}>
            <a href="#work" className="inline-flex min-h-12 items-center bg-white px-6 text-base font-medium text-black transition-colors hover:bg-white/85">See my work</a>
            <a href="#contact" className="link inline-flex min-h-12 items-center text-base text-white">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}
