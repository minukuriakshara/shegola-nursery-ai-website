import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, createWhatsAppUrl, IMAGES } from '../data/nurseryData';
import { ImageWithFallback } from './ImageWithFallback';
import { SpeakButton } from './SpeakButton';

export function Hero() {
  const { t } = useLanguage();
  const whatsappUrl = createWhatsAppUrl(t.hero.whatsappMessage);

  return (
    <section id="home" className="bg-[#F2F7F3] border-b border-[#DCE7DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clear, simple headline & actions */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#166534]">
              {t.hero.locationLine}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold text-[#14532D] leading-[1.16] [text-wrap:balance]">
              {t.hero.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#354E3C] leading-relaxed">
              {t.hero.description}
            </p>
            <div className="mt-4">
              <SpeakButton id="hero" text={t.hero.speakText} />
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>{t.hero.orderWhatsapp}</span>
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-white border border-[#166534]/35 text-[#14532D] text-sm font-semibold hover:border-[#166534] hover:bg-[#ECF4EE] transition-colors whitespace-nowrap min-h-[48px]"
              >
                {t.hero.viewProducts}
              </a>
            </div>
          </div>

          {/* Right: Real nursery photo */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#DCE7DE] bg-white shadow-sm">
              <ImageWithFallback
                src={IMAGES.nurseryBeds}
                alt={t.about.imageAlt}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
                loading="eager"
                fallbackTitle="Shegola Nursery Saplings"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Simple 3-column price and contact strip */}
      <div className="bg-white border-t border-[#DCE7DE]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E3ECE5]">
          <div className="py-5 sm:pr-6">
            <p className="text-xs font-medium text-[#4D6655]">{t.hero.statSaplingsLabel}</p>
            <p className="mt-0.5 text-lg font-bold text-[#14532D] tabular-nums">
              {t.hero.statSaplingsValue}
            </p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="text-xs font-medium text-[#4D6655]">{t.hero.statSeedsLabel}</p>
            <p className="mt-0.5 text-lg font-bold text-[#14532D] tabular-nums">
              {t.hero.statSeedsValue}
            </p>
          </div>
          <div className="py-5 sm:pl-6">
            <p className="text-xs font-medium text-[#4D6655]">{t.hero.statPhoneLabel}</p>
            <a
              href={BUSINESS.telHref}
              className="mt-0.5 block text-lg font-bold text-[#14532D] hover:underline tabular-nums"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
