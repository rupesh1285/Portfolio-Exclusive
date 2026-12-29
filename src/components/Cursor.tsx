"use client";

import { useEffect, useRef } from "react";

/** A dot that sits exactly on the pointer and a ring that trails it. Never shown for touch. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    let x = 0, y = 0, rx = 0, ry = 0, grow = 1, size = 1, raf = 0;

    const frame = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      size += (grow - size) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${size})`;
      const settled = Math.abs(x - rx) + Math.abs(y - ry) < 0.2 && Math.abs(grow - size) < 0.01;
      raf = settled ? 0 : requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return root.classList.remove("has-cursor");
      if (!root.classList.contains("has-cursor")) {
        root.classList.add("has-cursor");
        rx = e.clientX;
        ry = e.clientY;
      }
      x = e.clientX;
      y = e.clientY;
      grow = (e.target as Element).closest?.("a, button") ? 2 : 1;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const leave = () => root.classList.remove("has-cursor");

    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
      leave();
    };
  }, []);

  return (
    <div aria-hidden className="cursor pointer-events-none fixed inset-0 z-[70] mix-blend-difference">
      <div ref={ring} className="absolute -left-4 -top-4 size-8 rounded-full border border-white/70" />
      <div ref={dot} className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-white" />
    </div>
  );
}
