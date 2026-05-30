'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-py bg-white">
      <div className="container-travel">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-sand mb-3">Get in Touch</p>
          <h2 className="text-heading text-ink">Plan Your Journey</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Form */}
          <div>
            {submitted && (
              <div className="mb-6 bg-green-50 border border-green-200 rounded-xl px-5 py-4 text-sm text-green-800 font-medium">
                Message sent — we'll be in touch within 24 hours.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full border border-hairline rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/60 bg-warm focus:outline-none focus:border-ink transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border border-hairline rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/60 bg-warm focus:outline-none focus:border-ink transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your ideal trip..."
                  className="w-full border border-hairline rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/60 bg-warm focus:outline-none focus:border-ink transition-colors resize-none"
                />
              </div>
              <div className="flex gap-3 flex-wrap">
                <button
                  type="submit"
                  className="flex-1 bg-ink text-white rounded-xl py-3 text-sm font-semibold hover:bg-deep transition-colors"
                >
                  Send Message
                </button>
                <a
                  href="https://wa.me/15551234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-hairline rounded-xl px-5 py-3 text-sm font-medium text-ink hover:bg-warm transition-colors"
                >
                  <MessageCircle size={16} className="text-green-600" />
                  WhatsApp
                </a>
              </div>
            </form>
          </div>

          {/* Business details */}
          <div className="flex flex-col gap-8">
            <div className="space-y-5">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-warm border border-hairline flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-sand" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">Headquarters</p>
                  <p className="text-sm text-muted mt-0.5">15 Luxury Lane, Suite 400<br />Monaco, MC 98000</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-warm border border-hairline flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-sand" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">Phone</p>
                  <p className="text-sm text-muted mt-0.5">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-warm border border-hairline flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-sand" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">Email</p>
                  <p className="text-sm text-muted mt-0.5">hello@truetravel.co</p>
                </div>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="flex-1 min-h-[240px] rounded-2xl overflow-hidden border border-hairline bg-warm flex items-center justify-center">
              <div className="text-center px-6">
                <MapPin size={28} className="text-sand mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-sm text-muted">Monaco, Monte Carlo</p>
                <p className="text-xs text-muted/60 mt-1">Interactive map available on request</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
