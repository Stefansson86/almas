import { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { UNICORNS } from '../data/unicorns';

interface StableViewProps {
  totalStars: number;
  activeUnicornId: string;
  onSelectUnicorn: (unicornId: string) => void;
  onStartQuickRound: () => void;
}

export function StableView({
  totalStars,
  activeUnicornId,
  onSelectUnicorn,
  onStartQuickRound,
}: StableViewProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const unlockedCount = UNICORNS.filter((u) => totalStars >= u.starsRequired).length;

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-12 space-y-6 sm:space-y-10">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 border-b border-[#F2DCE4] pb-6 sm:pb-8">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs sm:text-sm text-[#7A5B6B] tabular-nums">
            {unlockedCount} av {UNICORNS.length} enhörningar upplåsta · {totalStars} stjärnor
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#2B1B24] text-balance">
            Almas enhörningar
          </h1>
          <p className="text-sm sm:text-base text-[#5E4150] leading-relaxed">
            Samla stjärnor i mattespelet för att bjuda in fler enhörningar och välj vem som följer
            med dig.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartQuickRound}
          className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 text-sm font-medium text-white bg-[#C23B6B] hover:bg-[#A9315C] active:scale-[0.98] rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          Samla fler stjärnor
        </button>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {UNICORNS.map((unicorn) => {
          const isUnlocked = totalStars >= unicorn.starsRequired;
          const isActive = unicorn.id === activeUnicornId;
          const remainingStars = Math.max(0, unicorn.starsRequired - totalStars);

          return (
            <article
              key={unicorn.id}
              className={`bg-white rounded-3xl border p-4 sm:p-6 flex flex-col gap-4 sm:gap-5 transition-colors ${
                isActive ? 'border-[#C23B6B]' : 'border-[#F2DCE4]'
              }`}
            >
              <div className="aspect-[4/3] sm:aspect-square w-full rounded-2xl overflow-hidden bg-[#FDF7F9] border border-[#F5E4EC] relative flex items-center justify-center">
                {!failedImages[unicorn.id] ? (
                  <img
                    src={unicorn.image}
                    alt={unicorn.name}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [unicorn.id]: true }))
                    }
                    className={`w-full h-full object-cover transition-all duration-300 ${
                      isUnlocked ? '' : 'opacity-25 grayscale blur-[2px]'
                    }`}
                  />
                ) : (
                  <Star className="w-12 h-12 text-[#DF9BB3]" />
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[#2B1B24]">
                      {unicorn.name}
                    </h2>
                    <span className="text-xs text-[#7A5B6B] tabular-nums whitespace-nowrap">
                      {unicorn.starsRequired === 0
                        ? 'Med från start'
                        : `${unicorn.starsRequired} stjärnor`}
                    </span>
                  </div>
                  <p className="text-sm text-[#5E4150] leading-relaxed">
                    {unicorn.description}
                  </p>
                </div>

                {isUnlocked ? (
                  <button
                    type="button"
                    onClick={() => onSelectUnicorn(unicorn.id)}
                    className={`w-full min-h-[48px] py-2.5 px-4 rounded-xl text-sm font-medium transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#FDF2F6] text-[#C23B6B] border border-[#EBCAD8]'
                        : 'bg-[#2B1B24] text-white hover:bg-[#3F2935]'
                    }`}
                  >
                    {isActive && <Check className="w-4 h-4" />}
                    <span>{isActive ? 'Vald mattekompis' : `Välj ${unicorn.name}`}</span>
                  </button>
                ) : (
                  <div className="w-full min-h-[44px] flex items-center justify-center py-2.5 px-4 rounded-xl text-sm text-[#7A5B6B] bg-[#FDF7F9] border border-[#F2DCE4] text-center tabular-nums">
                    {remainingStars} {remainingStars === 1 ? 'stjärna' : 'stjärnor'} kvar för att
                    låsa upp
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
