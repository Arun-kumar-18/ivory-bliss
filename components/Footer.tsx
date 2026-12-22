export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-ivory/90 border-t border-champagne/25">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-blush-light mb-2">
              Ivory Bliss
            </h2>
            <p className="text-[10px] tracking-[0.26em] text-champagne uppercase mb-4">
              Plan · Celebrate · Remember
            </p>
            <p className="text-ivory/70 leading-relaxed text-sm">
              Crafting unforgettable moments with elegance and passion. Your dream event,
              beautifully executed.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif font-semibold text-blush-light mb-4 tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                ["Home", "#home"],
                ["Services", "#services"],
                ["About Us", "#about"],
                ["Gallery", "#gallery"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-ivory/70 hover:text-blush text-sm transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-serif font-semibold text-blush-light mb-4 tracking-wide">
              Get In Touch
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              <li>12, Nungambakkam High Road, Chennai, Tamil Nadu 600034</li>
              <li>
                <a href="tel:+919876543210" className="hover:text-blush transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:hello@ivorybliss.in" className="hover:text-blush transition-colors">
                  hello@ivorybliss.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ivory/50 text-sm">
            © {year} Ivory Bliss Events. All rights reserved.
          </p>
          <p className="font-script text-xl text-blush/80">
            Creating Memories, Celebrating Life
          </p>
        </div>
      </div>
    </footer>
  );
}
