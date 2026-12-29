import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl, IMAGES } from '../data/nurseryData';
import { ImageWithFallback } from './ImageWithFallback';

export function ProductsSection() {
  const saplingWhatsApp = createWhatsAppUrl(
    'Hello Shegola Nursery, I would like to enquire about African Blackwood saplings. Please share available heights, pricing, and delivery details.'
  );

  const seedWhatsApp = createWhatsAppUrl(
    'Hello Shegola Nursery, I would like to enquire about imported African Blackwood seeds (₹50 per gram). Please share availability and delivery details.'
  );

  return (
    <section id="products" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-10 md:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
            Our Products
          </h2>
          <p className="mt-2.5 text-base text-[#4D6655]">
            Message us on WhatsApp with the quantity you need and your city to confirm stock and delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Saplings */}
          <article className="flex flex-col rounded-lg border border-[#DCE7DE] bg-white overflow-hidden transition-shadow duration-150 hover:shadow-md">
            <div className="aspect-[4/3] bg-[#EEF2F4]">
              <ImageWithFallback
                src={IMAGES.saplingSpecimen}
                alt="African Blackwood sapling in a black nursery polybag"
                className="w-full h-full"
                imgClassName="w-full h-full object-contain p-2"
                fallbackTitle="African Blackwood Saplings"
              />
            </div>

            <div className="flex-1 flex flex-col p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E8EFE9]">
                <h3 className="font-serif text-2xl font-bold text-[#14532D]">
                  African Blackwood Saplings
                </h3>
                <p className="text-xl font-bold text-[#166534] tabular-nums">
                  From ₹300 <span className="text-sm font-normal text-[#4D6655]">/ plant</span>
                </p>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#2F4736]">
                <li>• Standard height is approximately 1.5 feet.</li>
                <li>• Taller plants are available. Prices vary for taller plants.</li>
                <li>• Grown in sturdy polybags, ready for planting.</li>
              </ul>

              <div className="mt-auto pt-6">
                <a
                  href={saplingWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>Enquire for Saplings</span>
                </a>
                <p className="mt-2.5 text-xs text-[#5E7465] text-center">
                  Transportation charges are extra and depend on location.
                </p>
              </div>
            </div>
          </article>

          {/* Card 2: Seeds */}
          <article className="flex flex-col rounded-lg border border-[#DCE7DE] bg-white overflow-hidden transition-shadow duration-150 hover:shadow-md">
            <div className="aspect-[4/3] bg-[#F2F7F3]">
              <ImageWithFallback
                src={IMAGES.importedSeeds}
                alt="Imported dried African Blackwood seeds"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
                fallbackTitle="African Blackwood Seeds"
              />
            </div>

            <div className="flex-1 flex flex-col p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E8EFE9]">
                <h3 className="font-serif text-2xl font-bold text-[#14532D]">
                  African Blackwood Seeds
                </h3>
                <p className="text-xl font-bold text-[#166534] tabular-nums">
                  ₹50 <span className="text-sm font-normal text-[#4D6655]">/ gram</span>
                </p>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#2F4736]">
                <li>• Imported seed quality.</li>
                <li>• Minimum order quantity: 500 grams.</li>
                <li>• Good for nurseries and farms growing seedlings.</li>
              </ul>

              <div className="mt-auto pt-6">
                <a
                  href={seedWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>Enquire for Seeds</span>
                </a>
                <p className="mt-2.5 text-xs text-[#5E7465] text-center">
                  Transportation charges are extra and depend on location.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
