"use client";
import { useState } from "react";
import Image from "next/image";
import { withBasePath } from "../lib/basePath";

const slides = [
  {
    eyebrow: "YOUR DREAM EVENT",
    title: "Our Expertise",
    subtitle:
      "From intimate gatherings to grand celebrations, we make every event unforgettable.",
    image: "/images/hero-ballroom.jpg",
    alt: "Luxury floral wedding reception ballroom",
  },
  {
    eyebrow: "BESPOKE WEDDINGS",
    title: "Timeless Elegance",
    subtitle:
      "Bespoke floral arches, candlelit aisles, and seamless coordination tailored to your story.",
    image: "/images/service-wedding.jpg",
    alt: "Floral wedding stage and candlelit aisle",
  },
  {
    eyebrow: "CORPORATE & GALAS",
    title: "Grand Celebrations",
    subtitle:
      "Sophisticated production, curated ambiance, and effortless hospitality for every guest.",
    image: "/images/service-corporate.jpg",
    alt: "Grand corporate gala banquet hall",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  const slide = slides[current] ?? slides[0]!;

  return (
    <section
      id="home"
      className="relative min-h-[82vh] md:min-h-[88vh] flex items-center overflow-hidden bg-navy pt-20 pb-20"
    >
      {/* Background Photo */}
      <div className="absolute inset-0">
        <Image
          src={withBasePath(slide.image)}
          alt={slide.alt}
          fill
          priority
          className="object-cover object-center transition-all duration-700"
        />
        {/* Deep Navy Left-to-Right Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,28,48,0.96) 0%, rgba(16,28,48,0.86) 36%, rgba(16,28,48,0.35) 68%, rgba(16,28,48,0.12) 100%)",
          }}
        />
      </div>

      {/* Subtle Floral Corner Accents (SVG) */}
      <svg
        className="pointer-events-none absolute top-16 left-0 w-36 h-36 text-blush/30 opacity-80"
        viewBox="0 0 160 160"
        fill="none"
      >
        <circle cx="32" cy="36" r="18" fill="currentColor" fillOpacity="0.45" />
        <circle cx="62" cy="24" r="13" fill="#FBECEF" fillOpacity="0.35" />
        <circle cx="24" cy="70" r="14" fill="#FBECEF" fillOpacity="0.3" />
        <path
          d="M12 108C28 84 44 68 72 52M38 14C46 34 62 46 88 52"
          stroke="#C8A46B"
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
      </svg>

      <svg
        className="pointer-events-none absolute top-16 right-0 w-36 h-36 text-blush/30 opacity-80 scale-x-[-1]"
        viewBox="0 0 160 160"
        fill="none"
      >
        <circle cx="32" cy="36" r="18" fill="currentColor" fillOpacity="0.45" />
        <circle cx="62" cy="24" r="13" fill="#FBECEF" fillOpacity="0.35" />
        <circle cx="24" cy="70" r="14" fill="#FBECEF" fillOpacity="0.3" />
        <path
          d="M12 108C28 84 44 68 72 52M38 14C46 34 62 46 88 52"
          stroke="#C8A46B"
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
      </svg>

      {/* Carousel Arrow Left */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 md:left-7 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/35 bg-navy/40 hover:bg-navy/70 text-white items-center justify-center transition-colors backdrop-blur-sm"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Carousel Arrow Right */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 md:right-7 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/35 bg-navy/40 hover:bg-navy/70 text-white items-center justify-center transition-colors backdrop-blur-sm"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-14">
        <div className="max-w-xl">
          <div className="flex items-center gap-4 mb-4">
            <p className="text-ivory/90 text-xs md:text-sm font-medium tracking-[0.28em] uppercase whitespace-nowrap">
              {slide.eyebrow}
            </p>
            <span className="h-[1px] w-24 bg-champagne/70" />
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-blush-light mb-5 leading-[1.05] tracking-tight">
            {slide.title}
          </h1>

          <p className="font-serif italic text-lg md:text-xl text-ivory/90 mb-8 leading-relaxed max-w-md">
            {slide.subtitle}
          </p>

          <a
            href="#services"
            className="inline-flex items-center gap-2.5 bg-blush hover:bg-blush-soft text-navy font-semibold text-sm py-3.5 px-7 rounded-full transition-all duration-300 shadow-lg hover:shadow-blush/30 hover:-translate-y-0.5"
          >
            <span>Explore Events</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-14 md:bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((s, idx) => (
          <button
            key={s.title}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === current
                ? "w-6 bg-blush"
                : "w-2 bg-white/45 hover:bg-white/75"
            }`}
          />
        ))}
      </div>

      {/* Curved Gold-Trimmed Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none leading-none">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-16"
        >
          <path
            d="M0,18 Q720,88 1440,18 L1440,80 L0,80 Z"
            fill="#FDFBF7"
          />
          <path
            d="M0,18 Q720,88 1440,18"
            fill="none"
            stroke="#C8A46B"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    </section>
  );
}
