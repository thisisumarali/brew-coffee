"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { FiMapPin, FiClock, FiMail, FiPhone } from "react-icons/fi";

// ── data ────────────────────────────────────────────────────────────────────

const menuItems = {
  Coffee: [
    {
      tag: "Espresso-Based",
      name: "The Signature Flat White",
      desc: "Double-shot Guatemalan espresso, micro-foamed whole milk, sculpted in the cup.",
      price: "$5.50",
    },
    {
      tag: "Single Origin",
      name: "Ethiopian Pour-Over",
      desc: "Yirgacheffe natural process. Bright blueberry and jasmine — served without milk.",
      price: "$7.00",
    },
    {
      tag: "Cold Bar",
      name: "Salted Honey Cold Brew",
      desc: "24-hour steeped Brazilian blend, house honey syrup, Maldon sea salt finish.",
      price: "$6.50",
    },
    {
      tag: "Seasonal",
      name: "Cardamom Latte",
      desc: "Warming Middle-Eastern spice meets our house espresso blend. A winter classic.",
      price: "$6.00",
    },
    {
      tag: "Non-Caffeinated",
      name: "Golden Turmeric Latte",
      desc: "Oat milk, turmeric, ginger, black pepper. Anti-inflammatory. Genuinely delicious.",
      price: "$5.50",
    },
    {
      tag: "Barista Special",
      name: "Espresso Tonic",
      desc: "Iced Indian tonic water, single-origin espresso poured slow. Bitter, bright, beautiful.",
      price: "$6.50",
    },
  ],
  Pastries: [
    {
      tag: "House Baked",
      name: "Almond Croissant",
      desc: "Twice-baked with house frangipane and flaked almonds. Best warm.",
      price: "$4.50",
    },
    {
      tag: "Daily Special",
      name: "Cardamom Danish",
      desc: "Laminated dough, cardamom cream, honey glaze. A regular favourite.",
      price: "$4.00",
    },
    {
      tag: "Wholesome",
      name: "Banana Tahini Loaf",
      desc: "Naturally sweetened, sesame-rich. Pairs well with anything we pour.",
      price: "$3.50",
    },
  ],
  Seasonal: [
    {
      tag: "Summer",
      name: "Rose Cold Brew",
      desc: "Single-origin cold brew infused with dried rose petals and a hint of vanilla.",
      price: "$7.00",
    },
    {
      tag: "Winter",
      name: "Spiced Chai Latte",
      desc: "House-blended masala chai, steamed whole milk, cinnamon dusted.",
      price: "$6.00",
    },
  ],
};

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
    label: "Main Floor",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80",
    label: "Latte Art",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80",
    label: "The Counter",
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=600&q=80",
    label: "House Pastries",
  },
  {
    src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
    label: "The Roastery",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=600&q=80",
    label: "Window Seat",
  },
];

const testimonials = [
  {
    text: "I've been to cafés on three continents. The Ethiopian pour-over here is in my top five. Full stop.",
    author: "James Whitfield",
    role: "Food Writer, The Weekend Edit",
  },
  {
    text: "They designed our workspace event here and it was perfect — warm, quiet enough to focus, and the cold brew kept flowing.",
    author: "Priya Nair",
    role: "Studio Director, Forma Studio",
  },
  {
    text: "The cardamom latte reminds me of my grandmother's kitchen. I don't say that lightly. This place is special.",
    author: "Tariq Al-Farsi",
    role: "Architect & Regular",
  },
];

const services = [
  {
    num: "01",
    name: "Private Events & Venue Hire",
    desc: "Full-space or partial buyouts for product launches, team off-sites, pop-ups, and intimate celebrations. Catering packages available.",
  },
  {
    num: "02",
    name: "Barista Masterclasses",
    desc: "Two-hour hands-on sessions led by our head barista. Espresso extraction, milk science, and latte art fundamentals.",
  },
  {
    num: "03",
    name: "Corporate Coffee Catering",
    desc: "Mobile espresso bar and filter station for your office event. Barista included, beans freshly roasted for the day.",
  },
  {
    num: "04",
    name: "Loyalty & Subscription",
    desc: "Monthly bean subscription (200g or 500g), delivered on your schedule, roasted to order. Whole or ground, whichever suits your brew.",
  },
  {
    num: "05",
    name: "Wholesale Beans",
    desc: "Supply our house blends or single origins to your restaurant, hotel, or office. Consistent roast, honest pricing, full support.",
  },
];

const contactInfo = [
  { icon: <FiMapPin />, text: "14 Roast Lane, Merchant Quarter" },
  { icon: <FiClock />, text: "Mon – Fri 8am – 7pm · Weekends 9am – 6pm" },
  { icon: <FiMail />, text: "hello@brewandco.co" },
  { icon: <FiPhone />, text: "+1 (555) 204-0918" },
];

const footerLinks = {
  Navigate: [
    ["Our Story", "#about"],
    ["The Menu", "#menu"],
    ["Gallery", "#gallery"],
    ["Services", "#services"],
  ],
  Visit: [
    ["14 Roast Lane", "#"],
    ["Mon–Fri 8–7", "#"],
    ["Sat–Sun 9–6", "#"],
    ["Events Calendar", "#"],
  ],
  Connect: [
    ["Instagram", "#"],
    ["Newsletter", "#"],
    ["Press Kit", "#"],
    ["Careers", "#"],
  ],
};

// ── scroll reveal hook ───────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("is-visible");
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = "" }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal-block ${className}`}>
      {children}
    </div>
  );
}

// ── component ────────────────────────────────────────────────────────────────

export default function Main() {
  const [activeTab, setActiveTab] = useState("Coffee");

  return (
    <>
      {/* ABOUT */}
      <section
        id="about"
        className="grid grid-cols-1 md:grid-cols-[5fr_7fr] min-h-[600px]"
      >
        <Reveal className="bg-[#3D2314] px-8 md:px-16 py-20 flex flex-col justify-center relative overflow-hidden">
          <span className="absolute top-[-1rem] left-4 font-playfair text-[22rem] leading-none text-[#D4A853]/[0.07] pointer-events-none select-none">
            "
          </span>
          <p className="font-playfair text-2xl md:text-3xl italic text-[#F5EFE6] leading-snug mb-6 relative z-10">
            "We don't serve coffee. We serve a reason to slow down."
          </p>
          <p className="text-[#D4A853] text-xs uppercase tracking-[0.15em] font-medium">
            — Founder, Brew &amp; Co, Est. 2019
          </p>
        </Reveal>
        <Reveal className="px-8 md:px-20 py-20 flex flex-col justify-center bg-[#F5EFE6]">
          <p className="text-[#C9897A] text-xs uppercase tracking-[0.22em] font-medium mb-3">
            Our Philosophy
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold leading-tight text-[#1A0F0A] mb-5">
            Coffee as craft,
            <br />
            not convenience.
          </h2>
          <p className="text-[#5A3D2B] text-base leading-relaxed font-light mb-3">
            Brew & Co started as a corner counter with two espresso machines and
            a stubborn belief that specialty coffee could feel welcoming — not
            precious. Five years later, we're still sourcing direct, roasting
            in-house, and training every barista like a sommelier trains a
            palate.
          </p>
          <p className="text-[#5A3D2B] text-base leading-relaxed font-light">
            Our space was designed to feel like the best version of a friend's
            living room: warm light, honest materials, good music at the right
            volume.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 list-none">
            {[
              "Direct-trade sourcing",
              "In-house roastery",
              "Seasonal menu rotations",
              "Private events & hire",
              "Plant milk selection",
              "Barista masterclasses",
            ].map((f) => (
              <li
                key={f}
                className="text-sm text-[#3D2314] font-medium flex items-center gap-3"
              >
                <span className="w-5 h-px bg-[#D4A853] flex-shrink-0 inline-block" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-[#1A0F0A] px-6 md:px-20 py-24">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <div>
            <p className="text-[#C9897A] text-xs uppercase tracking-[0.22em] font-medium mb-2">
              What We Brew
            </p>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#F5EFE6]">
              The Menu
            </h2>
          </div>
          <div className="flex gap-1">
            {Object.keys(menuItems).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-medium transition-colors cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#D4A853] text-[#1A0F0A]"
                    : "text-[#F5EFE6]/45 hover:text-[#D4A853]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-px">
          {menuItems[activeTab].map(({ tag, name, desc, price }) => (
            <div
              key={name}
              className="bg-[#3D2314] p-10 relative overflow-hidden cursor-pointer group transition-colors hover:bg-[#4D2E1A]"
            >
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A853] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <p className="text-[#C9897A] text-[0.65rem] uppercase tracking-[0.2em] font-medium mb-4">
                {tag}
              </p>
              <h3 className="font-playfair text-xl font-semibold text-[#F5EFE6] mb-3 leading-tight">
                {name}
              </h3>
              <p className="text-[#F5EFE6]/50 text-sm leading-relaxed font-light mb-5">
                {desc}
              </p>
              <div className="font-playfair text-2xl text-[#D4A853] font-semibold">
                {price}
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="bg-[#F5EFE6] px-6 md:px-20 py-24">
        <Reveal className="max-w-lg mb-14">
          <p className="text-[#C9897A] text-xs uppercase tracking-[0.22em] font-medium mb-3">
            The Space
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1A0F0A] mb-4">
            A room worth staying in.
          </h2>
          <p className="text-[#5A3D2B] text-base leading-relaxed font-light">
            Warm lighting, reclaimed timber, and a counter-seat with a view of
            every pour — designed for the curious, the unhurried, the
            caffeinated.
          </p>
        </Reveal>
        <Reveal
          className="grid gap-3"
          style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
        >
          <div className="contents">
            {galleryItems.map(({ src, label, tall, wide }) => (
              <div
                key={label}
                className={`relative overflow-hidden bg-[#3D2314] group ${tall ? "row-span-2" : ""} ${wide ? "col-span-2" : ""}`}
                style={{ minHeight: tall ? "520px" : "250px" }}
              >
                <img
                  src={src}
                  alt={label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                  <span className="text-[#F5EFE6] text-xs uppercase tracking-widest font-medium">
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-[#8B9D77] px-6 md:px-20 py-24">
        <Reveal className="text-center max-w-lg mx-auto mb-14">
          <p className="text-[#C9897A] text-xs uppercase tracking-[0.22em] font-medium mb-3">
            What Guests Say
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1A0F0A]">
            We let the coffee speak,
            <br />
            but our guests do too.
          </h2>
        </Reveal>
        <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ text, author, role }) => (
            <div
              key={author}
              className="bg-white/18 backdrop-blur-md border border-white/25 p-8"
            >
              <div className="text-[#D4A853] text-base mb-4">★★★★★</div>
              <p className="font-playfair text-base italic text-[#1A0F0A] leading-relaxed mb-5">
                "{text}"
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3D2314]">
                {author}
              </p>
              <p className="text-xs text-[#1A0F0A]/55 mt-0.5">{role}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#1A0F0A] px-6 md:px-20 py-24">
        <Reveal>
          <p className="text-[#C9897A] text-xs uppercase tracking-[0.22em] font-medium mb-2">
            What We Offer
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#F5EFE6]">
            Beyond the cup.
          </h2>
        </Reveal>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-24 items-start">
          <Reveal className="md:sticky md:top-24">
            <p className="text-[#F5EFE6]/50 text-sm leading-relaxed font-light max-w-xs">
              Brew & Co isn't just a coffee shop. It's a platform for good
              mornings, creative work, and community. Here's how we show up
              beyond the bar.
            </p>
            <Link
              href="#contact"
              className="mt-10 inline-block bg-[#D4A853] text-[#1A0F0A] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-[#F5EFE6] transition-colors"
            >
              Get in Touch
            </Link>
          </Reveal>
          <Reveal>
            {services.map(({ num, name, desc }) => (
              <div
                key={num}
                className="py-7 border-b border-[#F5EFE6]/08 group hover:pl-3 transition-all cursor-pointer"
              >
                <p className="text-[#D4A853]/50 text-[0.65rem] uppercase tracking-[0.2em] mb-2">
                  {num}
                </p>
                <h3 className="font-playfair text-xl font-semibold text-[#F5EFE6] mb-2">
                  {name}
                </h3>
                <p className="text-[#F5EFE6]/45 text-sm leading-relaxed font-light max-w-sm">
                  {desc}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="grid grid-cols-1 md:grid-cols-2">
        <Reveal className="bg-[#D4A853] px-8 md:px-20 py-24 flex flex-col justify-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-[#1A0F0A] leading-tight mb-5">
            Come in.
            <br />
            Stay a while.
          </h2>
          <p className="text-[#1A0F0A]/70 text-base leading-relaxed font-light mb-8">
            Have a question, want to book a table, or interested in an event?
            Reach out — we respond the same day.
          </p>
          <div className="flex flex-col gap-4">
            {contactInfo.map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 text-sm font-medium text-[#1A0F0A]"
              >
                <div className="w-9 h-9 rounded-full bg-[#1A0F0A]/10 flex items-center justify-center text-base flex-shrink-0">
                  {icon}
                </div>
                {text}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="bg-[#3D2314] px-8 md:px-20 py-24 flex flex-col justify-center">
          <p className="text-[#D4A853] text-xs uppercase tracking-[0.22em] font-medium mb-2">
            Send a Message
          </p>
          <h3 className="font-playfair text-2xl text-[#F5EFE6] mb-8">
            We'd love to hear from you.
          </h3>
          <div className="grid grid-cols-2 gap-4 mb-5">
            {["First Name:James", "Last Name:Whitfield"].map((item) => {
              const [label, placeholder] = item.split(":");
              return (
                <div key={label}>
                  <label className="block text-[0.68rem] uppercase tracking-[0.15em] text-[#F5EFE6]/50 mb-1.5 font-medium">
                    {label}
                  </label>
                  <input
                    type="text"
                    placeholder={placeholder}
                    className="w-full bg-[#F5EFE6]/07 border border-[#F5EFE6]/12 text-[#F5EFE6] px-4 py-3 text-sm outline-none focus:border-[#D4A853] transition-colors font-sans"
                  />
                </div>
              );
            })}
          </div>
          <div className="mb-5">
            <label className="block text-[0.68rem] uppercase tracking-[0.15em] text-[#F5EFE6]/50 mb-1.5 font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="james@example.com"
              className="w-full bg-[#F5EFE6]/07 border border-[#F5EFE6]/12 text-[#F5EFE6] px-4 py-3 text-sm outline-none focus:border-[#D4A853] transition-colors font-sans"
            />
          </div>
          <div className="mb-6">
            <label className="block text-[0.68rem] uppercase tracking-[0.15em] text-[#F5EFE6]/50 mb-1.5 font-medium">
              How can we help?
            </label>
            <textarea
              placeholder="I'd like to enquire about event hire..."
              rows={4}
              className="w-full bg-[#F5EFE6]/07 border border-[#F5EFE6]/12 text-[#F5EFE6] px-4 py-3 text-sm outline-none focus:border-[#D4A853] transition-colors resize-y font-sans"
            />
          </div>
          <button className="w-full bg-[#D4A853] text-[#1A0F0A] py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-[#F5EFE6] transition-colors cursor-pointer">
            Send Message →
          </button>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0E0705] px-6 md:px-20 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12">
          <div>
            <div className="font-playfair text-2xl font-bold text-[#F5EFE6] mb-3">
              Brew<span className="text-[#D4A853]">&</span>Co
            </div>
            <p className="text-[#F5EFE6]/40 text-sm leading-relaxed font-light max-w-[260px]">
              Specialty coffee, made with intention. Visit us at 14 Roast Lane —
              we'll have a stool ready.
            </p>
          </div>
          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col}>
              <p className="text-[#D4A853] text-[0.68rem] uppercase tracking-[0.18em] font-medium mb-5">
                {col}
              </p>
              <ul className="flex flex-col gap-2.5 list-none">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[#F5EFE6]/45 text-sm hover:text-[#F5EFE6] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <hr className="border-[#F5EFE6]/07 mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#F5EFE6]/30 text-xs font-light">
            © 2025 Brew & Co. All rights reserved. Site by Studio Nomad.
          </p>
          <div className="flex gap-3">
            {["ig", "fb", "tw"].map((s) => (
              <Link
                key={s}
                href="#"
                className="w-8 h-8 rounded-full border border-[#F5EFE6]/12 flex items-center justify-center text-[#F5EFE6]/40 text-xs hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        .reveal-block {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .reveal-block.is-visible {
          opacity: 1;
          transform: none;
        }
      `}</style>
    </>
  );
}
