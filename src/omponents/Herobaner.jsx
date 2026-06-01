"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image: "https://bijlimart.borbila.net/wp-content/uploads/2026/02/Group-8-1.png",
    tag: "Every Beat Matters!",
    title: "Rockerz",
    highlight: "650 PRO",
    subtitle: "🎵 Dolby Audio | 80 Hours Playback",
    btn: "SHOP NOW",
    bg: "from-[#0a0a0f] via-[#111827] to-[#1a1a2e]",
  },
  {
    id: 2,
    image: "https://bijlimart.borbila.net/wp-content/uploads/2026/02/Group-8-1.png",
    tag: "Next Level Sound!",
    title: "boAt",
    highlight: "Nirvana Ion",
    subtitle: "🎵 Active Noise Cancellation | 32H Battery",
    btn: "BUY NOW",
    bg: "from-[#0f172a] via-[#1e293b] to-[#0f172a]",
  },
  {
    id: 3,
    image: "https://bijlimart.borbila.net/wp-content/uploads/2026/02/Group-8-1.png",
    tag: "Feel The Bass!",
    title: "Sony",
    highlight: "WH-1000XM5",
    subtitle: "🎵 Industry Best ANC | 30H Playback",
    btn: "ORDER NOW",
    bg: "from-[#1a0a2e] via-[#16213e] to-[#0f3460]",
  },
];

const rightAds = [
  {
    id: 1,
    image: "https://bijlimart.borbila.net/wp-content/uploads/2026/03/Apple-Airpod-max.jpg",
    title: "Air Pod Max",
    subtitle: "Premium Sound Experience",
    btn: "ORDER NOW",
    bg: "bg-gradient-to-br from-[#b8d4e8] to-[#7fb3d3]",
  },
  {
    id: 2,
    image: "https://bijlimart.borbila.net/wp-content/uploads/2026/03/Apple-Airpod-max.jpg",
    title: "More Than",
    subtitle: "HEAD PHONE",
    btn: "BUY NOW",
    bg: "bg-gradient-to-br from-[#1a1a2e] to-[#16213e]",
    dark: true,
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="w-full bg-[#f0f4f8] py-4">
      <div className="max-w-screen-xl mx-auto px-4 flex gap-3">

        {/* ── Left Slider ── */}
        <div className="relative flex-1 rounded-2xl overflow-hidden min-h-[420px]">

          {/* Background */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} transition-all duration-700`} />

          {/* Product Image */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover transition-all duration-700"
              priority
            />
          </div>

          {/* Text Content */}
          <div className="relative z-10 flex flex-col justify-center h-full px-10 py-10 max-w-[55%]">
            <p className="text-gray-300 text-sm mb-1 tracking-wide">{slide.tag}</p>
            <h1 className="text-white text-4xl font-light leading-tight">
              {slide.title}{" "}
              <span className="font-extrabold text-5xl">{slide.highlight}</span>
            </h1>
            <p className="text-gray-300 text-sm mt-3 mb-6">{slide.subtitle}</p>
            <button className="w-fit bg-white text-black font-bold text-sm px-7 py-3 rounded-full hover:bg-gray-100 transition-colors">
              {slide.btn}
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-white w-6" : "bg-white/40 w-2"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ── Right Ads ── */}
        <div className="flex flex-col gap-3 w-[300px]">
          {rightAds.map((ad) => (
            <div
              key={ad.id}
              className={`relative rounded-2xl overflow-hidden flex-1 ${ad.bg} cursor-pointer group`}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={ad.image}
                  alt={ad.title}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Text */}
              <div className="relative z-10 flex flex-col justify-end h-full p-4">
                <p className={`text-xs font-medium mb-0.5 ${ad.dark ? "text-gray-300" : "text-gray-700"}`}>
                  {ad.subtitle}
                </p>
                <p className="text-white font-bold text-lg leading-tight">{ad.title}</p>
                <button className="mt-2 w-fit bg-white text-black text-xs font-bold px-4 py-1.5 rounded-full hover:bg-gray-100 transition-colors">
                  {ad.btn}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}