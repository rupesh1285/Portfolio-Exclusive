import type { ReactNode } from "react";
import { CREDENTIALS, EXPERIENCE, SKILLS } from "@/lib/site";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-7 border-t border-white/20 pt-8 lg:grid-cols-[1fr_2.2fr] lg:pt-10">
      <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight">{title}</h3>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function SceneThree() {
  return (
    <section id="profile" className="relative z-10 bg-ink text-white">
      <div className="wrap pb-24 pt-24 md:pb-36 md:pt-36">
        <h2 className="heading reveal max-w-[14ch]">A score needs a method</h2>
        <div className="reveal mt-10 max-w-[62ch] space-y-5 text-[clamp(1.05rem,1.35vw,1.25rem)] leading-relaxed text-white/75 md:mt-14">
          <p>
            I spent most of 2026 writing tests that AI coding agents had to pass. It taught me to distrust a good-looking demo. So I keep test
            questions apart from tuning, compare against a simple baseline, and write down where a system fails.
          </p>
          <p>I&apos;m in the final year of a B.Tech in computer science at IIIT Sonepat, with a CGPA of 8.26. I graduate in 2027.</p>
        </div>

        <div className="mt-20 space-y-16 md:mt-28 md:space-y-24">
          <Block title="Experience">
            <ol className="-mt-6 divide-y divide-white/15">
              {EXPERIENCE.map((e) => (
                <li key={e.company} className="reveal grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[1fr_1.6fr]">
                  <div>
                    <h4 className="text-xl font-medium">{e.company}</h4>
                    <p className="mt-1 text-[15px] text-white/75">{e.role}</p>
                    <p className="mt-1 font-mono text-[13px] text-white/60">{e.dates}</p>
                  </div>
                  <p className="leading-relaxed text-white/75">{e.body}</p>
                </li>
              ))}
            </ol>
          </Block>
          <Block title="Skills">
            <dl className="-mt-5 divide-y divide-white/15">
              {SKILLS.map((s) => (
                <div key={s.group} className="reveal grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[1fr_1.6fr]">
                  <dt className="text-lg">{s.group}</dt>
                  <dd className="leading-relaxed text-white/75">{s.items}</dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title="Certificates and awards">
            <ul className="-mt-5 divide-y divide-white/15">
              {CREDENTIALS.map((c) => (
                <li key={c.title} className="reveal grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_1.6fr]">
                  <span className="text-lg">{c.title}</span>
                  <span className="text-white/75">
                    {c.by}
                    {c.href && (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.title}`} className="link ml-4 inline-flex min-h-11 items-center text-white">Verify</a>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </div>
    </section>
  );
}
