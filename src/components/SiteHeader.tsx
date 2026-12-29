"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";

/** Clear at the top of the page. After that it hides on the way down and returns, solid, on the way up. */
export default function SiteHeader() {
  const [state, setState] = useState<"top" | "hidden" | "bar">("top");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 24) setState("top");
      else if (Math.abs(y - last) < 6) return;
      else setState(y > last ? "hidden" : "bar");
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[translate,background-color] duration-500 ease-out-expo focus-within:translate-y-0 focus-within:bg-ink ${
        state === "hidden" ? "-translate-y-full" : ""
      } ${state === "top" ? "" : "bg-ink"}`}
    >
      <div className={`wrap flex items-center justify-between transition-[padding] duration-500 ease-out-expo ${state === "top" ? "py-3 sm:py-5" : "py-1.5"}`}>
        <a href="#top" aria-label="Rupesh Agarwal, back to top" className="flex min-h-11 items-center font-display text-xl leading-none">
          <span className="font-bold">R</span>
          <span className="opacity-75">A</span>
          <span className="ml-1.5 mt-2 size-1.5 rounded-full bg-white" />
        </a>
        <nav aria-label="Main" className="-mr-2 flex sm:gap-6">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="flex min-h-11 items-center px-2 text-[15px] hover:underline hover:underline-offset-8">
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
