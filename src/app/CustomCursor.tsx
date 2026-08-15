"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef   = useRef<HTMLDivElement>(null);
  const ringRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Hide default cursor site-wide
    document.documentElement.style.cursor = "none";

    let mouseX = 0;
    let mouseY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows instantly
      gsap.to(dot, {
        x: mouseX, y: mouseY,
        duration: 0.08,
        ease: "none",
      });

      // Ring follows with lag
      gsap.to(ring, {
        x: mouseX, y: mouseY,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    // Scale up on hoverable elements
    const onEnterLink = () => {
      gsap.to(ring, { scale: 2.2, borderColor: "rgba(220,38,38,0.6)", duration: 0.25, ease: "power2.out" });
      gsap.to(dot,  { scale: 0,   duration: 0.2 });
    };
    const onLeaveLink = () => {
      gsap.to(ring, { scale: 1, borderColor: "rgba(220,38,38,0.35)", duration: 0.25, ease: "power2.out" });
      gsap.to(dot,  { scale: 1, duration: 0.2 });
    };

    // Click pulse
    const onClick = () => {
      gsap.fromTo(ring,
        { scale: 1.5 },
        { scale: 1, duration: 0.35, ease: "elastic.out(1, 0.5)" }
      );
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    // Attach to all interactive elements
    const attach = () => {
      document.querySelectorAll("a, button, [role='button'], input, label").forEach(el => {
        el.addEventListener("mouseenter", onEnterLink);
        el.addEventListener("mouseleave", onLeaveLink);
      });
    };

    attach();

    // Re-attach on DOM changes (for dynamically added elements)
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    // Hide when leaving window
    const onLeave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    const onEnter = () => gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.style.cursor = "";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none"
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#dc2626",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 8px rgba(220,38,38,0.9)",
          willChange: "transform",
        }}
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none"
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1px solid rgba(220,38,38,0.35)",
          transform: "translate(-50%, -50%)",
          willChange: "transform",
        }}
      />
    </>
  );
}