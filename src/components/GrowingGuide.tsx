import { useLanguage } from '../context/LanguageContext';
import { SpeakButton } from './SpeakButton';

export function GrowingGuide() {
  const { t } = useLanguage();

  return (
    <section id="growing-guide" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-10 md:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532D]">
            {t.growingGuide.heading}
          </h2>
          <p className="mt-2.5 text-base text-[#4D6655]">
            {t.growingGuide.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Saplings */}
          <div className="p-6 sm:p-8 rounded-lg bg-[#F2F7F3] border border-[#DCE7DE]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-2xl font-bold text-[#14532D]">
                {t.growingGuide.saplingsTitle}
              </h3>
              <SpeakButton id="guide-saplings" text={t.growingGuide.saplingsSpeakText} />
            </div>
            <ol className="mt-5 space-y-3.5 text-sm sm:text-base text-[#2F4736]">
              {t.growingGuide.saplingsSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-bold text-[#166534] tabular-nums shrink-0">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Seeds */}
          <div className="p-6 sm:p-8 rounded-lg bg-[#F2F7F3] border border-[#DCE7DE]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-2xl font-bold text-[#14532D]">
                {t.growingGuide.seedsTitle}
              </h3>
              <SpeakButton id="guide-seeds" text={t.growingGuide.seedsSpeakText} />
            </div>
            <ol className="mt-5 space-y-3.5 text-sm sm:text-base text-[#2F4736]">
              {t.growingGuide.seedsSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-bold text-[#166534] tabular-nums shrink-0">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
