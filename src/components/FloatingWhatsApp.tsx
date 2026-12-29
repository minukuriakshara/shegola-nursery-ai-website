import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../data/nurseryData';

export function FloatingWhatsApp() {
  const href = createWhatsAppUrl(
    'Hello Shegola Nursery, I would like to enquire about African Blackwood saplings and seeds.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Shegola Nursery on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 sm:px-5 h-12 rounded-full bg-[#166534] text-white shadow-lg hover:bg-[#14532D] transition-colors"
    >
      <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.8} />
      <span className="text-sm font-semibold whitespace-nowrap hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
