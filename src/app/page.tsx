"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import HeroSection       from "./HeroSection";
import SectionDivider    from "./SectionDivider";
import PizzaSection      from "./PizzaSection";
import ChickenSection    from "./ChickenSection";
import CTASection        from "./CTASection";
import ChefStorySection  from "./ChefStorySection";
import LoadingScreen     from "./LoadingScreen";
import Navbar            from "./Navbar";
import CustomCursor      from "./CustomCursor";
import ScrollProgressBar from "./ScrollProgressBar";
import LocationSection   from "./LocationSection";

gsap.registerPlugin(ScrollTrigger);

const BG_WORDS = ["PREMIUM", "CRAFTED", "OBSESSED"];

const BURGER_LAYERS = [
  { src: "/images/aligned_bun-top_png.png",    alt: "Bun top"    },
  { src: "/images/aligned_cheese_png.png",     alt: "Cheese"     },
  { src: "/images/aligned_onions_png.png",     alt: "Onions"     },
  { src: "/images/aligned_pickle_png.png",     alt: "Pickle"     },
  { src: "/images/aligned_tomato_png.png",     alt: "Tomato"     },
  { src: "/images/aligned_lettuce_png.png",    alt: "Lettuce"    },
  { src: "/images/aligned_patty_png.png",      alt: "Patty"      },
  { src: "/images/aligned_bun-bottom_png.png", alt: "Bun bottom" },
];

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const onLoadComplete = useCallback(() => setLoaded(true), []);

  const containerRef   = useRef<HTMLElement>(null);
  const burgerGroupRef = useRef<HTMLDivElement>(null);
  const fullBurgerRef  = useRef<HTMLDivElement>(null);
  const burgerTitleRef = useRef<HTMLDivElement>(null);
  const word0Ref       = useRef<HTMLHeadingElement>(null);
  const word1Ref       = useRef<HTMLHeadingElement>(null);
  const word2Ref       = useRef<HTMLHeadingElement>(null);

  const topBunRef    = useRef<HTMLDivElement>(null);
  const cheeseRef    = useRef<HTMLDivElement>(null);
  const onionsRef    = useRef<HTMLDivElement>(null);
  const pickleRef    = useRef<HTMLDivElement>(null);
  const tomatoRef    = useRef<HTMLDivElement>(null);
  const lettuceRef   = useRef<HTMLDivElement>(null);
  const pattyRef     = useRef<HTMLDivElement>(null);
  const bottomBunRef = useRef<HTMLDivElement>(null);
  const layerRefs    = [topBunRef, cheeseRef, onionsRef, pickleRef, tomatoRef, lettuceRef, pattyRef, bottomBunRef];

  useGSAP(() => {
    const timer   = setTimeout(() => ScrollTrigger.refresh(), 500);
    const mobile  = window.innerWidth < 768;
    const explode = mobile ? 0.55 : 1;

    gsap.to(burgerGroupRef.current, { y: -12, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });

    gsap.fromTo(burgerTitleRef.current, { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 80%", toggleActions: "play none none reverse" } }
    );

    const allLayers = layerRefs.map(r => r.current);

    gsap.set(word1Ref.current, { opacity: 0 });
    gsap.set(word2Ref.current, { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: mobile ? "+=1000" : "+=1800",
        scrub: 2,
        pin: true,
      },
    });

    tl.to(fullBurgerRef.current,  { opacity: 0, duration: 0.15 }, 0);
    tl.to(burgerTitleRef.current, { opacity: 0, duration: 0.15 }, 0);
    tl.to(allLayers,              { opacity: 1, duration: 0.15 }, 0);

    tl.to(topBunRef.current,    { y: -155*explode, rotation: -4, x: -6*explode }, 0.15);
    tl.to(cheeseRef.current,    { y:  -90*explode, rotation:  3, x:  5*explode }, 0.15);
    tl.to(onionsRef.current,    { y:  -50*explode, rotation: -2, x: -3*explode }, 0.15);
    tl.to(pickleRef.current,    { y:  -20*explode, rotation:  1, x:  3*explode }, 0.15);
    tl.to(tomatoRef.current,    { y:   20*explode, rotation: -1, x: -2*explode }, 0.15);
    tl.to(lettuceRef.current,   { y:   50*explode, rotation:  2, x:  4*explode }, 0.15);
    tl.to(pattyRef.current,     { y:   90*explode, rotation: -2, x: -4*explode }, 0.15);
    tl.to(bottomBunRef.current, { y:  155*explode, rotation:  3, x:  6*explode }, 0.15);

    tl.to(word0Ref.current, { opacity: 0,    y: -30, duration: 0.2 }, 0.25);
    tl.to(word1Ref.current, { opacity: 0.05, y:   0, duration: 0.2 }, 0.3);
    tl.to(word1Ref.current, { opacity: 0,    y: -30, duration: 0.2 }, 0.6);
    tl.to(word2Ref.current, { opacity: 0.05, y:   0, duration: 0.2 }, 0.65);

    return () => clearTimeout(timer);
  }, { scope: containerRef });

  return (
    <>
      <LoadingScreen onComplete={onLoadComplete} />
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar visible={loaded} />

      <main className="bg-[#050505] text-white font-sans overflow-x-hidden">
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_90%)] z-0 pointer-events-none" />

        {/* HERO */}
        <section id="home"><HeroSection /></section>

        {/* DIVIDER → BURGER */}
        <SectionDivider number="01" label="Signature Burger" accent="#ef4444" />

        {/* BURGER */}
        <section
          id="burger"
          ref={containerRef}
          className="relative h-screen flex items-center justify-center overflow-hidden z-10"
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <div className="relative w-full flex items-center justify-center">
              {BG_WORDS.map((word, i) => (
                <h1
                  key={word}
                  ref={i === 0 ? word0Ref : i === 1 ? word1Ref : word2Ref}
                  className="absolute font-black uppercase italic tracking-tighter leading-none"
                  style={{
                    fontSize: "22vw",
                    fontFamily: "Georgia, serif",
                    color: "rgba(255,255,255,0.05)",
                    opacity: i === 0 ? 0.05 : 0,
                  }}
                >
                  {word}
                </h1>
              ))}
            </div>
          </div>

          <div
            ref={burgerTitleRef}
            className="absolute bottom-[10%] sm:bottom-[12%] left-1/2 -translate-x-1/2 text-center z-20 pointer-events-none opacity-0 w-full px-4"
          >
            <p className="text-red-500/60 text-xs uppercase tracking-[0.5em] mb-2">Our Signature</p>
            <h2 className="text-white text-3xl sm:text-4xl font-black uppercase italic" style={{ fontFamily: "Georgia,serif" }}>The Classic</h2>
            <p className="text-zinc-600 text-xs uppercase tracking-[0.3em] mt-2">Scroll to reveal every layer</p>
          </div>

          <div
            ref={burgerGroupRef}
            className="relative w-[90vw] sm:w-[80vw] max-w-[700px] aspect-square flex items-center justify-center z-10"
          >
            <div ref={fullBurgerRef} className="absolute inset-0 w-full h-full z-[0]" style={{ transform: "scale(1.5)" }}>
              <Image src="/images/burger-full_png.png" alt="Signature Burger" fill
                sizes="(max-width: 768px) 90vw, 80vw" className="object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)]" priority />
            </div>
            {BURGER_LAYERS.map((layer, i) => (
              <div key={layer.src} ref={layerRefs[i]}
                className="absolute inset-0 w-full h-full opacity-0"
                style={{ zIndex: BURGER_LAYERS.length - i }}>
                <Image src={layer.src} alt={layer.alt} fill
                  sizes="(max-width: 768px) 90vw, 80vw" className="object-contain" />
              </div>
            ))}
          </div>
          <div className="absolute bottom-[10%] w-[50%] h-10 bg-black/50 blur-[80px] rounded-full z-0" />
        </section>

        {/* DIVIDER → PIZZA */}
        <SectionDivider number="02" label="Artisan Pizza" accent="#e67e22" />
        <section id="pizza"><PizzaSection /></section>

        {/* DIVIDER → CHICKEN */}
        <SectionDivider number="03" label="Crispy Chicken" accent="#d97706" />
        <section id="chicken"><ChickenSection /></section>

        {/* DIVIDER → STORY */}
        <SectionDivider number="04" label="Our Story" accent="#6b7280" />
        <ChefStorySection />

        {/* DIVIDER → LOCATION */}
        <SectionDivider number="05" label="Find Us" accent="#6b7280" />
        <LocationSection />

        {/* CTA */}
        <section id="order"><CTASection /></section>
      </main>
    </>
  );
}