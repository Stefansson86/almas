import { useState } from 'react';
import { ArrowRight, ChevronRight, Star, Volume2, VolumeX } from 'lucide-react';
import { TOPICS } from '../data/unicorns';
import type { DifficultyLevel, ProgressData, TopicId, UnicornCompanion } from '../types/game';

interface HomeViewProps {
  progress: ProgressData;
  activeUnicorn: UnicornCompanion;
  onStartTopic: (topic: TopicId) => void;
  onChangeDifficulty: (difficulty: DifficultyLevel) => void;
  onToggleSound: () => void;
  onOpenStable: () => void;
}

export function HomeView({
  progress,
  activeUnicorn,
  onStartTopic,
  onChangeDifficulty,
  onToggleSound,
  onOpenStable,
}: HomeViewProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-5 sm:py-12 space-y-8 sm:space-y-14">
      {/* Mobil-först hero som expanderar till 2-kolumns layout på desktop */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-5 sm:gap-8">
          {/* Kompakt enhörningskort i toppen på mobil */}
          <div className="flex items-center gap-4 lg:block">
            <button
              type="button"
              onClick={onOpenStable}
              aria-label={`Byt enhörning (${activeUnicorn.name})`}
              className="lg:hidden w-20 h-20 rounded-2xl overflow-hidden bg-white border border-[#F2DCE4] shrink-0 flex items-center justify-center active:scale-[0.97] transition-transform cursor-pointer"
            >
              {!imageError ? (
                <img
                  src={activeUnicorn.image}
                  alt={activeUnicorn.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Star className="w-8 h-8 text-[#DF9BB3]" />
              )}
            </button>

            <div className="space-y-1.5 sm:space-y-3 min-w-0">
              <p className="text-xs sm:text-sm text-[#7A5B6B] tabular-nums">
                Årskurs 1 · {progress.totalStars}{' '}
                {progress.totalStars === 1 ? 'stjärna' : 'stjärnor'} samlade
              </p>
              <h1 className="font-display font-semibold tracking-tight text-[#2B1B24] text-balance text-[1.65rem] sm:text-[clamp(2.25rem,4.2vw,3.35rem)] leading-[1.1]">
                Hej Alma! Redo att räkna?
              </h1>
              <p className="hidden sm:block text-base text-[#5E4150] leading-relaxed max-w-xl">
                Träna tiokompisar, plus, minus, dubbelt, hälften och mönster i lugn takt med
                hjälpsamma ledtrådar när det behövs.
              </p>
            </div>
          </div>

          <div className="space-y-3.5 sm:space-y-5">
            {/* Nivåväljare: full bredd på mobil med 44px touch-höjd */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div
                className="grid grid-cols-2 sm:inline-flex p-1 bg-[#F7E8EE] rounded-2xl w-full sm:w-auto"
                role="group"
                aria-label="Välj svårighetsnivå"
              >
                <button
                  type="button"
                  onClick={() => onChangeDifficulty('niva1')}
                  className={`min-h-[44px] px-3 sm:px-4 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    progress.difficulty === 'niva1'
                      ? 'bg-white text-[#2B1B24] shadow-xs'
                      : 'text-[#6F4E5F] hover:text-[#2B1B24]'
                  }`}
                >
                  Nivå 1 · 0–10
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDifficulty('niva2')}
                  className={`min-h-[44px] px-3 sm:px-4 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    progress.difficulty === 'niva2'
                      ? 'bg-white text-[#2B1B24] shadow-xs'
                      : 'text-[#6F4E5F] hover:text-[#2B1B24]'
                  }`}
                >
                  Nivå 2 · 0–20
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleSound}
                className="hidden md:inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#6F4E5F] hover:text-[#2B1B24] bg-white border border-[#F0D6E0] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {progress.soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span>{progress.soundEnabled ? 'Ljud på' : 'Ljud av'}</span>
              </button>
            </div>

            {/* Primär CTA: full bredd och lätt att nå med tummen på mobil */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onStartTopic('blandat')}
                className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-medium text-white bg-[#C23B6B] hover:bg-[#A9315C] active:scale-[0.98] rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B6B]"
              >
                <span>Starta blandad runda</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenStable}
                className="hidden lg:inline-block text-sm font-medium text-[#6F4E5F] hover:text-[#2B1B24] underline underline-offset-4 decoration-[#DFB4C6] hover:decoration-[#C23B6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Byt enhörning ({activeUnicorn.name})
              </button>
            </div>
          </div>
        </div>

        {/* Stor enhörningsbild på desktop */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="h-full min-h-[290px] rounded-3xl overflow-hidden bg-white border border-[#F2DCE4] flex flex-col">
            <div className="flex-1 bg-[#FDF7F9] flex items-center justify-center overflow-hidden">
              {!imageError ? (
                <img
                  src={activeUnicorn.image}
                  alt={activeUnicorn.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Star className="w-12 h-12 text-[#DF9BB3]" />
              )}
            </div>
            <div className="px-6 py-4 bg-white border-t border-[#F4E3EA] flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold text-[#2B1B24]">
                  {activeUnicorn.name}
                </p>
                <p className="text-xs text-[#7A5B6B]">{activeUnicorn.cheerLine}</p>
              </div>
              <button
                type="button"
                onClick={onOpenStable}
                className="text-xs font-medium text-[#C23B6B] hover:text-[#9E2E56] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Stallet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Övningsområden: snabba tryckrader på mobil, luftigt rutnät på surfplatta/desktop */}
      <section className="space-y-4 sm:space-y-6 pt-2 sm:pt-4 border-t border-[#F2DCE4]">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#2B1B24]">
            Välj övning
          </h2>
          <p className="text-xs sm:text-sm text-[#7A5B6B]">8 frågor per runda</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {TOPICS.map((topic, index) => {
            const stars = progress.topicStars[topic.id] ?? 0;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onStartTopic(topic.id)}
                className="group text-left bg-white hover:bg-[#FFFBFD] active:scale-[0.99] rounded-2xl sm:rounded-3xl border border-[#F2DCE4] hover:border-[#DE9BB5] p-4 sm:p-6 flex sm:flex-col items-center sm:items-stretch justify-between gap-4 sm:gap-6 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B6B]"
              >
                <div className="space-y-1 sm:space-y-2.5 min-w-0">
                  <p className="text-xs text-[#8C6476] tabular-nums">
                    0{index + 1} · {topic.example}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#2B1B24] group-hover:text-[#C23B6B] transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E4150] leading-relaxed line-clamp-2">
                    {topic.description}
                  </p>
                </div>

                {/* Mobil högersida: stjärnor + pil */}
                <div className="flex sm:hidden flex-col items-end justify-center gap-1 shrink-0">
                  <ChevronRight className="w-5 h-5 text-[#C23B6B]" />
                  <span className="inline-flex items-center gap-1 text-xs text-[#7A5B6B] tabular-nums">
                    <Star
                      className={`w-3.5 h-3.5 ${
                        stars > 0
                          ? 'text-[#D4A13B] fill-[#E8BE63]'
                          : 'text-[#DEC2CE]'
                      }`}
                    />
                    {stars}
                  </span>
                </div>

                {/* Desktop/tablet nederkant */}
                <div className="hidden sm:flex items-center justify-between pt-4 border-t border-[#F6E8EE] text-xs text-[#7A5B6B]">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Star
                      className={`w-3.5 h-3.5 ${
                        stars > 0
                          ? 'text-[#D4A13B] fill-[#E8BE63]'
                          : 'text-[#DEC2CE]'
                      }`}
                    />
                    {stars} {stars === 1 ? 'stjärna' : 'stjärnor'}
                  </span>
                  <span className="font-medium text-[#C23B6B] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Spela
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
