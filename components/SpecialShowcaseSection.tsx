"use client";
import Image from "next/image";
import { withBasePath } from "../lib/basePath";

const highlights = [
  {
    label: "Creative Decorations",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <circle cx="12" cy="9" r="5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 13.5L7.5 21l4.5-2.5L16.5 21 15 13.5" />
      </svg>
    ),
  },
  {
    label: "Professional Team",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11a3 3 0 100-6 3 3 0 000 6zM8 12a3 3 0 100-6 3 3 0 000 6zm8 2c2.2 0 4 1.3 4 3v2h-6m-6-5c-2.8 0-5 1.6-5 3.5V19h10v-1.5c0-1.9-2.2-3.5-5-3.5z" />
      </svg>
    ),
  },
  {
    label: "Customized Packages",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l4 5-10 11L2 9l4-5z" />
      </svg>
    ),
  },
  {
    label: "24/7 Support",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 13v-1a8 8 0 0116 0v1m-14 0a2 2 0 00-2 2v1a2 2 0 002 2h1v-5H6zm12 0h-1v5h1a2 2 0 002-2v-1a2 2 0 00-2-2zm-3 6a3 3 0 01-3 2" />
      </svg>
    ),
  },
];

const showcasePhotos = [
  { src: "/images/service-wedding.jpg", alt: "Floral wedding aisle setup" },
  { src: "/images/service-birthday.jpg", alt: "Birthday celebration arch" },
  { src: "/images/service-corporate.jpg", alt: "Grand corporate banquet hall" },
  { src: "/images/hero-ballroom.jpg", alt: "Blush rose reception stage" },
];

export default function SpecialShowcaseSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="bg-ivory pt-2 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Diagonal Deep Navy Banner */}
          <div className="lg:col-span-5 relative bg-navy text-ivory rounded-2xl lg:rounded-r-none lg:diagonal-navy-clip px-7 py-8 md:px-9 md:py-10 flex flex-col justify-between overflow-hidden shadow-xl">
            {/* Subtle Gold Botanical Accent */}
            <svg
              className="pointer-events-none absolute -left-2 bottom-2 w-24 h-36 text-champagne/25"
              viewBox="0 0 100 150"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M12 140C24 100 28 65 20 15" />
              <path d="M22 95C42 84 54 88 58 100C42 106 30 102 22 95Z" />
              <path d="M23 60C42 48 54 52 58 64C42 70 30 66 23 60Z" />
            </svg>

            <div className="relative z-10 text-center lg:pr-6">
              <h2 className="font-script text-4xl sm:text-5xl text-ivory mb-1 leading-tight">
                Make Your Event Special
              </h2>
              <p className="font-serif italic text-blush-light/90 text-sm mb-6">
                Let&apos;s plan something unforgettable together.
              </p>

              {/* 4 Feature Columns */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x sm:divide-white/20 mb-7">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center justify-start px-2 text-center"
                  >
                    <div className="text-blush-light mb-2">{item.icon}</div>
                    <span className="text-[11px] leading-tight text-ivory/85 font-medium">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-blush hover:bg-blush-soft text-navy text-xs sm:text-sm font-semibold py-2.5 px-6 rounded-full transition-all duration-200 shadow-md"
              >
                <span>Get in Touch</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right: 4-Photo Horizontal Strip */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5 items-stretch py-1">
            {showcasePhotos.map((photo) => (
              <div
                key={photo.alt}
                className="relative min-h-[170px] lg:min-h-[230px] rounded-xl overflow-hidden shadow-md group border border-[#ECE4D8]"
              >
                <Image
                  src={withBasePath(photo.src)}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Blush Signature Strip */}
      <div className="mt-10 relative bg-gradient-to-r from-blush-light via-blush-soft to-blush-light border-t border-champagne/30 py-3.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-center relative">
          <p className="font-script text-2xl sm:text-3xl text-navy text-center">
            Creating Memories, Celebrating Life
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="absolute right-0 w-8 h-8 rounded-full bg-navy hover:bg-navy-light text-ivory flex items-center justify-center shadow transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
