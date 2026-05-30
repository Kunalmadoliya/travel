'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Fleet', href: '#cars' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-nav' : 'bg-transparent'
        }`}
      >
        <div className="container-travel">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 flex-shrink-0">
              <span
                className={`text-lg font-semibold tracking-tight transition-colors duration-300 ${
                  scrolled ? 'text-ink' : 'text-white'
                }`}
              >
                True<span className="text-sand">Travel</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-sand ${
                    scrolled ? 'text-ink' : 'text-white/90'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <a
                href="#contact"
                className={`inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  scrolled
                    ? 'bg-ink text-white hover:bg-deep'
                    : 'bg-white text-ink hover:bg-white/90'
                }`}
              >
                Book Now
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-ink hover:bg-hairline' : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sheet */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white flex flex-col">
            <div className="flex items-center justify-between px-6 h-16 border-b border-hairline">
              <span className="text-lg font-semibold tracking-tight text-ink">
                True<span className="text-sand">Travel</span>
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-lg text-muted hover:bg-warm"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col px-6 py-8 gap-1 flex-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium text-ink py-3 border-b border-hairline last:border-0 hover:text-sand transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="px-6 pb-8">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center bg-ink text-white rounded-full py-3 text-sm font-medium hover:bg-deep transition-colors"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
