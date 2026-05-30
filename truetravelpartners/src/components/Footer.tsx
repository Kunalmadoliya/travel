"use client";

import {useState} from "react";
import { FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";

const footerLinks = {
  Explore: [
    {label: "Car Rentals", href: "#cars"},
    {label: "Destinations", href: "#destinations"},
    {label: "Private Tours", href: "#services"},
    {label: "Luxury Hotels", href: "#services"},
    {label: "Airport Transfers", href: "#services"},
  ],
  Company: [
    {label: "About Us", href: "#about"},
    {label: "Our Story", href: "#about"},
    {label: "Careers", href: "#"},
    {label: "Press", href: "#"},
    {label: "Contact", href: "#contact"},
  ],
  Legal: [
    {label: "Privacy Policy", href: "#"},
    {label: "Terms of Service", href: "#"},
    {label: "Cookie Policy", href: "#"},
    {label: "Cancellation Policy", href: "#"},
  ],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [signed, setSigned] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    setSigned(true);
    setEmail("");
  };

  return (
    <footer className="bg-deep text-white/80">
      {/* Newsletter row */}
      <div className="border-b border-white/10">
        <div className="container-travel py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-white font-semibold text-base">
                Stay in the know
              </p>
              <p className="text-sm text-white/50 mt-0.5">
                Curated travel ideas and exclusive offers.
              </p>
            </div>
            {signed ? (
              <p className="text-sm text-sand font-medium">
                You're subscribed. Thank you.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="flex gap-2 w-full md:w-auto md:max-w-sm"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/40 transition-colors"
                />
                <button
                  type="submit"
                  className="bg-sand text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-sand/90 transition-colors flex-shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main columns */}
      <div className="container-travel py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-white text-xl font-semibold tracking-tight mb-3">
              True<span className="text-sand">Travel</span>
            </p>
            <p className="text-sm text-white/50 leading-relaxed max-w-[200px]">
              Premium travel experiences and luxury car rentals worldwide.
            </p>
            <div className="flex gap-3 mt-5">
              {[FaInstagram, FaTwitter, FaLinkedin, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-white text-sm font-semibold mb-4">{section}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white/80 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="container-travel py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} True Travel Partners. All rights
            reserved.
          </p>
          <p className="text-xs text-white/40">
            Crafted with care for discerning travelers.
          </p>
        </div>
      </div>
    </footer>
  );
}
