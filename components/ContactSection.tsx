"use client";
import { useState } from "react";

const WHATSAPP_NUMBER = "919876543210";
const BUSINESS_EMAIL = "hello@ivorybliss.in";
const BUSINESS_PHONE = "+91 98765 43210";
const BUSINESS_ADDRESS = "12, Nungambakkam High Road, Chennai, Tamil Nadu 600034, India";
const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5753!2d80.2447!3d13.0574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzI2LjciTiA4MMKwMTQnNDAuOSJF!5e0!3m2!1sen!2sin!4v1234567890";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", eventType: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    "Hi Ivory Bliss! I'd like to enquire about your event management services."
  );

  return (
    <section id="contact" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-[1px] w-12 bg-champagne/60" />
            <p className="text-champagne-dark text-xs font-semibold tracking-[0.25em] uppercase">
              Let&apos;s Connect
            </p>
            <span className="h-[1px] w-12 bg-champagne/60" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-navy mb-4">
            Contact Us
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Ready to plan your dream event? Reach out and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Details + Map */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "Address", value: BUSINESS_ADDRESS },
                { label: "Phone", value: BUSINESS_PHONE },
                { label: "Email", value: BUSINESS_EMAIL },
                { label: "Hours", value: "Mon–Sat: 9 AM – 7 PM" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-xl p-5 shadow-sm border border-[#ECE4D8]"
                >
                  <p className="text-[11px] text-champagne-dark font-semibold uppercase tracking-widest mb-1.5">
                    {item.label}
                  </p>
                  <p className="text-sm text-navy font-medium leading-relaxed">{item.value}</p>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-navy hover:bg-navy-light text-ivory rounded-2xl px-6 py-5 transition-all duration-300 shadow-lg hover:-translate-y-0.5 border border-champagne/30"
            >
              <div className="w-11 h-11 rounded-full bg-blush text-navy flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.062.522 4.004 1.447 5.699L0 24l6.395-1.681A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.058-1.411l-.362-.216-3.797.998 1.014-3.7-.236-.379A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
              </div>
              <div>
                <p className="font-serif font-semibold text-lg text-blush-light">
                  Chat on WhatsApp
                </p>
                <p className="text-ivory/75 text-sm">Instant consultation with our planners</p>
              </div>
              <span className="ml-auto text-blush">→</span>
            </a>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-[#ECE4D8]">
              <iframe
                src={MAPS_EMBED_URL}
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ivory Bliss Events Location"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-[#ECE4D8]">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-16 h-16 rounded-full bg-blush-light text-navy flex items-center justify-center mb-5">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-navy mb-3">Thank You!</h3>
                <p className="text-slate-500">
                  We&apos;ve received your message and will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-serif text-2xl font-semibold text-navy mb-4">
                  Send Us a Message
                </h3>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5 font-medium">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Priya Sharma"
                      className="w-full border border-[#E5DDD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blush focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5 font-medium">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full border border-[#E5DDD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blush focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-1.5 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="priya@example.com"
                    className="w-full border border-[#E5DDD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blush focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-1.5 font-medium">
                    Event Type *
                  </label>
                  <select
                    name="eventType"
                    required
                    value={form.eventType}
                    onChange={handleChange}
                    className="w-full border border-[#E5DDD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blush focus:border-transparent bg-white"
                  >
                    <option value="">Select event type…</option>
                    <option>Wedding</option>
                    <option>Birthday</option>
                    <option>Engagement</option>
                    <option>Baby Shower</option>
                    <option>Corporate Event</option>
                    <option>Parties &amp; More</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-1.5 font-medium">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your event — date, venue, guest count, vision…"
                    className="w-full border border-[#E5DDD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blush focus:border-transparent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy hover:bg-navy-light text-blush-light font-semibold py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
