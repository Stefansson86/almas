import { useCallback, useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Star, Volume2, VolumeX } from 'lucide-react';
import { CurriculumView } from './components/CurriculumView';
import { GameView } from './components/GameView';
import { HomeView } from './components/HomeView';
import { StableView } from './components/StableView';
import { SummaryView } from './components/SummaryView';
import { getUnicornById } from './data/unicorns';
import { generateRound, QUESTIONS_PER_ROUND } from './lib/mathEngine';
import { playSoftTapSound } from './lib/sound';
import {
  DEFAULT_PROGRESS,
  findNewlyUnlockedUnicorn,
  loadProgress,
  saveProgress,
} from './lib/storage';
import type {
  DifficultyLevel,
  GameViewMode,
  MathQuestion,
  ProgressData,
  RoundResult,
  TopicId,
} from './types/game';

export default function App() {
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());
  const [view, setView] = useState<GameViewMode>('HOME');
  const [activeTopic, setActiveTopic] = useState<TopicId>('blandat');
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [roundKey, setRoundKey] = useState(0);
  const [lastResult, setLastResult] = useState<RoundResult | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeUnicorn = getUnicornById(progress.activeUnicornId);

  const navigateTo = useCallback(
    (nextView: GameViewMode) => {
      playSoftTapSound(progress.soundEnabled);
      setView(nextView);
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [progress.soundEnabled],
  );

  const startRound = useCallback(
    (topic: TopicId, difficultyOverride?: DifficultyLevel) => {
      const level = difficultyOverride ?? progress.difficulty;
      playSoftTapSound(progress.soundEnabled);
      setActiveTopic(topic);
      setQuestions(generateRound(topic, level));
      setRoundKey((prev) => prev + 1);
      setLastResult(null);
      setView('PLAYING');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [progress.difficulty, progress.soundEnabled],
  );

  const handleToggleSound = useCallback(() => {
    setProgress((prev) => {
      const nextEnabled = !prev.soundEnabled;
      if (nextEnabled) {
        playSoftTapSound(true);
      }
      return { ...prev, soundEnabled: nextEnabled };
    });
  }, []);

  const handleChangeDifficulty = useCallback(
    (difficulty: DifficultyLevel) => {
      playSoftTapSound(progress.soundEnabled);
      setProgress((prev) => ({ ...prev, difficulty }));
    },
    [progress.soundEnabled],
  );

  const handleSelectUnicorn = useCallback(
    (unicornId: string) => {
      playSoftTapSound(progress.soundEnabled);
      setProgress((prev) => ({ ...prev, activeUnicornId: unicornId }));
    },
    [progress.soundEnabled],
  );

  const handleCompleteRound = useCallback(
    (firstTryCorrect: number) => {
      const starsEarned = QUESTIONS_PER_ROUND;
      const previousStars = progress.totalStars;
      const nextTotalStars = previousStars + starsEarned;
      const newlyUnlockedUnicornId = findNewlyUnlockedUnicorn(previousStars, nextTotalStars);

      setProgress((prev) => ({
        ...prev,
        totalStars: prev.totalStars + starsEarned,
        roundsCompleted: prev.roundsCompleted + 1,
        totalCorrect: prev.totalCorrect + QUESTIONS_PER_ROUND,
        topicStars: {
          ...prev.topicStars,
          [activeTopic]: (prev.topicStars[activeTopic] ?? 0) + starsEarned,
        },
        activeUnicornId: newlyUnlockedUnicornId ?? prev.activeUnicornId,
      }));

      setLastResult({
        topic: activeTopic,
        difficulty: progress.difficulty,
        totalQuestions: QUESTIONS_PER_ROUND,
        firstTryCorrect,
        starsEarned,
        newlyUnlockedUnicornId,
      });
      setView('SUMMARY');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [activeTopic, progress.difficulty, progress.totalStars],
  );

  const handleResetProgress = useCallback(() => {
    setProgress({ ...DEFAULT_PROGRESS });
  }, []);

  if (view === 'PLAYING') {
    return (
      <GameView
        key={roundKey}
        topic={activeTopic}
        difficulty={progress.difficulty}
        questions={questions}
        unicorn={activeUnicorn}
        soundEnabled={progress.soundEnabled}
        onToggleSound={handleToggleSound}
        onExit={() => navigateTo('HOME')}
        onComplete={handleCompleteRound}
      />
    );
  }

  const isHomeTab = view === 'HOME' || view === 'SUMMARY';

  return (
    <div className="min-h-[100dvh] bg-[#FDF7F9] text-[#2B1B24] flex flex-col pb-20 md:pb-0">
      {/* Mobil toppfält (ej sticky för att hålla totala låsta ytor under 15 %) */}
      <header className="md:hidden w-full bg-white border-b border-[#F2DCE4]">
        <div className="px-4 h-13 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo('HOME')}
            className="font-display text-lg font-semibold tracking-tight text-[#2B1B24] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Almas Matte
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={progress.soundEnabled ? 'Stäng av ljud' : 'Slå på ljud'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#6F4E5F] active:bg-[#FDF2F6] transition-colors cursor-pointer"
          >
            {progress.soundEnabled ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Desktop toppfält (3-zonskontrakt) */}
      <header className="hidden md:block w-full bg-white/90 border-b border-[#F2DCE4] sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateTo('HOME')}
            className="font-display text-lg font-semibold tracking-tight text-[#2B1B24] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Almas Matte
          </button>

          <nav aria-label="Huvudmeny" className="flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigateTo('HOME')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isHomeTab
                  ? 'text-[#C23B6B] underline underline-offset-8 decoration-2'
                  : 'text-[#6F4E5F] hover:text-[#2B1B24]'
              }`}
            >
              Övningar
            </button>
            <button
              type="button"
              onClick={() => navigateTo('STABLE')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'STABLE'
                  ? 'text-[#C23B6B] underline underline-offset-8 decoration-2'
                  : 'text-[#6F4E5F] hover:text-[#2B1B24]'
              }`}
            >
              Enhörningar
            </button>
            <button
              type="button"
              onClick={() => navigateTo('CURRICULUM')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'CURRICULUM'
                  ? 'text-[#C23B6B] underline underline-offset-8 decoration-2'
                  : 'text-[#6F4E5F] hover:text-[#2B1B24]'
              }`}
            >
              Läroplan
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => startRound('blandat')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#C23B6B] hover:bg-[#A9315C] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Spela
            </button>
          </div>
        </div>
      </header>

      {view === 'HOME' && (
        <HomeView
          progress={progress}
          activeUnicorn={activeUnicorn}
          onStartTopic={(topic) => startRound(topic)}
          onChangeDifficulty={handleChangeDifficulty}
          onToggleSound={handleToggleSound}
          onOpenStable={() => navigateTo('STABLE')}
        />
      )}

      {view === 'STABLE' && (
        <StableView
          totalStars={progress.totalStars}
          activeUnicornId={progress.activeUnicornId}
          onSelectUnicorn={handleSelectUnicorn}
          onStartQuickRound={() => startRound('blandat')}
        />
      )}

      {view === 'CURRICULUM' && (
        <CurriculumView
          roundsCompleted={progress.roundsCompleted}
          totalCorrect={progress.totalCorrect}
          totalStars={progress.totalStars}
          onResetProgress={handleResetProgress}
          onBackHome={() => navigateTo('HOME')}
        />
      )}

      {view === 'SUMMARY' && lastResult && (
        <SummaryView
          result={lastResult}
          totalStars={progress.totalStars}
          onPlayAgain={() => startRound(lastResult.topic, lastResult.difficulty)}
          onBackHome={() => navigateTo('HOME')}
          onOpenStable={() => navigateTo('STABLE')}
        />
      )}

      <footer className="hidden md:block w-full border-t border-[#F2DCE4] mt-auto">
        <div className="max-w-5xl mx-auto px-8 py-6 flex items-center justify-between gap-2 text-xs text-[#8C6476]">
          <span>Almas Matte · Matematik för årskurs 1 enligt Lgr22</span>
          <span>Framsteg sparas lokalt på din enhet</span>
        </div>
      </footer>

      {/* Fast mobil-navigering i tumzonen längst ner */}
      <nav
        aria-label="Mobilmeny"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#F2DCE4] pb-safe"
      >
        <div className="grid grid-cols-3 items-center h-15">
          <button
            type="button"
            onClick={() => navigateTo('HOME')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
              isHomeTab ? 'text-[#C23B6B]' : 'text-[#7A5B6B]'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[11px] font-medium tracking-tight">Övningar</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('STABLE')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
              view === 'STABLE' ? 'text-[#C23B6B]' : 'text-[#7A5B6B]'
            }`}
          >
            <Star
              className={`w-5 h-5 ${view === 'STABLE' ? 'fill-[#FCE4EE]' : ''}`}
            />
            <span className="text-[11px] font-medium tracking-tight">Enhörningar</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('CURRICULUM')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
              view === 'CURRICULUM' ? 'text-[#C23B6B]' : 'text-[#7A5B6B]'
            }`}
          >
            <GraduationCap className="w-5 h-5" />
            <span className="text-[11px] font-medium tracking-tight">Läroplan</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
