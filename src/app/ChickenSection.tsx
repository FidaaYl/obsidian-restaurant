"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ChickenSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bucketRef  = useRef<HTMLDivElement>(null);
  const strip1Ref  = useRef<HTMLDivElement>(null);
  const strip2Ref  = useRef<HTMLDivElement>(null);
  const strip3Ref  = useRef<HTMLDivElement>(null);
  const piecesRef  = useRef<HTMLDivElement>(null);
  const piece1Ref  = useRef<HTMLDivElement>(null);
  const piece2Ref  = useRef<HTMLDivElement>(null);
  const titleRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bucket  = bucketRef.current;
    const strip1  = strip1Ref.current;
    const strip2  = strip2Ref.current;
    const strip3  = strip3Ref.current;
    const pieces  = piecesRef.current;
    const piece1  = piece1Ref.current;
    const piece2  = piece2Ref.current;
    const title   = titleRef.current;
    if (!section || !bucket || !strip1 || !strip2 || !strip3 || !pieces || !piece1 || !piece2 || !title) return;

    gsap.set([strip1, strip2, strip3], { opacity: 0, scale: 0, x: 0, y: 0, rotation: 0 });
    gsap.set([piece1, piece2],         { opacity: 0, scale: 0, x: 0, y: 0, rotation: 0 });
    gsap.set([bucket, pieces],         { opacity: 0, y: 30 });
    gsap.set(title,                    { opacity: 0, y: 40 });

    const bucketFloat = gsap.to(bucket, { y: -10, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true });
    const piecesFloat = gsap.to(pieces, { y: -12, duration: 3,   repeat: -1, yoyo: true, ease: "sine.inOut", paused: true, delay: 0.5 });

    const showAll = () => {
      gsap.to([bucket, pieces], { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
      gsap.to(title,            { opacity: 1, y: 0, duration: 0.4, delay: 0.1 });
      gsap.to(strip1, { opacity: 1, scale: 1,    x: -180, y: -280, rotation: -35, duration: 0.6, ease: "back.out(1.2)" });
      gsap.to(strip2, { opacity: 1, scale: 0.9,  x:  30,  y: -320, rotation:  12, duration: 0.6, ease: "back.out(1.2)", delay: 0.05 });
      gsap.to(strip3, { opacity: 1, scale: 0.85, x:  200, y: -240, rotation:  40, duration: 0.6, ease: "back.out(1.2)", delay: 0.1 });
      gsap.to(piece1, { opacity: 1, scale: 0.95, x: -160, y: -250, rotation: -28, duration: 0.6, ease: "back.out(1.2)", delay: 0.05 });
      gsap.to(piece2, { opacity: 1, scale: 0.85, x:  150, y: -210, rotation:  32, duration: 0.6, ease: "back.out(1.2)", delay: 0.13 });
      bucketFloat.play();
      piecesFloat.play();
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        id: "chicken-pin",
        trigger: section,
        start: "top top",
        end: "+=1200",
        scrub: 1.5,
        pin: true,
        onEnter:     showAll,
        onEnterBack: showAll,
        onLeaveBack: () => {
          bucketFloat.pause();
          piecesFloat.pause();
          gsap.set([strip1, strip2, strip3, piece1, piece2], { opacity: 0, scale: 0, x: 0, y: 0, rotation: 0 });
          gsap.set([bucket, pieces], { opacity: 0, y: 30 });
          gsap.set(title, { opacity: 0, y: 40 });
        },
      },
    });

    // Scrub timeline still controls the scroll-driven reveal
    tl.to([bucket, pieces], { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0);
    tl.to(title,            { opacity: 1, y: 0, duration: 0.2 }, 0.05);
    tl.to(strip1, { opacity: 1, scale: 1,    x: -180, y: -280, rotation: -35, duration: 0.4, ease: "back.out(1.2)" }, 0.15);
    tl.to(strip2, { opacity: 1, scale: 0.9,  x:  30,  y: -320, rotation:  12, duration: 0.4, ease: "back.out(1.2)" }, 0.2);
    tl.to(strip3, { opacity: 1, scale: 0.85, x:  200, y: -240, rotation:  40, duration: 0.4, ease: "back.out(1.2)" }, 0.25);
    tl.to(piece1, { opacity: 1, scale: 0.95, x: -160, y: -250, rotation: -28, duration: 0.4, ease: "back.out(1.2)" }, 0.2);
    tl.to(piece2, { opacity: 1, scale: 0.85, x:  150, y: -210, rotation:  32, duration: 0.4, ease: "back.out(1.2)" }, 0.28);

    return () => {
      tl.kill();
      bucketFloat.kill();
      piecesFloat.kill();
      ScrollTrigger.getById("chicken-pin")?.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex flex-col items-center justify-center bg-[#070707]"
      style={{ overflow: "hidden", clipPath: "inset(0)" }}
    >
      {/* Warm amber glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[120px] opacity-10"
          style={{ background: "radial-gradient(ellipse, #d97706, #78350f)" }}
        />
      </div>

      {/* Bg text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="font-black uppercase italic tracking-tighter"
          style={{ fontSize: "18vw", color: "rgba(255,255,255,0.025)", fontFamily: "Georgia,serif" }}>
          CRISPY
        </h1>
      </div>

      {/* Products */}
      <div className="relative flex items-end justify-center gap-16 z-10">

        {/* LEFT: Bucket + flying strips */}
        <div className="relative flex items-center justify-center" style={{ width: 300, height: 320 }}>
          {/* Flying pieces — explicit w/h so Next Image fill works */}
          <div ref={strip1Ref} className="absolute pointer-events-none"
            style={{ width: 180, height: 180, opacity: 0, position: "absolute" }}>
            <Image src="/images/chicken_piece1.png" alt="" fill className="object-contain" sizes="180px" />
          </div>
          <div ref={strip2Ref} className="absolute pointer-events-none"
            style={{ width: 160, height: 160, opacity: 0, position: "absolute" }}>
            <Image src="/images/chicken_piece1.png" alt="" fill className="object-contain" sizes="160px" />
          </div>
          <div ref={strip3Ref} className="absolute pointer-events-none"
            style={{ width: 150, height: 150, opacity: 0, position: "absolute" }}>
            <Image src="/images/chicken_piece2.png" alt="" fill className="object-contain" sizes="150px" />
          </div>
          {/* Bucket */}
          <div
            ref={bucketRef}
            className="relative z-10 pointer-events-none"
            style={{ width: 280, height: 300, opacity: 0, filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.85))", flexShrink: 0 }}
          >
            <Image src="/images/chicken_bucket.png" alt="Chicken Strips" fill className="object-contain" sizes="280px" priority />
          </div>
        </div>

        {/* RIGHT: Crispy pieces */}
        <div className="relative flex items-center justify-center" style={{ width: 300, height: 320 }}>
          <div ref={piece1Ref} className="absolute pointer-events-none"
            style={{ width: 170, height: 170, opacity: 0, position: "absolute" }}>
            <Image src="/images/chicken_piece2.png" alt="" fill className="object-contain" sizes="170px" />
          </div>
          <div ref={piece2Ref} className="absolute pointer-events-none"
            style={{ width: 150, height: 150, opacity: 0, position: "absolute" }}>
            <Image src="/images/chicken_piece1.png" alt="" fill className="object-contain" sizes="150px" />
          </div>
          <div
            ref={piecesRef}
            className="relative z-10 pointer-events-none"
            style={{ width: 300, height: 300, opacity: 0, filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.85))", flexShrink: 0 }}
          >
            <Image src="/images/chicken_piece2.png" alt="Crispy Chicken" fill className="object-contain" sizes="300px" priority />
          </div>
        </div>
      </div>

      {/* Titles */}
      <div ref={titleRef} className="relative z-10 flex gap-16 mt-8 text-center" style={{ opacity: 0 }}>
        <div>
          <p className="text-amber-500/50 text-[10px] uppercase tracking-[0.4em] mb-1">Classic</p>
          <h3 className="text-white text-3xl font-black uppercase italic" style={{ fontFamily: "Georgia,serif" }}>Strips Box</h3>
        </div>
        <div>
          <p className="text-amber-500/50 text-[10px] uppercase tracking-[0.4em] mb-1">Signature</p>
          <h3 className="text-white text-3xl font-black uppercase italic" style={{ fontFamily: "Georgia,serif" }}>Crispy Pieces</h3>
        </div>
      </div>

      <div className="absolute bottom-[12%] w-[40%] h-5 bg-black/40 blur-[30px] rounded-full pointer-events-none" />
    </section>
  );
}