# Ivory Bliss Events

**Plan · Celebrate · Remember**

A luxury event management website built with **Next.js**, **TypeScript**, and **Tailwind CSS** for **Ivory Bliss Events** — showcasing weddings, birthdays, engagements, baby showers, corporate galas, and private celebrations.

---

## ✨ Features

- **Editorial Luxury Theme**: Deep navy (`#162338`), soft blush (`#F3C6CF`), warm ivory (`#FDFBF7`), and champagne gold (`#C8A46B`) palette with `Playfair Display`, `Plus Jakarta Sans`, and `Great Vibes` typography.
- **Interactive Hero Carousel**: Multi-slide hero banner (`HeroSection`) with slide controls, pagination dots, and a curved gold-trimmed divider.
- **Services Grid**: 6-card horizontal showcase (`ServicesSection`) covering *Weddings*, *Birthdays*, *Engagements*, *Baby Showers*, *Corporate Events*, and *Parties & More*.
- **Special Showcase Banner**: Diagonal navy highlight card (`SpecialShowcaseSection`) paired with a 4-photo event strip and scroll-to-top signature bar.
- **About & Stats**: Brand story and key milestones (`AboutSection`).
- **Event Gallery**: Responsive masonry-style photo grid (`GallerySection`) with category hover overlays.
- **Contact & Booking**: Inquiry form, business hours, embedded Google Map, and direct WhatsApp CTA (`ContactSection` & `WhatsAppButton`).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI**: [React 19](https://react.dev/) & [Tailwind CSS 3](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Fonts**: `Playfair Display`, `Plus Jakarta Sans`, `Great Vibes` via `next/font/google`

---

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

---

## 📁 Project Structure

```text
ivory-bliss/
├── app/
│   ├── globals.css          # Global styles and custom clip-path utilities
│   ├── layout.tsx           # Root layout, Google Fonts, Navbar, Footer, WhatsAppButton
│   └── page.tsx             # Home page section composition
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── SpecialShowcaseSection.tsx
│   ├── AboutSection.tsx
│   ├── GallerySection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
├── public/
│   └── images/              # Event and service photography
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 🎨 Customization

- **Contact Details & Map**: Update `WHATSAPP_NUMBER`, `BUSINESS_EMAIL`, `BUSINESS_PHONE`, `BUSINESS_ADDRESS`, and `MAPS_EMBED_URL` in `components/ContactSection.tsx` (and matching details in `components/Footer.tsx`).
- **Photography**: Replace the images in `public/images/` (`hero-ballroom.jpg`, `service-wedding.jpg`, `service-birthday.jpg`, `service-engagement.jpg`, `service-babyshower.jpg`, `service-corporate.jpg`, `service-party.jpg`) with your own event photos.
