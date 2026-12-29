import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, createWhatsAppUrl } from '../data/nurseryData';

export function ContactSection() {
  const whatsappUrl = createWhatsAppUrl(
    'Hello Shegola Nursery, I would like to ask about African Blackwood saplings and seeds.'
  );

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Heading & Direct Actions */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
              Contact Us
            </h2>
            <p className="mt-3 text-base text-[#4D6655] leading-relaxed">
              Message us directly on WhatsApp, call us, or send an email to check stock, prices for taller plants, and delivery details.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>Order on WhatsApp</span>
              </a>
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-[#166534]/35 text-[#14532D] text-sm font-semibold hover:border-[#166534] hover:bg-[#ECF4EE] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <Phone className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Direct Contact Details Card */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-lg bg-[#F2F7F3] border border-[#DCE7DE]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#166534] mt-0.5 shrink-0" strokeWidth={1.8} />
                <div>
                  <p className="text-xs font-medium text-[#4D6655]">WhatsApp &amp; Phone</p>
                  <a
                    href={BUSINESS.telHref}
                    className="mt-0.5 block text-lg font-bold text-[#14532D] hover:underline tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#166534] mt-0.5 shrink-0" strokeWidth={1.8} />
                <div>
                  <p className="text-xs font-medium text-[#4D6655]">Email</p>
                  <a
                    href={BUSINESS.mailtoHref}
                    className="mt-0.5 block text-base font-semibold text-[#14532D] hover:underline break-all"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#D1E0D4] flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#166534] mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-xs font-medium text-[#4D6655]">Locations</p>
                <div className="mt-1.5 space-y-1.5 text-sm sm:text-base text-[#2F4736]">
                  {BUSINESS.locationsList.map((loc) => (
                    <p key={loc.title}>{loc.detail}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
