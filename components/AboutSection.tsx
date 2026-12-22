import Image from "next/image";
import { withBasePath } from "../lib/basePath";

export default function AboutSection() {
  const stats = [
    { number: "500+", label: "Events Delivered" },
    { number: "10+", label: "Years Experience" },
    { number: "98%", label: "Happy Clients" },
    { number: "50+", label: "Vendor Partners" },
  ];

  return (
    <section id="about" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left: Framed Editorial Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#ECE4D8] aspect-[4/5]">
              <Image
                src={withBasePath("/images/hero-ballroom.jpg")}
                alt="Ivory Bliss floral stage design"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-serif italic text-ivory text-lg">
                  &ldquo;Every event tells your story&rdquo;
                </p>
              </div>
            </div>
            {/* Floating Navy & Blush Badge */}
            <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-navy text-ivory rounded-2xl p-5 shadow-xl border border-champagne/40">
              <p className="font-serif text-3xl font-bold text-blush">10+</p>
              <p className="text-xs text-ivory/80 tracking-wide">Years of Bliss</p>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <p className="text-champagne-dark text-xs font-semibold tracking-[0.25em] uppercase">
                About Us
              </p>
              <span className="h-[1px] w-12 bg-champagne/60" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-navy mb-6 leading-tight">
              We Craft Moments <br />
              <span className="italic text-champagne-dark">You&apos;ll Cherish Forever</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-5">
              Ivory Bliss Events was born from a deep love for celebrations. Founded in
              Chennai, we have been orchestrating dream events for over a decade —
              from intimate gatherings to grand weddings of 1000+ guests.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Our team of creative directors, floral designers, and logistics experts
              works tirelessly behind the scenes so you can be fully present in every
              beautiful moment. We believe every event is unique, and we bring that
              philosophy to every single project.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl p-5 shadow-sm border border-[#ECE4D8]"
                >
                  <p className="font-serif text-3xl font-bold text-navy">{stat.number}</p>
                  <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
