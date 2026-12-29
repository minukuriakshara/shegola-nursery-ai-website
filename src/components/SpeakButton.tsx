import { Square, Volume2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SpeakButtonProps {
  id: string;
  text: string;
  className?: string;
}

export function SpeakButton({ id, text, className = '' }: SpeakButtonProps) {
  const { playingId, noticeForId, noticeText, speak, t } = useLanguage();
  const isPlaying = playingId === id;
  const showNotice = noticeForId === id && noticeText;

  return (
    <div className={`inline-flex flex-col items-start gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={() => speak(id, text)}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? t.audio.stop : t.audio.listen}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] sm:min-h-[34px] ${
          isPlaying
            ? 'bg-[#166534] text-white border-[#166534] hover:bg-[#14532D]'
            : 'bg-white text-[#166534] border-[#B8D0BE] hover:bg-[#ECF4EE] hover:border-[#166534]'
        }`}
      >
        {isPlaying ? (
          <Square className="w-3.5 h-3.5 fill-current shrink-0" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
        )}
        <span>{isPlaying ? t.audio.stop : t.audio.listen}</span>
      </button>
      {showNotice && (
        <p className="text-xs text-[#6B4A14] bg-[#FEF9EC] border border-[#EED9A5] rounded px-2.5 py-1 max-w-xs leading-snug">
          {noticeText}
        </p>
      )}
    </div>
  );
}
