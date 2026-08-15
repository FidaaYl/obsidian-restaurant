"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".cta-title", { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none reverse" } }
    );
    gsap.fromTo(".cta-btn", { y: 30, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: "back.out(1.4)", delay: 0.2,
        scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none reverse" } }
    );
    gsap.fromTo(".cta-footer", { opacity: 0 },
      { opacity: 1, duration: 0.8, delay: 0.6,
        scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none reverse" } }
    );
  }, { scope: ref });

  return (
    <section ref={ref} className="relative flex flex-col items-center justify-center py-24 sm:py-32 px-6 bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] h-[200px] sm:h-[300px] rounded-full blur-[100px] opacity-15"
          style={{ background: "radial-gradient(ellipse, #dc2626, transparent)" }} />
      </div>

      <div className="cta-title w-16 h-px bg-red-600 mb-8 sm:mb-10" />
      <p className="cta-title text-red-500 text-xs uppercase tracking-[0.5em] mb-3 sm:mb-4 text-center">
        What are you waiting for?
      </p>
      <h2 className="cta-title text-white font-black uppercase text-center leading-none mb-4 sm:mb-6"
        style={{ fontSize: "clamp(2.5rem, 8vw, 8rem)", fontFamily: "Georgia, serif", letterSpacing: "-0.03em" }}>
        Ready<br />
        <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)", color: "transparent" }}>to Eat?</span>
      </h2>
      <p className="cta-title text-zinc-600 text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-10 sm:mb-14 text-center">
        Order now — delivered fresh to your door
      </p>

      {/* Buttons — stack on mobile */}
      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16 sm:mb-20 w-full max-w-sm sm:max-w-none">
        <a href="#" className="cta-btn w-full sm:w-auto text-center px-8 py-4 bg-red-600 text-white text-sm font-bold uppercase tracking-widest rounded-full transition-all duration-300 hover:bg-red-500 hover:scale-105 no-underline"
          style={{ boxShadow: "0 0 30px rgba(220,38,38,0.4)" }}>
          Order Direct
        </a>
        <a href="https://ubereats.com" target="_blank" rel="noopener noreferrer"
          className="cta-btn w-full sm:w-auto text-center px-8 py-4 border border-zinc-700 text-zinc-400 text-sm font-bold uppercase tracking-widest rounded-full transition-all duration-300 hover:border-red-600 hover:text-red-500 hover:scale-105 no-underline">
          UberEats
        </a>
        <a href="https://doordash.com" target="_blank" rel="noopener noreferrer"
          className="cta-btn w-full sm:w-auto text-center px-8 py-4 border border-zinc-700 text-zinc-400 text-sm font-bold uppercase tracking-widest rounded-full transition-all duration-300 hover:border-red-600 hover:text-red-500 hover:scale-105 no-underline">
          DoorDash
        </a>
      </div>

      <div className="cta-footer flex flex-col items-center gap-3 sm:gap-4">
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-zinc-700 text-xs uppercase tracking-widest">
          <span>Burgers</span>
          <span className="w-1 h-1 rounded-full bg-zinc-700" />
          <span>Pizza</span>
          <span className="w-1 h-1 rounded-full bg-zinc-700" />
          <span>Chicken</span>
        </div>
        <p className="text-zinc-800 text-xs text-center">© 2024 — All rights reserved</p>
      </div>
    </section>
  );
}