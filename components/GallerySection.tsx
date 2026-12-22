import Image from "next/image";
import { withBasePath } from "../lib/basePath";

const photos = [
  {
    src: "/images/hero-ballroom.jpg",
    label: "Royal Floral Stage",
    category: "Wedding",
  },
  {
    src: "/images/service-wedding.jpg",
    label: "Candlelit Aisle",
    category: "Wedding",
  },
  {
    src: "/images/service-corporate.jpg",
    label: "Corporate Gala Night",
    category: "Corporate",
  },
  {
    src: "/images/service-birthday.jpg",
    label: "Pastel Balloon Arch",
    category: "Birthday",
  },
  {
    src: "/images/service-engagement.jpg",
    label: "Ring Ceremony",
    category: "Engagement",
  },
  {
    src: "/images/service-babyshower.jpg",
    label: "Welcome Baby Decor",
    category: "Baby Shower",
  },
  {
    src: "/images/service-party.jpg",
    label: "Evening Soirée",
    category: "Celebration",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 bg-ivory-warm">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-[1px] w-12 bg-champagne/60" />
            <p className="text-champagne-dark text-xs font-semibold tracking-[0.25em] uppercase">
              Our Work
            </p>
            <span className="h-[1px] w-12 bg-champagne/60" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-navy mb-4">
            Event Gallery
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            A glimpse into the magical celebrations we&apos;ve designed for our clients.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <div
              key={photo.label}
              className={`group relative rounded-2xl overflow-hidden border border-[#ECE4D8] shadow-sm cursor-pointer ${
                i === 0 ? "col-span-2 row-span-2 min-h-[340px]" : "min-h-[165px]"
              }`}
            >
              <Image
                src={withBasePath(photo.src)}
                alt={photo.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/65 transition-all duration-300 flex items-end">
                <div className="p-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blush text-navy">
                    {photo.category}
                  </span>
                  <p className="font-serif text-ivory font-semibold mt-1.5">
                    {photo.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
