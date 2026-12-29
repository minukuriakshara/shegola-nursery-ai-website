import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS, createWhatsAppUrl } from '../data/nurseryData';

const NAV_LINKS = [
  { href: '#products', label: 'Products' },
  { href: '#about', label: 'About Us' },
  { href: '#growing-guide', label: 'Growing Guide' },
  { href: '#delivery', label: 'Delivery' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappUrl = createWhatsAppUrl(
    'Hello Shegola Nursery, I would like to ask about African Blackwood saplings and seeds.'
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE7DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand name */}
        <a
          href="#home"
          className="font-serif text-xl sm:text-2xl font-bold text-[#14532D] whitespace-nowrap shrink-0"
        >
          {BUSINESS.name}
        </a>

        {/* Zone 2: Simple single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2F4736] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#166534] text-white text-sm font-medium hover:bg-[#14532D] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#14532D] hover:bg-[#EEF5F0] transition-colors shrink-0"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#DCE7DE] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EEF5F0]">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-base font-medium text-[#1A2E20]"
            >
              Home
            </a>
            {NAV_LINKS.map((link) => (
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
            <span>Order on WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
