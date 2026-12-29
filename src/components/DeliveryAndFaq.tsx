import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl, DELIVERY_ROWS } from '../data/nurseryData';

export function DeliveryAndFaq() {
  const deliveryWhatsApp = createWhatsAppUrl(
    'Hello Shegola Nursery, I would like to know the delivery details and transport charges for my location.'
  );

  return (
    <section id="delivery" className="py-16 md:py-24 bg-[#F2F7F3] border-y border-[#DCE7DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
            Delivery Information
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#2F4736] leading-relaxed">
            Delivery is available to different locations. Transportation charges depend on the destination and delivery requirements. Contact us for details.
          </p>
        </div>

        <div className="bg-white border border-[#DCE7DE] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#ECF4EE] border-b border-[#DCE7DE]">
                  <th className="py-3.5 px-5 text-sm font-semibold text-[#14532D]">Item</th>
                  <th className="py-3.5 px-5 text-sm font-semibold text-[#14532D]">Area</th>
                  <th className="py-3.5 px-5 text-sm font-semibold text-[#14532D]">
                    Dispatch &amp; Transport
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EFE9]">
                {DELIVERY_ROWS.map((row) => (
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
          <p className="text-sm text-[#4D6655]">
            Send your city or pin code and order quantity on WhatsApp so we can share the transport details before you confirm.
          </p>
          <a
            href={deliveryWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>Ask Delivery Charges</span>
          </a>
        </div>
      </div>
    </section>
  );
}
