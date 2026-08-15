"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PIZZAS = [
  { id: "neapolitan", name: "Neapolitan", subtitle: "La Classica", description: "Wood-fired perfection",   tags: ["San Marzano", "Mozzarella", "Basil", "Pepperoni"], accent: "#c0392b", img: "/images/pizza-neapolitan.png" },
  { id: "cheese",     name: "Formaggi",   subtitle: "Quattro",      description: "A love letter to cheese", tags: ["Mozzarella", "Cheddar", "Ricotta", "Parmesan"],    accent: "#e67e22", img: "/images/pizza-cheese.png"      },
  { id: "kafta",      name: "Kafta",      subtitle: "Al Mashawi",   description: "Grilled & bold",          tags: ["Kafta", "Onion", "Jalapeño", "Herbs"],             accent: "#8e4a2e", img: "/images/pizza-kafta.png"       },
  { id: "vegan",      name: "Garden",     subtitle: "Il Vegano",    description: "Earth on a crust",        tags: ["Tomato", "Mushroom", "Pepper", "Arugula"],         accent: "#27ae60", img: "/images/pizza-vegan.png"       },
];

function MobilePizzaCard({ pizza, index }: { pizza: typeof PIZZAS[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const img  = imgRef.current;
    if (!card || !img) return;

    gsap.fromTo(card,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none reverse" } }
    );

    const spin = gsap.to(img, { rotation: "+=360", duration: 20, repeat: -1, ease: "none" });
    return () => { spin.kill(); };
  }, []);

  return (
    <div ref={cardRef} className="relative flex flex-col items-center py-16 px-6 opacity-0">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-black uppercase italic text-[35vw] leading-none" style={{ color: "rgba(255,255,255,0.025)", fontFamily: "Georgia,serif" }}>
          0{index + 1}
        </span>
      </div>

      <div className="relative flex items-center justify-center mb-8" style={{ width: "70vw", maxWidth: 280, height: 280 }}>
        <div className="absolute inset-0 rounded-full blur-[50px] opacity-25" style={{ background: pizza.accent }} />
        <div className="absolute inset-0 rounded-full border border-dashed border-zinc-800/50" />
        <div ref={imgRef} className="relative w-full h-full z-10" style={{ filter: "drop-shadow(0 15px 40px rgba(0,0,0,0.9))" }}>
          <Image src={pizza.img} alt={pizza.name} fill className="object-contain" sizes="70vw" />
        </div>
      </div>

      <p className="text-red-500/60 text-[10px] uppercase tracking-[0.4em] mb-2 italic">{pizza.subtitle}</p>
      <h2
        className="text-white font-black uppercase leading-none mb-2 text-center"
        style={{ fontSize: "clamp(2rem, 10vw, 3.5rem)", fontFamily: "Georgia,serif", letterSpacing: "-0.02em" }}
      >
        {pizza.name}
      </h2>
      <p className="text-zinc-500 text-xs uppercase tracking-[0.25em] mb-6">{pizza.description}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {pizza.tags.map(tag => (
          <span key={tag} className="px-3 py-1 text-[10px] uppercase tracking-widest border border-zinc-800 text-zinc-400 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function DesktopPizzaCard({ pizza, index, isActive }: { pizza: typeof PIZZAS[0]; index: number; isActive: boolean }) {
  const imgRef   = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef   = useRef<HTMLParagraphElement>(null);
  const tagsRef  = useRef<HTMLDivElement>(null);
  const spinRef  = useRef<gsap.core.Tween | null>(null);
  const wasActive = useRef(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    spinRef.current = gsap.to(img, { rotation: "+=360", duration: 22, repeat: -1, ease: "none", paused: index !== 0 });
  }, []);

  useEffect(() => {
    const img   = imgRef.current;
    const title = titleRef.current;
    const sub   = subRef.current;
    const tagsEl = tagsRef.current;
    if (!img || !title || !sub || !tagsEl) return;
    const tags = tagsEl.querySelectorAll<HTMLElement>(".ptag");

    if (isActive && !wasActive.current) {
      gsap.to(img,   { scale: 1, opacity: 1, rotation: 0, duration: 0.65, ease: "back.out(1.4)", overwrite: true });
      gsap.to(title, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", overwrite: true });
      gsap.to(sub,   { y: 0, opacity: 1, duration: 0.55, delay: 0.08, ease: "power3.out", overwrite: true });
      gsap.to(tags,  { scale: 1, opacity: 1, duration: 0.4, stagger: 0.07, ease: "back.out(2)", delay: 0.2, overwrite: true });
      spinRef.current?.kill();
      spinRef.current = gsap.to(img, { rotation: "+=360", duration: 22, repeat: -1, ease: "none" });
      wasActive.current = true;
    } else if (!isActive && wasActive.current) {
      gsap.to(img,   { scale: 0.72, opacity: 0, duration: 0.35, overwrite: true });
      gsap.to(title, { y: 40, opacity: 0, duration: 0.28, overwrite: true });
      gsap.to(sub,   { y: 40, opacity: 0, duration: 0.28, overwrite: true });
      gsap.to(tags,  { scale: 0, opacity: 0, duration: 0.2, overwrite: true });
      spinRef.current?.pause();
      wasActive.current = false;
    }
  }, [isActive]);

  return (
    <div className="relative h-full flex items-center justify-center px-[8vw]" style={{ width: "100vw", flexShrink: 0 }}>
      <div className="absolute left-6 bottom-10 font-black leading-none select-none pointer-events-none"
        style={{ fontSize: "18vw", color: "rgba(255,255,255,0.025)", fontFamily: "Georgia,serif" }}>
        0{index + 1}
      </div>

      <div className="flex flex-col justify-center w-[38%] pr-10 z-10">
        <p ref={subRef} className="text-red-500/60 text-xs uppercase tracking-[0.4em] mb-3 italic"
          style={index !== 0 ? { opacity: 0, transform: "translateY(50px)" } : {}}>
          {pizza.subtitle}
        </p>
        <h2 ref={titleRef} className="text-white font-black uppercase leading-none mb-3"
          style={{
            fontSize: "clamp(2.8rem,5.5vw,6.5rem)", fontFamily: "Georgia,serif", letterSpacing: "-0.02em",
            ...(index !== 0 ? { opacity: 0, transform: "translateY(50px)" } : {}),
          }}>
          {pizza.name}
        </h2>
        <p className="text-zinc-500 text-sm uppercase tracking-[0.25em] mb-10">{pizza.description}</p>
        <div ref={tagsRef} className="flex flex-wrap gap-2">
          {pizza.tags.map(tag => (
            <span key={tag} className="ptag inline-block px-3 py-1 text-xs uppercase tracking-widest border border-zinc-800 text-zinc-400 rounded-full"
              style={index !== 0 ? { opacity: 0, transform: "scale(0)" } : {}}>
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-10 flex items-center gap-3">
          <div className="h-px flex-1 bg-zinc-800" />
          <span className="text-zinc-700 text-[10px] uppercase tracking-widest">Artisan</span>
          <div className="h-px flex-1 bg-zinc-800" />
        </div>
      </div>

      <div className="relative w-[55%] flex items-center justify-center z-10">
        <div className="absolute w-[60%] aspect-square rounded-full blur-[70px] opacity-20 pointer-events-none" style={{ background: pizza.accent }} />
        <div className="absolute w-[72%] aspect-square rounded-full border border-dashed border-zinc-800/50" />
        <div className="absolute w-[87%] aspect-square rounded-full border border-zinc-900/40" />
        <div
          ref={imgRef}
          className="relative w-[62%] aspect-square z-10"
          style={{
            filter: "drop-shadow(0 25px 70px rgba(0,0,0,0.95))",
            ...(index !== 0 ? { opacity: 0, transform: "scale(0.72) rotate(-20deg)" } : {}),
          }}
        >
          <Image
            src={pizza.img}
            alt={pizza.name}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 0px, 35vw"
            priority={index === 0}
          />
        </div>
      </div>
    </div>
  );
}

export default function PizzaSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile]       = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const n = PIZZAS.length;
    const scrollDist = (n - 1) * window.innerWidth;
    const timer = setTimeout(() => ScrollTrigger.refresh(), 500);

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${scrollDist}`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        gsap.set(track, { x: -self.progress * scrollDist });
        const idx = Math.round(self.progress * (n - 1));
        setActiveIndex(Math.max(0, Math.min(n - 1, idx)));
      },
    });

    return () => { clearTimeout(timer); st.kill(); };
  }, [isMobile]);

  if (isMobile) {
    return (
      <section className="relative bg-[#060606]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-red-950/20 blur-[100px]" />
        </div>
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
          <p className="text-red-500 text-xs font-bold uppercase tracking-[0.5em]">Our Menu</p>
        </div>
        <div className="pt-16">
          {PIZZAS.map((pizza, i) => (
            <MobilePizzaCard key={pizza.id} pizza={pizza} index={i} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-screen bg-[#060606] overflow-hidden" style={{ isolation: "isolate", zIndex: 15 }}>
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-red-950/20 blur-[140px]" />
      </div>
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
        <p className="text-red-500 text-xs font-bold uppercase tracking-[0.5em] mb-1">Our Menu</p>
        <div className="w-px h-6 bg-red-800/40 mx-auto" />
      </div>
      <div ref={trackRef} className="flex h-full" style={{ width: `${PIZZAS.length * 100}vw`, willChange: "transform" }}>
        {PIZZAS.map((pizza, i) => (
          <DesktopPizzaCard key={pizza.id} pizza={pizza} index={i} isActive={activeIndex === i} />
        ))}
      </div>
      <div className="absolute bottom-9 right-10 z-20 flex items-center gap-3 text-zinc-600 pointer-events-none">
        <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-10 h-px bg-zinc-700" />
        <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
      </div>
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-20 flex gap-2.5 pointer-events-none">
        {PIZZAS.map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
            style={{ background: activeIndex === i ? "#ef4444" : "#3f3f46" }} />
        ))}
      </div>
    </section>
  );
}