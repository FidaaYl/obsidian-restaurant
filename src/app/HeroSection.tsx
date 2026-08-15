"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(".hero-tag",    { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" })
      .fromTo(".hero-title",  { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.3")
      .fromTo(".hero-sub",    { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.4")
      .fromTo(".hero-cta",    { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, "-=0.3")
      .fromTo(".hero-food-1", { x: -60, opacity: 0, rotation: -15 }, { x: 0, opacity: 1, rotation: -12, duration: 0.7, ease: "back.out(1.4)" }, "-=0.3")
      .fromTo(".hero-food-2", { y: 60,  opacity: 0, scale: 0.8 },    { y: 0, opacity: 1, scale: 1,     duration: 0.7, ease: "back.out(1.4)" }, "-=0.5")
      .fromTo(".hero-food-3", { x: 60,  opacity: 0, rotation: 15 },  { x: 0, opacity: 1, rotation: 10, duration: 0.7, ease: "back.out(1.4)" }, "-=0.5");

    gsap.to(".hero-food-1", { y: -12, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.5 });
    gsap.to(".hero-food-2", { y: -16, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.2 });
    gsap.to(".hero-food-3", { y: -10, duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.8 });
  }, { scope: heroRef });

  return (
    <section ref={heroRef} className="relative h-screen flex flex-col items-center justify-center bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1c1c1c_0%,_#000_70%)] pointer-events-none" />

      {/* Burger — bottom left */}
      <div
        className="hero-food-1 absolute left-[-2%] bottom-[8%] w-[28vw] max-w-[240px] min-w-[100px] pointer-events-none opacity-0 hidden sm:block"
        style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.8))", transform: "rotate(-12deg)" }}
      >
        <Image
          src="/images/burger-full_png.png"
          alt="Signature Burger"
          width={240}
          height={240}
          sizes="(max-width: 768px) 0px, 28vw"
          className="object-contain w-full h-auto"
          priority
        />
      </div>

      {/* Pizza — bottom right */}
      <div
        className="hero-food-2 absolute right-[2%] bottom-[6%] w-[26vw] max-w-[220px] min-w-[90px] pointer-events-none opacity-0 hidden sm:block"
        style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.8))", transform: "rotate(10deg)" }}
      >
        <Image
          src="/images/pizza-neapolitan.png"
          alt="Artisan Pizza"
          width={220}
          height={220}
          sizes="(max-width: 768px) 0px, 26vw"
          className="object-contain w-full h-auto"
          priority
        />
      </div>

      {/* Chicken — top right */}
      <div
        className="hero-food-3 absolute right-[18%] top-[8%] w-[14vw] max-w-[140px] min-w-[60px] pointer-events-none opacity-0 hidden sm:block"
        style={{ filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.7))" }}
      >
        <Image
          src="/images/chicken_bucket.png"
          alt="Crispy Chicken"
          width={140}
          height={140}
          sizes="(max-width: 768px) 0px, 14vw"
          className="object-contain w-full h-auto"
          priority
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p className="hero-tag text-red-500 text-[10px] sm:text-xs uppercase tracking-[0.4em] sm:tracking-[0.6em] mb-4 sm:mb-6 opacity-0">
          Est. 2024 · Premium Street Food
        </p>
        <h1
          className="hero-title text-white font-black uppercase leading-none mb-4 sm:mb-6 opacity-0"
          style={{ fontSize: "clamp(2.8rem, 9vw, 9rem)", fontFamily: "Georgia, serif", letterSpacing: "-0.03em" }}
        >
          Taste the<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)", color: "transparent" }}>Difference</span>
        </h1>
        <p className="hero-sub text-zinc-500 text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-8 sm:mb-10 opacity-0">
          Burgers · Pizza · Crispy Chicken
        </p>
        <div className="hero-cta flex items-center justify-center gap-3 opacity-0">
          <div className="w-6 sm:w-8 h-px bg-zinc-700" />
          <span className="text-zinc-600 text-[10px] sm:text-xs uppercase tracking-widest">Scroll to explore</span>
          <div className="w-6 sm:w-8 h-px bg-zinc-700" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
}