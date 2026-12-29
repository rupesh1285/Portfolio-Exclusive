import IndiaTime from "@/components/IndiaTime";
import { LINKS } from "@/lib/site";

const mail = (subject: string) => `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}`;

export default function SceneFour() {
  return (
    <section id="contact" className="relative z-10 flex min-h-svh flex-col bg-cream text-[#0c0c0c]">
      <div className="wrap flex flex-1 flex-col pb-10 pt-24 md:pt-36">
        <h2 className="heading reveal max-w-[12ch]">Let&apos;s build something</h2>

        <div className="mt-14 grid gap-x-12 gap-y-10 md:mt-20 md:grid-cols-2">
          <div className="reveal border-t border-black/25 pt-6">
            <h3 className="text-2xl font-medium">Hiring</h3>
            <p className="mt-3 max-w-[46ch] leading-relaxed text-black/75">I&apos;m looking for a full-time role in AI/ML or software, and I graduate in 2027.</p>
            <a href={mail("A role for you")} className="link mt-3 inline-flex min-h-11 items-center font-medium">Email me about a role</a>
          </div>
          <div className="reveal border-t border-black/25 pt-6">
            <h3 className="text-2xl font-medium">Freelance</h3>
            <p className="mt-3 max-w-[46ch] leading-relaxed text-black/75">I can build a chatbot over your documents, tests that show whether your AI works, or a website from design to launch.</p>
            <a href={mail("A freelance project")} className="link mt-3 inline-flex min-h-11 items-center font-medium">Email me about a project</a>
          </div>
        </div>

        <div className="mt-auto pt-20 md:pt-28">
          <a href={`mailto:${LINKS.email}`} className="link inline-block py-3 font-mono text-[clamp(1rem,4.4vw,3.4rem)] leading-tight tracking-[-0.03em]">
            {LINKS.email}
          </a>
          <footer className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t border-black/25 pt-4 text-[15px] text-black/75">
            <div className="flex gap-7">
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">LinkedIn</a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">GitHub</a>
            </div>
            <IndiaTime />
          </footer>
        </div>
      </div>
    </section>
  );
}
