import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, createWhatsAppUrl } from '../data/nurseryData';
import { LanguageToggle } from './LanguageToggle';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { href: '#products', label: t.nav.products },
    { href: '#about', label: t.nav.about },
    { href: '#growing-guide', label: t.nav.growingGuide },
    { href: '#delivery', label: t.nav.delivery },
    { href: '#contact', label: t.nav.contact },
  ];

  const whatsappUrl = createWhatsAppUrl(t.hero.whatsappMessage);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE7DE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand name */}
        <a
          href="#home"
          className="font-serif text-lg sm:text-2xl font-bold text-[#14532D] whitespace-nowrap shrink-0"
        >
          {BUSINESS.name}
        </a>

        {/* Zone 2: Desktop nav links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2F4736] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + WhatsApp action (desktop) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageToggle />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#166534] text-white text-sm font-medium hover:bg-[#14532D] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>{t.nav.whatsapp}</span>
          </a>
        </div>

        {/* Mobile / tablet controls: always-visible language toggle + menu button */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#14532D] hover:bg-[#EEF5F0] transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#DCE7DE] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EEF5F0]">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-base font-medium text-[#1A2E20]"
            >
              {t.nav.home}
            </a>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-[#1A2E20]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#166534] text-white text-sm font-medium hover:bg-[#14532D] transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
            <span>{t.nav.orderWhatsapp}</span>
          </a>
        </div>
      )}
    </header>
  );
}
