import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { createWhatsAppUrl, IMAGES } from '../data/nurseryData';
import { ImageWithFallback } from './ImageWithFallback';
import { SpeakButton } from './SpeakButton';

export function ProductsSection() {
  const { t } = useLanguage();

  const saplingWhatsApp = createWhatsAppUrl(t.products.saplings.whatsappMessage);
  const seedWhatsApp = createWhatsAppUrl(t.products.seeds.whatsappMessage);

  return (
    <section id="products" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-10 md:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
            {t.products.heading}
          </h2>
          <p className="mt-2.5 text-base text-[#4D6655]">
            {t.products.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Saplings */}
          <article className="flex flex-col rounded-lg border border-[#DCE7DE] bg-white overflow-hidden transition-shadow duration-150 hover:shadow-md">
            <div className="aspect-[4/3] bg-[#EEF2F4]">
              <ImageWithFallback
                src={IMAGES.saplingSpecimen}
                alt={t.products.saplings.imageAlt}
                className="w-full h-full"
                imgClassName="w-full h-full object-contain p-2"
                fallbackTitle={t.products.saplings.title}
              />
            </div>

            <div className="flex-1 flex flex-col p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E8EFE9]">
                <h3 className="font-serif text-2xl font-bold text-[#14532D]">
                  {t.products.saplings.title}
                </h3>
                <p className="text-xl font-bold text-[#166534] tabular-nums">
                  {t.products.saplings.price}{' '}
                  <span className="text-sm font-normal text-[#4D6655]">
                    {t.products.saplings.unit}
                  </span>
                </p>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#2F4736]">
                {t.products.saplings.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>

              <div className="mt-4">
                <SpeakButton id="product-saplings" text={t.products.saplings.speakText} />
              </div>

              <div className="mt-auto pt-6">
                <a
                  href={saplingWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>{t.products.saplings.button}</span>
                </a>
                <p className="mt-2.5 text-xs text-[#5E7465] text-center">
                  {t.products.transportNote}
                </p>
              </div>
            </div>
          </article>

          {/* Card 2: Seeds */}
          <article className="flex flex-col rounded-lg border border-[#DCE7DE] bg-white overflow-hidden transition-shadow duration-150 hover:shadow-md">
            <div className="aspect-[4/3] bg-[#F2F7F3]">
              <ImageWithFallback
                src={IMAGES.importedSeeds}
                alt={t.products.seeds.imageAlt}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
                fallbackTitle={t.products.seeds.title}
              />
            </div>

            <div className="flex-1 flex flex-col p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E8EFE9]">
                <h3 className="font-serif text-2xl font-bold text-[#14532D]">
                  {t.products.seeds.title}
                </h3>
                <p className="text-xl font-bold text-[#166534] tabular-nums">
                  {t.products.seeds.price}{' '}
                  <span className="text-sm font-normal text-[#4D6655]">
                    {t.products.seeds.unit}
                  </span>
                </p>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#2F4736]">
                {t.products.seeds.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>

              <div className="mt-4">
                <SpeakButton id="product-seeds" text={t.products.seeds.speakText} />
              </div>

              <div className="mt-auto pt-6">
                <a
                  href={seedWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>{t.products.seeds.button}</span>
                </a>
                <p className="mt-2.5 text-xs text-[#5E7465] text-center">
                  {t.products.transportNote}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
