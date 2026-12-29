import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language, LANGUAGE_OPTIONS } from '../data/translations';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <label className="relative inline-flex items-center shrink-0">
      <span className="sr-only">Select language</span>
      <Globe
        className="w-4 h-4 text-[#166534] pointer-events-none absolute left-2.5"
        strokeWidth={1.8}
        aria-hidden="true"
      />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        aria-label="Select language"
        className="h-9 pl-8 pr-6 rounded-md border border-[#C6D8CA] bg-[#F2F7F3] text-xs sm:text-sm font-medium text-[#14532D] hover:border-[#166534] focus:border-[#166534] focus:outline-none cursor-pointer"
      >
        {LANGUAGE_OPTIONS.map((opt) => (
          <option key={opt.code} value={opt.code}>
            {opt.nativeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
