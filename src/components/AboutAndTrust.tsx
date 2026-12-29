import { useState } from 'react';
import { FileText, MapPin, X } from 'lucide-react';
import { BUSINESS, IMAGES, KEY_HIGHLIGHTS } from '../data/nurseryData';
import { ImageWithFallback } from './ImageWithFallback';

export function AboutAndTrust() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <section id="about" className="py-16 md:py-24 bg-[#F2F7F3] border-y border-[#DCE7DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
              About Us
            </h2>
            <p className="mt-3 text-base text-[#2F4736] leading-relaxed">
              Shegola Nursery grows healthy African Blackwood saplings and supplies imported-quality seeds for farmers, landowners, and plant lovers. Our plants are raised carefully to suit Telangana’s climate.
            </p>
            <p className="mt-3 text-base text-[#2F4736] leading-relaxed">
              All orders are taken directly on WhatsApp, phone, or email. Just tell us how many saplings or grams of seeds you need and your delivery location.
            </p>

            {/* Simple key facts from the uploaded nursery sheet */}
            <h3 className="mt-7 font-serif text-xl font-bold text-[#14532D]">
              Why Grow African Blackwood?
            </h3>
            <ul className="mt-3 space-y-2 text-sm sm:text-base text-[#2F4736]">
              {KEY_HIGHLIGHTS.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <span className="text-[#166534] font-bold mt-0.5" aria-hidden="true">•</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            {/* Locations */}
            <div className="mt-7 pt-5 border-t border-[#D1E0D4] space-y-3">
              {BUSINESS.locationsList.map((loc) => (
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
                <span>View Nursery Details Sheet</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#DCE7DE] bg-white shadow-sm">
              <ImageWithFallback
                src={IMAGES.nurseryBeds}
                alt="Rows of young African Blackwood saplings at Shegola Nursery"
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
          aria-label="Shegola Nursery details sheet"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between px-4 py-3 bg-white border-b border-[#DCE7DE]">
              <p className="font-serif text-lg font-bold text-[#14532D]">
                Shegola Nursery Details
              </p>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close details sheet"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#14532D] hover:bg-[#EEF5F0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={IMAGES.nurserySheet}
              alt="Shegola Nursery details sheet with African Blackwood benefits and contact number"
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </section>
  );
}
