import { useState } from 'react';
import { TOPICS } from '../data/unicorns';

interface CurriculumViewProps {
  roundsCompleted: number;
  totalCorrect: number;
  totalStars: number;
  onResetProgress: () => void;
  onBackHome: () => void;
}

export function CurriculumView({
  roundsCompleted,
  totalCorrect,
  totalStars,
  onResetProgress,
  onBackHome,
}: CurriculumViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const lgrTopics = TOPICS.filter((t) => t.id !== 'blandat');

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-12 space-y-8 sm:space-y-12">
      <section className="space-y-2.5 border-b border-[#F2DCE4] pb-6 sm:pb-8">
        <p className="text-xs sm:text-sm text-[#7A5B6B]">
          Svenska läroplanen · Lgr22 Matematik årskurs 1
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#2B1B24] text-balance">
          Pedagogiskt upplägg för årskurs 1
        </h1>
        <p className="text-sm sm:text-base text-[#5E4150] leading-relaxed max-w-2xl">
          Övningarna i Almas Matte är byggda utifrån det centrala innehållet i Lgr22 för årskurs
          1–3, med fokus på sjuåringens första skolår: taluppfattning 0–20, tiokompisar, dubbelt
          och hälften, samt enkla mönster och likhetstecknets betydelse.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg sm:text-xl font-semibold text-[#2B1B24]">
          Övningar och koppling till Lgr22
        </h2>
        <div className="divide-y divide-[#F2DCE4] bg-white rounded-3xl border border-[#F2DCE4]">
          {lgrTopics.map((topic, index) => (
            <div
              key={topic.id}
              className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-8"
            >
              <div className="space-y-1 max-w-xl">
                <h3 className="font-display text-base font-semibold text-[#2B1B24]">
                  0{index + 1}. {topic.title}
                </h3>
                <p className="text-sm text-[#5E4150] leading-relaxed">{topic.description}</p>
              </div>
              <p className="text-xs text-[#7A5B6B] shrink-0">{topic.lgr22Area}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="bg-white rounded-3xl border border-[#F2DCE4] p-5 sm:p-6 space-y-2">
          <h2 className="font-display text-base sm:text-lg font-semibold text-[#2B1B24]">
            Tioram som bildstöd
          </h2>
          <p className="text-sm text-[#5E4150] leading-relaxed">
            På Nivå 1 (0–10) visas tioramen direkt som konkret stöd så att Alma ser talens struktur
            utan att behöva fingerräkna ett steg i taget. På Nivå 2 (0–20) tränas även
            tiotalsövergångar och bildstödet finns alltid ett klick bort.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#F2DCE4] p-5 sm:p-6 space-y-2">
          <h2 className="font-display text-base sm:text-lg font-semibold text-[#2B1B24]">
            Lugnt tempo utan tidspress
          </h2>
          <p className="text-sm text-[#5E4150] leading-relaxed">
            Spelet saknar nedräkning och straffpoäng. Om ett svar blir fel visas bildstödet direkt
            och Alma får lugnt pröva igen tills hon hittar rätt.
          </p>
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-[#F2DCE4] p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1">
          <h2 className="font-display text-base font-semibold text-[#2B1B24]">
            Almas sparade framsteg på denna enhet
          </h2>
          <p className="text-sm text-[#7A5B6B] tabular-nums">
            {roundsCompleted} spelade rundor · {totalCorrect} rätta svar · {totalStars} stjärnor
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#7A5B6B] hover:text-[#2B1B24] border border-[#EACBD8] rounded-xl hover:bg-[#FDF7F9] transition-colors whitespace-nowrap cursor-pointer"
            >
              Nollställ framsteg
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[44px] px-4 py-2 text-sm font-medium text-white bg-[#C23B6B] hover:bg-[#A9315C] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Ja, börja om
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#5E4150] hover:text-[#2B1B24] rounded-xl hover:bg-[#FDF7F9] transition-colors whitespace-nowrap cursor-pointer"
              >
                Avbryt
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#2B1B24] bg-[#FDF7F9] border border-[#EACBD8] hover:bg-[#F9EBF0] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            Till övningarna
          </button>
        </div>
      </section>
    </main>
  );
}
