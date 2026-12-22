'use client';

import { useState, useEffect } from 'react';
import { AGENCY } from '@/data/agency';

const slug = (label: string) => label.toLowerCase().replace(/\s+/g, '-');

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div
        className={`mx-auto max-w-6xl rounded-[1.75rem] border transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-white/10 bg-[#0d0b18]/85 shadow-2xl shadow-black/40 backdrop-blur-xl'
            : 'border-transparent'
        }`}
      >
        <nav className="flex h-16 items-center justify-between pl-4 pr-3">
          <a href="#" id="nav-logo" onClick={close} className="group flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime font-display text-sm font-extrabold text-ink transition-transform duration-300 group-hover:rotate-12">
              gH
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              go<span className="text-lime">High</span>Tech
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {AGENCY.nav.map((item) => (
              <li key={item.href}>
                <a
                  id={`nav-${slug(item.label)}`}
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-white/65 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a id="nav-cta-contact" href="#contact" className="btn-primary hidden lg:inline-flex px-5! py-2.5!">
            Start a Project →
          </a>

          <button
            id="nav-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full hover:bg-white/10"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`h-0.5 w-5 bg-white transition ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 bg-white transition ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-5 bg-white transition ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </nav>

        {menuOpen && (
          <ul className="lg:hidden flex max-h-[75vh] flex-col gap-1 overflow-y-auto border-t border-white/10 p-3">
            {AGENCY.nav.map((item) => (
              <li key={item.href}>
                <a
                  id={`mobile-nav-${slug(item.label)}`}
                  href={item.href}
                  onClick={close}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a id="mobile-nav-cta" href="#contact" onClick={close} className="btn-primary w-full">
                Start a Project →
              </a>
            </li>
          </ul>
        )}
      </div>
    </header>
  );
}
