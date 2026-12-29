import { useState } from 'react';
import { FileText, MapPin, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES } from '../data/nurseryData';
import { ImageWithFallback } from './ImageWithFallback';
import { SpeakButton } from './SpeakButton';

export function AboutAndTrust() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 md:py-24 bg-[#F2F7F3] border-y border-[#DCE7DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
                {t.about.heading}
              </h2>
              <SpeakButton id="about" text={t.about.speakText} />
            </div>
            <p className="mt-3 text-base text-[#2F4736] leading-relaxed">
              {t.about.paragraph1}
            </p>
            <p className="mt-3 text-base text-[#2F4736] leading-relaxed">
              {t.about.paragraph2}
            </p>

            {/* Simple key facts from the uploaded nursery sheet */}
            <h3 className="mt-7 font-serif text-xl font-bold text-[#14532D]">
              {t.about.whyHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm sm:text-base text-[#2F4736]">
              {t.about.highlights.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <span className="text-[#166534] font-bold mt-0.5" aria-hidden="true">•</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            {/* Locations */}
            <div className="mt-7 pt-5 border-t border-[#D1E0D4] space-y-3">
              {t.about.locations.map((loc) => (
                <div key={loc.title} className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#166534] mt-1 shrink-0" strokeWidth={1.8} />
                  <p className="text-sm text-[#2F4736]">
                    <strong className="font-semibold text-[#14532D]">{loc.title}:</strong>{' '}
                    {loc.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white border border-[#166534]/35 text-sm font-medium text-[#14532D] hover:border-[#166534] hover:bg-[#ECF4EE] transition-colors min-h-[44px]"
              >
                <FileText className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>{t.about.sheetButton}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#DCE7DE] bg-white shadow-sm">
              <ImageWithFallback
                src={IMAGES.nurseryBeds}
                alt={t.about.imageAlt}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
                fallbackTitle="Shegola Nursery Beds"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modal showing the user's uploaded nursery sheet */}
      {sheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.about.sheetTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between px-4 py-3 bg-white border-b border-[#DCE7DE]">
              <p className="font-serif text-lg font-bold text-[#14532D]">
                {t.about.sheetTitle}
              </p>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label={t.about.sheetClose}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#14532D] hover:bg-[#EEF5F0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={IMAGES.nurserySheet}
              alt={t.about.sheetAlt}
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </section>
  );
}
