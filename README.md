# Ivory Bliss Events

### Plan · Celebrate · Remember

A luxury event management website designed for **Ivory Bliss Events**, showcasing elegant event planning and memorable celebrations. Built with **Next.js 16, React 19, TypeScript, and Tailwind CSS**, featuring a premium editorial design and responsive user experience.

---

## ✨ Features

- **Luxury Editorial Design** – Elegant navy, blush, ivory, and champagne gold color palette with premium typography.
- **Interactive Hero Carousel** – Multi-slide hero banner with navigation controls, pagination dots, and a decorative gold-trimmed divider.
- **Event Services** – Six dedicated service categories:
  - Weddings
  - Birthdays
  - Engagements
  - Baby Showers
  - Corporate Events
  - Parties & More
- **Special Showcase** – Premium promotional banner with an elegant event photography strip.
- **About Section** – Brand introduction, story, and business milestones.
- **Event Gallery** – Responsive masonry-style photo gallery with interactive category overlays.
- **Contact & Booking** – Inquiry form, business hours, and embedded Google Maps.
- **WhatsApp Integration** – Direct WhatsApp contact for customer inquiries and bookings.
- **Responsive Layout** – Optimized experience across desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and App Router |
| React 19 | UI development |
| TypeScript | Type-safe development |
| Tailwind CSS 3 | Styling and responsive layouts |
| Google Fonts | Premium typography |
| Google Maps | Location integration |
| WhatsApp | Direct customer communication |

### Typography

- Playfair Display
- Plus Jakarta Sans
- Great Vibes

### Color Palette

| Color | Hex Code | Usage |
|---|---|---|
| Deep Navy | `#162338` | Primary backgrounds |
| Soft Blush | `#F3C6CF` | Accent elements |
| Warm Ivory | `#FDFBF7` | Main background |
| Champagne Gold | `#C8A46B` | Premium highlights |

---

## 📁 Project Structure

```text
ivory-bliss/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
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
│   └── images/
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd ivory-bliss
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
```

### 5. Run production server

```bash
npm run start
```

---

## 🎨 Customization

### Contact Information

Update the following constants in `components/ContactSection.tsx`:

- `WHATSAPP_NUMBER`
- `BUSINESS_EMAIL`
- `BUSINESS_PHONE`
- `BUSINESS_ADDRESS`
- `MAPS_EMBED_URL`

Make sure the corresponding details in `components/Footer.tsx` are updated as well.

### Event Photography

Replace the images inside `public/images/` with your own event photographs.

Suggested image files:

```text
hero-ballroom.jpg
service-wedding.jpg
service-birthday.jpg
service-engagement.jpg
service-babyshower.jpg
service-corporate.jpg
service-party.jpg
```

---

## 💎 Brand Identity

**Ivory Bliss Events** brings elegance, creativity, and thoughtful planning together to create unforgettable celebrations.

*Plan beautifully. Celebrate meaningfully. Remember forever.*

---

## 👨‍💻 Developed With

Built with passion using Next.js, TypeScript, React, and Tailwind CSS.
