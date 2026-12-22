"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-md shadow-lg border-b border-champagne/20"
          : "bg-navy/90 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="#home"
          onClick={() => setActive("Home")}
          className="flex items-center gap-3 group"
        >
          <svg
            className="w-9 h-9 text-champagne transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M24 8C20 15 19 22 24 30C29 22 28 15 24 8Z" />
            <path d="M24 30C16 26 11 20 10 13C16 14 21 19 24 30Z" />
            <path d="M24 30C32 26 37 20 38 13C32 14 27 19 24 30Z" />
            <path d="M24 30C15 30 9 27 6 22C12 22 18 25 24 30Z" />
            <path d="M24 30C33 30 39 27 42 22C36 22 30 25 24 30Z" />
            <path d="M16 35H32" strokeLinecap="round" />
            <circle cx="24" cy="39" r="1.5" fill="currentColor" stroke="none" />
          </svg>
          <div>
            <span className="block font-serif text-xl md:text-2xl font-semibold text-ivory tracking-wide leading-none">
              Ivory Bliss
            </span>
            <span className="block text-[9px] tracking-[0.26em] text-champagne-light uppercase mt-1">
              Plan · Celebrate · Remember
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = active === link.label;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setActive(link.label)}
                  className={`text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-blush text-navy font-semibold shadow-sm"
                      : "text-ivory/85 hover:text-blush"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-blush hover:bg-blush-soft text-navy text-sm font-semibold py-2 px-5 rounded-full transition-all duration-200 shadow-md hover:shadow-blush/25"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
              />
            </svg>
            <span>Book Your Event</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-blush p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-navy-deep/95 backdrop-blur-md border-t border-white/10 px-6 pb-6 pt-3">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`block py-2 px-4 rounded-full text-sm font-medium ${
                    active === link.label
                      ? "bg-blush text-navy font-semibold"
                      : "text-ivory/85 hover:text-blush"
                  }`}
                  onClick={() => {
                    setActive(link.label);
                    setMenuOpen(false);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                className="bg-blush text-navy text-sm font-semibold py-2.5 px-6 rounded-full inline-flex items-center gap-2"
                onClick={() => setMenuOpen(false)}
              >
                Book Your Event →
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
