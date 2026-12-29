import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/nurseryData';

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-[#14532D] text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-xl font-bold">{BUSINESS.name}</p>
          <p className="mt-1 text-sm text-[#D9ECDE]">{t.footer.locationLine}</p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#E7F3EA]">
          <a href="#products" className="hover:text-white hover:underline">
            {t.nav.products}
          </a>
          <a href="#about" className="hover:text-white hover:underline">
            {t.nav.about}
          </a>
          <a href="#growing-guide" className="hover:text-white hover:underline">
            {t.nav.growingGuide}
          </a>
          <a href="#delivery" className="hover:text-white hover:underline">
            {t.nav.delivery}
          </a>
          <a href="#contact" className="hover:text-white hover:underline">
            {t.nav.contact}
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#D9ECDE]">
          <p>
            © {year} {BUSINESS.name}. {t.footer.rights}
          </p>
          <p className="tabular-nums">
            {BUSINESS.phoneDisplay} · {BUSINESS.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
