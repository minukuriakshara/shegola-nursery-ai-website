import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { createWhatsAppUrl } from '../data/nurseryData';
import { SpeakButton } from './SpeakButton';

export function DeliveryAndFaq() {
  const { t } = useLanguage();
  const deliveryWhatsApp = createWhatsAppUrl(t.delivery.whatsappMessage);

  return (
    <section id="delivery" className="py-16 md:py-24 bg-[#F2F7F3] border-y border-[#DCE7DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
              {t.delivery.heading}
            </h2>
            <SpeakButton id="delivery" text={t.delivery.speakText} />
          </div>
          <p className="mt-3 text-base sm:text-lg text-[#2F4736] leading-relaxed">
            {t.delivery.description}
          </p>
        </div>

        <div className="bg-white border border-[#DCE7DE] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#ECF4EE] border-b border-[#DCE7DE]">
                  <th className="py-3.5 px-5 text-sm font-semibold text-[#14532D]">
                    {t.delivery.tableItem}
                  </th>
                  <th className="py-3.5 px-5 text-sm font-semibold text-[#14532D]">
                    {t.delivery.tableArea}
                  </th>
                  <th className="py-3.5 px-5 text-sm font-semibold text-[#14532D]">
                    {t.delivery.tableDetails}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EFE9]">
                {t.delivery.rows.map((row) => (
                  <tr key={row.item}>
                    <td className="py-4 px-5 font-semibold text-[#14532D] whitespace-nowrap align-top">
                      {row.item}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-[#2F4736] align-top">
                      {row.area}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-[#4D6655] align-top">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#4D6655]">{t.delivery.note}</p>
          <a
            href={deliveryWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>{t.delivery.button}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
