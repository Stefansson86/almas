import { useState } from 'react';
import { RotateCcw, Star } from 'lucide-react';
import { CELEBRATION_IMAGE, getTopicMeta, getUnicornById } from '../data/unicorns';
import type { RoundResult } from '../types/game';

interface SummaryViewProps {
  result: RoundResult;
  totalStars: number;
  onPlayAgain: () => void;
  onBackHome: () => void;
  onOpenStable: () => void;
}

export function SummaryView({
  result,
  totalStars,
  onPlayAgain,
  onBackHome,
  onOpenStable,
}: SummaryViewProps) {
  const [imageError, setImageError] = useState(false);
  const topicMeta = getTopicMeta(result.topic);
  const unlockedUnicorn = result.newlyUnlockedUnicornId
    ? getUnicornById(result.newlyUnlockedUnicornId)
    : null;

  const displayImage = unlockedUnicorn ? unlockedUnicorn.image : CELEBRATION_IMAGE;

  return (
    <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-8 py-6 sm:py-14 flex flex-col justify-center">
      <section className="bg-white rounded-3xl border border-[#F2DCE4] p-6 sm:p-11 flex flex-col items-center text-center gap-6">
        <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-3xl overflow-hidden bg-[#FDF7F9] border border-[#F4E1E9] flex items-center justify-center">
          {!imageError ? (
            <img
              src={displayImage}
              alt={unlockedUnicorn ? unlockedUnicorn.name : 'Firande enhörning'}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <Star className="w-12 h-12 text-[#D95B87] fill-[#FCE4EE]" />
          )}
        </div>

        <div className="space-y-2.5 max-w-md">
          <p className="text-xs sm:text-sm text-[#7A5B6B] tabular-nums">
            {topicMeta.title} · {result.totalQuestions} av {result.totalQuestions} klara ·{' '}
            {result.firstTryCorrect} på första försöket
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#2B1B24] text-balance">
            Fantastiskt jobbat, Alma!
          </h1>
          <p className="text-sm sm:text-base text-[#5E4150] leading-relaxed">
            Du samlade{' '}
            <strong className="font-semibold text-[#C23B6B] tabular-nums">
              {result.starsEarned} nya stjärnor
            </strong>{' '}
            och har nu totalt{' '}
            <strong className="font-semibold text-[#2B1B24] tabular-nums">
              {totalStars} stjärnor
            </strong>
            .
          </p>
        </div>

        {unlockedUnicorn && (
          <div className="w-full max-w-md rounded-2xl bg-[#FDF7F9] border border-[#EBCAD8] px-5 py-4 space-y-1">
            <p className="text-xs font-medium text-[#C23B6B]">Ny enhörningskompis upplåst</p>
            <p className="font-display text-base sm:text-lg font-semibold text-[#2B1B24]">
              {unlockedUnicorn.name} har flyttat in i stallet
            </p>
            <p className="text-xs sm:text-sm text-[#6F4E5F]">{unlockedUnicorn.description}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto pt-1">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-white bg-[#C23B6B] hover:bg-[#A9315C] active:scale-[0.98] rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B6B]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Spela en runda till</span>
          </button>

          {unlockedUnicorn ? (
            <button
              type="button"
              onClick={onOpenStable}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 text-sm font-medium text-[#2B1B24] bg-[#FDF7F9] hover:bg-[#F9EBF0] border border-[#EACBD8] rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Träffa {unlockedUnicorn.name}
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackHome}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 text-sm font-medium text-[#2B1B24] bg-[#FDF7F9] hover:bg-[#F9EBF0] border border-[#EACBD8] rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Välj nytt område
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
