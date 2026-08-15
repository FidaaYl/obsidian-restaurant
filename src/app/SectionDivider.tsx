"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  number: string;
  label: string;
  accent?: string;
}

export default function SectionDivider({ number, label, accent = "#ef4444" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(ref.current!.querySelector(".div-line"),
      { scaleX: 0 },
      {
        scaleX: 1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", toggleActions: "play none none reverse" },
      }
    );
    gsap.fromTo(ref.current!.querySelectorAll(".div-text"),
      { x: -20, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", toggleActions: "play none none reverse" },
      }
    );
  }, { scope: ref });

  return (
    <div ref={ref} className="relative bg-[#050505] flex items-center gap-6 px-10 py-4">
      <span className="div-text text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
        {number}
      </span>
      <div
        className="div-line flex-1 h-px origin-left"
        style={{ background: `linear-gradient(to right, ${accent}50, transparent)` }}
      />
      <span className="div-text text-zinc-700 text-xs uppercase tracking-[0.4em]">
        {label}
      </span>
    </div>
  );
}