"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const stats = [
  { num: "12", label: "Origins Sourced" },
  { num: "4.9★", label: "Average Rating" },
  { num: "8am", label: "Opens Daily" },
  { num: "200+", label: "Happy Regulars" },
];

const marqueeItems = [
  "Ethically Sourced",
  "Hand-Roasted Weekly",
  "Seasonal Pastries",
  "Free WiFi",
  "Private Hire Available",
  "Dog Friendly",
];

const navLinks = [
  ["Story", "#about"],
  ["Menu", "#menu"],
  ["Gallery", "#gallery"],
  ["Reviews", "#testimonials"],
  ["Services", "#services"],
];

const images = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80",
];

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── NAV ─────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-12 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#130B07]/95 backdrop-blur-xl border-b border-[#D4A853]/12"
            : "py-5 bg-transparent"
        }`}
      >
        <Link
          href="/"
          className="font-playfair text-xl md:text-2xl font-bold text-[#F5EFE6] tracking-tight z-10"
        >
          Brew<span className="text-[#D4A853]">&</span>Co
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-7 list-none items-center">
          {navLinks.map(([label, href]) => (
            <li key={label}>
              <Link
                href={href}
                className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[#F5EFE6]/60 hover:text-[#D4A853] transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#contact"
              className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] bg-[#D4A853] text-[#1A0F0A] px-5 py-2.5 hover:bg-[#F5EFE6] transition-colors"
            >
              Reserve a Table
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-1 cursor-pointer z-50"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-[2px] bg-[#F5EFE6] transition-all duration-300 origin-center ${
              menuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-[#F5EFE6] transition-all duration-300 ${
              menuOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-[#F5EFE6] transition-all duration-300 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </nav>

      {/* ── MOBILE FULL-SCREEN MENU ──────────────────────── */}
      <div
        className={`fixed inset-0 z-40 bg-[#1A0F0A] flex flex-col justify-center items-center gap-7 transition-all duration-300 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            onClick={() => setMenuOpen(false)}
            className="font-playfair text-4xl font-bold text-[#F5EFE6] hover:text-[#D4A853] transition-colors"
          >
            {label}
          </Link>
        ))}
        <Link
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-6 text-xs font-bold uppercase tracking-[0.18em] bg-[#D4A853] text-[#1A0F0A] px-8 py-4"
        >
          Reserve a Table
        </Link>
      </div>

      {/* ── HERO ────────────────────────────────────────── */}
      <section className="relative min-h-screen bg-[#1A0F0A] overflow-hidden flex flex-col">
        {/* Desktop right-side image panel */}
        <div className="absolute right-0 top-0 bottom-0 w-[46%] hidden md:block pointer-events-none">
          <div className="absolute inset-0 grid grid-rows-2 gap-[2px]">
            <div
              className="bg-cover bg-center"
              style={{ backgroundImage: `url(${images[0]})` }}
            />
            <div className="grid grid-cols-2 gap-[2px]">
              <div
                className="bg-cover bg-center"
                style={{ backgroundImage: `url(${images[1]})` }}
              />
              <div
                className="bg-cover bg-center"
                style={{ backgroundImage: `url(${images[2]})` }}
              />
            </div>
          </div>
          {/* Left-side fade so text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A0F0A] via-[#1A0F0A]/30 to-transparent" />
          <div className="absolute inset-0 bg-[#1A0F0A]/25" />
        </div>

        {/* Mobile full-bleed background image */}
        <div
          className="absolute inset-0 md:hidden bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${images[0]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A0F0A]/85 via-[#1A0F0A]/70 to-[#1A0F0A]" />
        </div>

        {/* ── Hero copy ── */}
        <div className="relative z-10 flex flex-col justify-center flex-1 px-6 sm:px-10 md:px-16 lg:px-24 pt-28 pb-36 md:w-[56%]">
          {/* Pulsing tag */}
          <div className="inline-flex items-center gap-2.5 mb-7 w-fit border border-[#D4A853]/25 px-3.5 py-1.5 backdrop-blur-sm bg-[#1A0F0A]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A853] animate-pulse flex-shrink-0" />
            <span className="text-[0.6rem] uppercase tracking-[0.28em] font-semibold text-[#D4A853]">
              Specialty Coffee · Downtown
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-playfair font-black text-[#F5EFE6] leading-[1.0] mb-7 text-[clamp(2.8rem,7vw,5.8rem)]">
            Where Every
            <br />
            Cup Tells
            <br />
            <span className="relative inline-block text-[#D4A853] italic">
              a Story.
              <svg
                aria-hidden="true"
                className="absolute -bottom-1 left-0 w-full overflow-visible"
                viewBox="0 0 280 10"
                preserveAspectRatio="none"
                height="7"
              >
                <path
                  d="M2 7 Q70 2 140 6 Q210 10 278 4"
                  fill="none"
                  stroke="#D4A853"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
            </span>
          </h1>

          <p className="text-[#F5EFE6]/50 text-sm sm:text-base md:text-lg leading-relaxed max-w-sm md:max-w-md mb-9 font-light">
            From single-origin pour-overs to house-made seasonal syrups — the
            café that earns your morning ritual.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              href="#menu"
              className="bg-[#D4A853] text-[#1A0F0A] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#F5EFE6] active:scale-95 transition-all w-full sm:w-auto text-center"
            >
              Explore the Menu
            </Link>
            <Link
              href="#gallery"
              className="group flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5EFE6]/50 hover:text-[#D4A853] transition-colors"
            >
              <span className="w-7 h-px bg-[#F5EFE6]/30 group-hover:w-10 group-hover:bg-[#D4A853] transition-all duration-300" />
              See Our Space
            </Link>
          </div>
        </div>

        {/* ── Stat bar ── */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="h-px bg-gradient-to-r from-transparent via-[#D4A853]/30 to-transparent" />
          <div className="bg-[#0E0705]/90 backdrop-blur-md grid grid-cols-2 md:grid-cols-4">
            {stats.map(({ num, label }, i) => (
              <div
                key={label}
                className={`px-5 md:px-8 py-4 md:py-5 ${
                  i % 2 !== 1 && i !== stats.length - 1
                    ? "border-r border-[#D4A853]/10"
                    : ""
                } ${i < 2 ? "border-b border-[#D4A853]/10 md:border-b-0" : ""} ${
                  i === 1 || i === 3 ? "" : ""
                } md:border-r md:last:border-r-0 border-r-0`}
              >
                <div className="font-playfair text-2xl md:text-[1.75rem] font-bold text-[#D4A853] leading-none">
                  {num}
                </div>
                <div className="text-[#F5EFE6]/35 text-[0.58rem] uppercase tracking-[0.16em] font-medium mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────── */}
      <div className="bg-[#D4A853] overflow-hidden py-3 select-none">
        <div
          className="inline-flex gap-10 whitespace-nowrap"
          style={{ animation: "brewMarquee 26s linear infinite" }}
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
            (item, i) => (
              <span
                key={i}
                className="text-[0.62rem] uppercase tracking-[0.24em] font-bold text-[#1A0F0A] flex items-center gap-4"
              >
                {item}
                <span className="w-[3px] h-[3px] rounded-full bg-[#1A0F0A]/25 flex-shrink-0" />
              </span>
            ),
          )}
        </div>
      </div>

      <style>{`
        @keyframes brewMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
      `}</style>
    </>
  );
}
