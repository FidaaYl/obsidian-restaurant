"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function ChefStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const slowRef    = useRef<HTMLDivElement>(null);
  const lineRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Big background text — slow parallax
    gsap.to(slowRef.current, {
      y: -80,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Animated reveal line
    gsap.fromTo(lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1, duration: 1.2, ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Staggered text reveal
    gsap.fromTo(".story-word",
      { y: "110%", opacity: 0 },
      {
        y: "0%", opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(".story-body",
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.4,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(".story-stat",
      { y: 20, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power3.out", delay: 0.6,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Quote reveal (was fastRef — now a simple fade-up, no parallax bleed)
    gsap.fromTo(".story-quote",
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      }
    );

  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center bg-[#050505]"
      style={{ minHeight: "100vh", padding: "15vh 0", overflow: "hidden" }}
    >
      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* SLOW — giant background text, clipped within section */}
      <div
        ref={slowRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span
          className="font-black uppercase italic leading-none text-center"
          style={{
            fontSize: "clamp(5rem, 18vw, 18rem)",
            fontFamily: "Georgia, serif",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.06)",
            letterSpacing: "-0.04em",
            whiteSpace: "nowrap",
          }}
        >
          Secret Recipe
        </span>
      </div>

      {/* Vertical side text */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden lg:block">
        <p
          className="text-zinc-800 text-[10px] uppercase tracking-[0.4em]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Est. 2024 · Crafted with passion
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left — big headline */}
        <div>
          <div
            ref={lineRef}
            className="w-12 h-px bg-red-600 mb-8 origin-left"
          />

          <p className="text-red-500/70 text-xs uppercase tracking-[0.5em] mb-6">
            Our Philosophy
          </p>

          <h2
            className="font-black uppercase leading-none mb-8"
            style={{
              fontSize: "clamp(3rem, 6vw, 6rem)",
              fontFamily: "Georgia, serif",
              letterSpacing: "-0.03em",
            }}
          >
            {["Our", "Secret", "Recipe"].map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-4">
                <span
                  className="story-word inline-block"
                  style={{
                    color: i === 1 ? "transparent" : "white",
                    WebkitTextStroke: i === 1 ? "1px rgba(255,255,255,0.4)" : "none",
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>

          <p className="story-body text-zinc-500 text-sm leading-relaxed max-w-sm" style={{ lineHeight: "1.9" }}>
            Every dish starts with a question — what would make someone close their eyes on the first bite?
            We don't follow trends. We follow flavour. Premium ingredients, obsessive technique,
            and a kitchen that never sleeps.
          </p>
        </div>

        {/* Right — static (no parallax bleed) */}
        <div className="story-quote">

          {/* Pull quote */}
          <div className="relative pl-6 mb-10 border-l border-red-900/40">
            <p
              className="text-white/80 font-black uppercase italic leading-tight"
              style={{
                fontSize: "clamp(1.4rem, 2.5vw, 2.2rem)",
                fontFamily: "Georgia, serif",
              }}
            >
              "Made from scratch.<br />Every single day."
            </p>
            <p className="text-zinc-700 text-xs uppercase tracking-widest mt-3">
              — The Kitchen
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-zinc-900 mb-10" />

          {/* Stats */}
          <div className="flex flex-col gap-6">
            {[
              { num: "100%", label: "Fresh Daily" },
              { num: "3",    label: "Signature Items" },
              { num: "0",    label: "Shortcuts" },
            ].map((stat, i) => (
              <div key={stat.label} className="story-stat flex items-center gap-6">
                <p
                  className="font-black leading-none w-28 flex-shrink-0"
                  style={{
                    fontSize: "clamp(1.8rem, 3vw, 3rem)",
                    fontFamily: "Georgia, serif",
                    color: i === 2 ? "#ef4444" : "white",
                  }}
                >
                  {stat.num}
                </p>
                <div className="flex-1 h-px bg-zinc-900" />
                <p className="text-zinc-500 text-[10px] uppercase tracking-widest w-28 text-right">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-px bg-gradient-to-r from-transparent via-red-900/30 to-transparent pointer-events-none" />
    </section>
  );
}