"use client";

import Link from "next/link";

const stats = [
  { num: "12", label: "Origins Sourced" },
  { num: "4.9★", label: "Average Rating" },
  { num: "8am", label: "Opening Daily" },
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

export default function Hero() {
  return (
    <>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 border-b border-[#D4A853]/20 backdrop-blur-lg bg-[#F5EFE6]/82">
        <div className="font-playfair text-2xl font-bold tracking-tight text-[#1A0F0A]">
          Brew<span className="text-[#D4A853]">&</span>Co
        </div>
        <ul className="hidden md:flex gap-8 list-none">
          {[
            "Story:#about",
            "Menu:#menu",
            "Gallery:#gallery",
            "Reviews:#testimonials",
            "Services:#services",
          ].map((item) => {
            const [label, href] = item.split(":");
            return (
              <li key={label}>
                <Link
                  href={href}
                  className="text-xs font-medium uppercase tracking-widest text-[#3D2314] hover:text-[#D4A853] transition-colors"
                >
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="#contact"
              className="text-xs font-medium uppercase tracking-widest bg-[#1A0F0A] text-[#F5EFE6] px-5 py-2 hover:bg-[#D4A853] hover:text-[#1A0F0A] transition-colors"
            >
              Reserve
            </Link>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="min-h-screen bg-[#1A0F0A] grid grid-cols-1 md:grid-cols-2 relative overflow-hidden">
        {/* Left */}
        <div className="relative z-10 flex flex-col justify-center px-8 md:px-20 pt-32 pb-24">
          <p className="text-[#D4A853] text-xs uppercase tracking-[0.22em] font-medium mb-6">
            Specialty Coffee · Artisan Pastries · Downtown
          </p>
          <h1 className="font-playfair font-black leading-[1.02] text-[#F5EFE6] text-5xl md:text-6xl lg:text-7xl mb-8">
            Where Every
            <br />
            Cup Tells a<br />
            <em className="italic text-[#D4A853]">Story</em>
          </h1>
          <p className="text-[#F5EFE6]/65 text-base leading-relaxed max-w-md mb-10 font-light">
            From single-origin pour-overs to house-made seasonal syrups — Brew &
            Co is the café that earns your morning ritual.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#menu"
              className="bg-[#D4A853] text-[#1A0F0A] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-[#F5EFE6] hover:-translate-y-0.5 transition-all"
            >
              Explore the Menu
            </Link>
            <Link
              href="#gallery"
              className="text-[#F5EFE6]/65 text-sm font-medium tracking-wider hover:text-[#D4A853] transition-colors flex items-center gap-2"
            >
              See Our Space →
            </Link>
          </div>

          {/* Coffee ring watermarks */}
          <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full border-[40px] border-[#F5EFE6] opacity-[0.06] pointer-events-none" />
          <div className="absolute -bottom-6 -right-6 w-60 h-60 rounded-full border-[25px] border-[#D4A853] opacity-[0.04] pointer-events-none" />
        </div>

        {/* Right — image grid */}
        <div className="relative hidden md:block overflow-hidden">
          <div className="absolute inset-0 grid grid-rows-2 gap-px">
            <div
              className="relative bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80')",
              }}
            >
              <div className="absolute inset-0 bg-[#1A0F0A]/35" />
            </div>
            <div className="grid grid-cols-2 gap-px">
              <div
                className="bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80')",
                }}
              />
              <div
                className="bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80')",
                }}
              />
            </div>
          </div>
        </div>

        {/* Stat bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-[#D4A853]/12 border-t border-[#D4A853]/20 grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ num, label }) => (
            <div
              key={label}
              className="flex-1 px-6 md:px-8 py-5 border-r border-[#D4A853]/15 last:border-r-0"
            >
              <div className="font-playfair text-3xl font-bold text-[#D4A853] leading-none">
                {num}
              </div>
              <div className="text-[#F5EFE6]/50 text-[0.68rem] uppercase tracking-widest mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[#D4A853] overflow-hidden py-3.5 whitespace-nowrap">
        <div
          className="inline-flex gap-12"
          style={{ animation: "marquee 22s linear infinite" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="text-[0.72rem] uppercase tracking-[0.18em] font-semibold text-[#1A0F0A] flex items-center gap-4"
            >
              {item}
              <span className="w-1 h-1 rounded-full bg-[#1A0F0A]/40 inline-block" />
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>
    </>
  );
}
