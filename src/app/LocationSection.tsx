"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const HOURS = [
  { day: "Monday – Thursday", time: "11:00 – 22:00" },
  { day: "Friday",            time: "11:00 – 23:30" },
  { day: "Saturday",          time: "12:00 – 23:30" },
  { day: "Sunday",            time: "12:00 – 21:00" },
];

export default function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".loc-left",
      { x: -60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" } }
    );
    gsap.fromTo(".loc-right",
      { x: 60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" } }
    );
    gsap.fromTo(".loc-hour",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", delay: 0.3,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" } }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#050505] py-24 px-6 sm:px-10 overflow-hidden"
    >
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* Background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-black uppercase italic"
          style={{
            fontSize: "20vw",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.03)",
            fontFamily: "Georgia,serif",
            whiteSpace: "nowrap",
          }}
        >
          Find Us
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* LEFT — Info */}
        <div className="loc-left">
          <div className="w-10 h-px bg-red-600 mb-8" />
          <p className="text-red-500/70 text-xs uppercase tracking-[0.5em] mb-4">Where to find us</p>
          <h2
            className="text-white font-black uppercase leading-none mb-10"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)", fontFamily: "Georgia,serif", letterSpacing: "-0.03em" }}
          >
            Visit<br />
            <span style={{ color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>Obsidian</span>
          </h2>

          {/* Address */}
          <div className="mb-10">
            <p className="text-zinc-600 text-[10px] uppercase tracking-[0.4em] mb-3">Address</p>
            <p className="text-white text-lg font-semibold">123 Flame Street</p>
            <p className="text-zinc-400 text-sm">Downtown District, City 10001</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-red-500 text-xs uppercase tracking-widest hover:text-red-400 transition-colors no-underline group"
            >
              <span>Get Directions</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

          {/* Phone / Email */}
          <div className="flex gap-10 mb-10">
            <div>
              <p className="text-zinc-600 text-[10px] uppercase tracking-[0.4em] mb-2">Phone</p>
              <a href="tel:+11234567890" className="text-zinc-300 text-sm hover:text-white transition-colors no-underline">
                +1 (123) 456-7890
              </a>
            </div>
            <div>
              <p className="text-zinc-600 text-[10px] uppercase tracking-[0.4em] mb-2">Email</p>
              <a href="mailto:hello@obsidian.com" className="text-zinc-300 text-sm hover:text-white transition-colors no-underline">
                hello@obsidian.com
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <p className="text-zinc-600 text-[10px] uppercase tracking-[0.4em] mb-5">Opening Hours</p>
            <div className="flex flex-col gap-3">
              {HOURS.map((h) => (
                <div key={h.day} className="loc-hour flex items-center justify-between">
                  <span className="text-zinc-400 text-sm">{h.day}</span>
                  <div className="flex-1 mx-4 h-px bg-zinc-900" />
                  <span className="text-white text-sm font-semibold tabular-nums">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Map + Delivery */}
        <div className="loc-right flex flex-col gap-8">
          {/* Map embed placeholder — replace src with real Google Maps embed */}
          <div
            className="relative w-full rounded-sm overflow-hidden"
            style={{ height: 320, border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25297865637!2d-74.11976376948506!3d40.69766374865784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1711000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.3) brightness(0.6)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Obsidian Location"
            />
            {/* Map overlay label */}
            <div className="absolute top-4 left-4 bg-black/80 px-3 py-2 rounded-sm backdrop-blur-sm">
              <p className="text-white text-xs font-bold uppercase tracking-widest">OBSIDIAN</p>
              <p className="text-zinc-500 text-[10px]">123 Flame Street</p>
            </div>
          </div>

          {/* Delivery partners */}
          <div className="border border-zinc-900 rounded-sm p-6">
            <p className="text-zinc-600 text-[10px] uppercase tracking-[0.4em] mb-5">Order Delivery Via</p>
            <div className="flex flex-wrap gap-3">
              {["UberEats", "DoorDash", "Order Direct"].map((platform, i) => (
                <a
                  key={platform}
                  href="#order"
                  className="px-5 py-2.5 text-xs uppercase tracking-widest font-bold rounded-full no-underline transition-all duration-300"
                  style={{
                    background: i === 2 ? "rgba(220,38,38,0.15)" : "transparent",
                    border: i === 2 ? "1px solid rgba(220,38,38,0.4)" : "1px solid rgba(255,255,255,0.08)",
                    color: i === 2 ? "#ef4444" : "#a1a1aa",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(220,38,38,0.5)";
                    (e.currentTarget as HTMLElement).style.color = "#ef4444";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = i === 2 ? "rgba(220,38,38,0.4)" : "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.color = i === 2 ? "#ef4444" : "#a1a1aa";
                  }}
                >
                  {platform}
                </a>
              ))}
            </div>

            {/* Delivery info */}
            <div className="mt-6 flex gap-8">
              <div>
                <p className="text-white text-xl font-black">20–35</p>
                <p className="text-zinc-600 text-[10px] uppercase tracking-widest">Min Delivery</p>
              </div>
              <div className="w-px bg-zinc-900" />
              <div>
                <p className="text-white text-xl font-black">$0</p>
                <p className="text-zinc-600 text-[10px] uppercase tracking-widest">Delivery Fee*</p>
              </div>
              <div className="w-px bg-zinc-900" />
              <div>
                <p className="text-white text-xl font-black">4.9★</p>
                <p className="text-zinc-600 text-[10px] uppercase tracking-widest">Avg Rating</p>
              </div>
            </div>
            <p className="text-zinc-800 text-[10px] mt-3">*Free delivery on first order via our app</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  );
}