"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Burgers", href: "#burger" },
  { label: "Pizza",   href: "#pizza"  },
  { label: "Chicken", href: "#chicken"},
];

interface Props {
  visible: boolean; // controlled by parent — shows after loading
}

export default function Navbar({ visible }: Props) {
  const navRef     = useRef<HTMLElement>(null);
  const mobileRef  = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const hasAnimated = useRef(false);

  // Reveal navbar after loading screen
  useEffect(() => {
    if (!visible || hasAnimated.current) return;
    hasAnimated.current = true;
    const nav = navRef.current;
    if (!nav) return;

    gsap.fromTo(nav,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.15 }
    );
  }, [visible]);

  // Scroll state for bg blur intensity
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animate mobile menu open/close
  useEffect(() => {
    const menu = mobileRef.current;
    if (!menu) return;
    if (menuOpen) {
      gsap.fromTo(menu,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.4, ease: "power3.out" }
      );
      gsap.fromTo(menu.querySelectorAll(".mobile-link"),
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.08, duration: 0.35, delay: 0.1, ease: "power3.out" }
      );
    } else {
      gsap.to(menu, { height: 0, opacity: 0, duration: 0.3, ease: "power3.in" });
    }
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[100] opacity-0"
      style={{
        backdropFilter: scrolled ? "blur(20px)" : "blur(12px)",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(12px)",
        background: scrolled
          ? "rgba(4,4,4,0.92)"
          : "rgba(4,4,4,0.6)",
        borderBottom: "1px solid rgba(220,38,38,0.15)",
        transition: "background 0.4s ease, backdrop-filter 0.4s ease",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="group flex items-center gap-3 no-underline"
        >
          {/* Red dot accent */}
          <span
            className="w-1.5 h-1.5 rounded-full bg-red-600 group-hover:scale-150 transition-transform duration-300"
            style={{ boxShadow: "0 0 8px rgba(220,38,38,0.8)" }}
          />
          <span
            className="font-black uppercase tracking-[0.25em] text-white text-sm"
            style={{ fontFamily: "Georgia, serif", letterSpacing: "0.25em" }}
          >
            OBSIDIAN
          </span>
        </a>

        {/* Desktop center links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="relative text-zinc-500 text-[10px] uppercase tracking-[0.35em] transition-colors duration-300 hover:text-white group bg-transparent border-0 cursor-pointer"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-red-600 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#order"
            className="relative px-5 py-2 text-[10px] uppercase tracking-[0.3em] font-bold text-white rounded-full no-underline overflow-hidden group"
            style={{
              background: "rgba(220,38,38,0.15)",
              border: "1px solid rgba(220,38,38,0.4)",
              boxShadow: "0 0 20px rgba(220,38,38,0.1)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(220,38,38,0.9)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(220,38,38,0.5)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(220,38,38,0.9)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(220,38,38,0.15)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(220,38,38,0.1)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(220,38,38,0.4)";
            }}
          >
            Order Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 bg-transparent border-0 cursor-pointer"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-5 h-px bg-white transition-all duration-300"
            style={{ transform: menuOpen ? "translateY(5px) rotate(45deg)" : "none" }}
          />
          <span
            className="block w-5 h-px bg-white transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-5 h-px bg-white transition-all duration-300"
            style={{ transform: menuOpen ? "translateY(-5px) rotate(-45deg)" : "none" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        ref={mobileRef}
        className="md:hidden overflow-hidden"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="px-6 pb-6 pt-2 flex flex-col gap-4 border-t border-zinc-900">
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="mobile-link text-left text-zinc-400 text-sm uppercase tracking-[0.3em] hover:text-white transition-colors bg-transparent border-0 cursor-pointer py-1"
            >
              {link.label}
            </button>
          ))}
          <a
            href="#order"
            onClick={() => setMenuOpen(false)}
            className="mobile-link mt-2 text-center px-6 py-3 text-xs uppercase tracking-widest font-bold text-white rounded-full no-underline"
            style={{ background: "#dc2626", boxShadow: "0 0 20px rgba(220,38,38,0.4)" }}
          >
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}