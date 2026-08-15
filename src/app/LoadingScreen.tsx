"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const overlayRef   = useRef<HTMLDivElement>(null);
  const lineRef      = useRef<HTMLDivElement>(null);
  const lettersRef   = useRef<HTMLDivElement>(null);
  const counterRef   = useRef<HTMLSpanElement>(null);
  const taglineRef   = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const overlay  = overlayRef.current;
    const line     = lineRef.current;
    const letters  = lettersRef.current;
    const tagline  = taglineRef.current;
    if (!overlay || !line || !letters || !tagline) {
      onComplete();
      return;
    }

    document.body.style.overflow = "hidden";

    const letterEls = letters.querySelectorAll<HTMLSpanElement>(".obs-letter");

    gsap.set(letterEls, { y: 80, opacity: 0, rotateX: -90 });
    gsap.set(tagline,   { opacity: 0, y: 20 });
    gsap.set(line,      { scaleX: 0, transformOrigin: "left center" });

    const finish = () => {
      document.body.style.overflow = "";
      setVisible(false);
      onComplete();
    };

    const tl = gsap.timeline({ onComplete: finish });

    // 1. Red line shoots across
    tl.to(line, { scaleX: 1, duration: 0.6, ease: "power4.inOut" }, 0.2);

    // 2. Letters slam in from center outward
    tl.to(letterEls, {
      y: 0, opacity: 1, rotateX: 0,
      duration: 0.55,
      stagger: { amount: 0.4, from: "center" },
      ease: "back.out(1.6)",
    }, 0.6);

    // 3. Tagline fades in
    tl.to(tagline, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 1.1);

    // Counter ticks 0 → 100
    let n = 0;
    const interval = setInterval(() => {
      n += Math.ceil(Math.random() * 12);
      if (n >= 100) { n = 100; clearInterval(interval); }
      setCount(n);
    }, 28);

    // 4. Shatter exit
    tl.to(letterEls, {
      y: () => gsap.utils.random(-120, 120),
      x: () => gsap.utils.random(-200, 200),
      opacity: 0,
      rotation: () => gsap.utils.random(-45, 45),
      scale: () => gsap.utils.random(0.3, 1.2),
      duration: 0.55,
      stagger: { amount: 0.25, from: "random" },
      ease: "power3.in",
    }, 2.0);

    tl.to([line, tagline], {
      opacity: 0, duration: 0.3, ease: "power2.in",
    }, 2.1);

    // 5. Overlay slides up
    tl.to(overlay, {
      yPercent: -100,
      duration: 0.75,
      ease: "power4.inOut",
    }, 2.35);

    // Hard fallback — forces completion after 4s no matter what
    const fallback = setTimeout(finish, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(fallback);
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "#040404" }}
    >
      {/* Noise grain */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px",
        }}
      />

      {/* Red line */}
      <div
        ref={lineRef}
        className="absolute left-0 right-0 h-px"
        style={{
          top: "calc(50% - 4rem)",
          background: "linear-gradient(to right, transparent, #dc2626 20%, #dc2626 80%, transparent)",
          transformOrigin: "left center",
        }}
      />

      {/* Brand letters */}
      <div
        ref={lettersRef}
        className="relative flex items-center justify-center"
        style={{ perspective: "800px" }}
      >
        {"OBSIDIAN".split("").map((char, i) => (
          <span
            key={i}
            className="obs-letter inline-block font-black uppercase select-none"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(3.5rem, 12vw, 10rem)",
              letterSpacing: "0.12em",
              color: i % 2 === 0 ? "white" : "rgba(255,255,255,0.85)",
              lineHeight: 1,
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Tagline */}
      <p
        ref={taglineRef}
        className="mt-4 text-zinc-600 text-[10px] uppercase tracking-[0.6em]"
      >
        Premium Street Food
      </p>

      {/* Counter bottom-right */}
      <div className="absolute bottom-8 right-10 flex items-center gap-3">
        <div className="w-16 h-px bg-zinc-800 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-red-600 transition-all duration-75"
            style={{ width: `${count}%` }}
          />
        </div>
        <span
          ref={counterRef}
          className="text-zinc-600 text-xs font-bold tabular-nums"
          style={{ fontFamily: "monospace" }}
        >
          {String(count).padStart(3, "0")}
        </span>
      </div>

      {/* Bottom-left */}
      <div className="absolute bottom-8 left-10">
        <p className="text-zinc-800 text-[10px] uppercase tracking-[0.4em]">Est. 2024</p>
      </div>
    </div>
  );
}