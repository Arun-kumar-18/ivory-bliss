import Image from "next/image";
import { withBasePath } from "../lib/basePath";

const services = [
  {
    title: "Weddings",
    subtitle: "Plan your perfect day",
    image: "/images/service-wedding.jpg",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <circle cx="9.5" cy="14" r="4.5" />
        <circle cx="14.5" cy="14" r="4.5" />
        <path strokeLinecap="round" d="M12 6l1.5-2h-3L12 6z" />
      </svg>
    ),
  },
  {
    title: "Birthdays",
    subtitle: "Make it extra special",
    image: "/images/service-birthday.jpg",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
  },
  {
    title: "Engagements",
    subtitle: "Celebrate your love",
    image: "/images/service-engagement.jpg",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l4 5-10 11L2 9l4-5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20M12 20L8.5 9l3.5-5 3.5 5L12 20z" />
      </svg>
    ),
  },
  {
    title: "Baby Showers",
    subtitle: "Welcome new beginnings",
    image: "/images/service-babyshower.jpg",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h14a3 3 0 01-3 3H7a3 3 0 01-3-3zm14 0V8a4 4 0 00-4-4h-1v8" />
        <circle cx="8" cy="18.5" r="1.5" />
        <circle cx="15" cy="18.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Corporate Events",
    subtitle: "Professional & Elegant",
    image: "/images/service-corporate.jpg",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path strokeLinecap="round" d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
      </svg>
    ),
  },
  {
    title: "Parties & More",
    subtitle: "Any Celebration, Anytime",
    image: "/images/service-party.jpg",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5l1.35 2.75 3.05.45-2.2 2.15.52 3.05L12 14.45l-2.72 1.45.52-3.05-2.2-2.15 3.05-.45L12 7.5z" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-16 md:py-20 bg-ivory overflow-hidden">
      {/* Subtle Botanical Gold Line-Art Left */}
      <svg
        className="pointer-events-none hidden lg:block absolute left-0 top-6 w-28 h-56 text-champagne/35"
        viewBox="0 0 120 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M10 220C28 165 36 110 22 30" />
        <path d="M24 140C48 125 65 132 72 148C50 156 34 150 24 140Z" />
        <path d="M26 95C52 78 72 84 78 102C56 112 38 106 26 95Z" />
        <path d="M24 52C44 38 62 42 66 56C48 64 34 60 24 52Z" />
      </svg>

      {/* Subtle Botanical Gold Line-Art Right */}
      <svg
        className="pointer-events-none hidden lg:block absolute right-0 top-6 w-28 h-56 text-champagne/35 scale-x-[-1]"
        viewBox="0 0 120 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M10 220C28 165 36 110 22 30" />
        <path d="M24 140C48 125 65 132 72 148C50 156 34 150 24 140Z" />
        <path d="M26 95C52 78 72 84 78 102C56 112 38 106 26 95Z" />
        <path d="M24 52C44 38 62 42 66 56C48 64 34 60 24 52Z" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Heading with Side Rules */}
        <div className="flex items-center justify-center gap-5 mb-12">
          <span className="h-[1px] w-20 sm:w-44 bg-gradient-to-r from-transparent to-champagne/60" />
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy tracking-tight whitespace-nowrap">
            Our Services
          </h2>
          <span className="h-[1px] w-20 sm:w-44 bg-gradient-to-l from-transparent to-champagne/60" />
        </div>

        {/* 6-Card Horizontal Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service) => (
            <a
              key={service.title}
              href="#contact"
              className="group bg-white rounded-xl border border-[#ECE4D8] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col text-center"
            >
              {/* Top Photo */}
              <div className="relative h-28 w-full overflow-hidden">
                <Image
                  src={withBasePath(service.image)}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Overlapping Circular Icon Badge */}
              <div className="relative z-10 -mt-5 mx-auto w-10 h-10 rounded-full bg-white border border-[#E8DFD3] shadow-md flex items-center justify-center text-navy group-hover:bg-blush group-hover:border-blush transition-colors duration-300">
                {service.icon}
              </div>

              {/* Card Text */}
              <div className="px-3 pt-2.5 pb-5 flex-1 flex flex-col justify-center">
                <h3 className="font-serif text-base font-semibold text-navy mb-1">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-500 leading-snug">
                  {service.subtitle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
