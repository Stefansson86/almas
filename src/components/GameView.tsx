import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Lightbulb,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getTopicMeta } from '../data/unicorns';
import {
  playCelebrationSound,
  playCorrectSound,
  playSoftTapSound,
  playTryAgainSound,
} from '../lib/sound';
import type {
  DifficultyLevel,
  MathQuestion,
  TopicId,
  UnicornCompanion,
} from '../types/game';
import { VisualScaffold } from './VisualScaffold';

interface GameViewProps {
  topic: TopicId;
  difficulty: DifficultyLevel;
  questions: MathQuestion[];
  unicorn: UnicornCompanion;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onExit: () => void;
  onComplete: (firstTryCorrect: number) => void;
}

const PRAISE_MESSAGES = [
  'Rätt svar, Alma!',
  'Strålande räknat!',
  'Vilken stjärna du är!',
  'Helt rätt, fortsätt så!',
  'Snyggt jobbat, Alma!',
];

export function GameView({
  topic,
  difficulty,
  questions,
  unicorn,
  soundEnabled,
  onToggleSound,
  onExit,
  onComplete,
}: GameViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wrongChoices, setWrongChoices] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [showVisualAid, setShowVisualAid] = useState(difficulty === 'niva1');
  const [showHintText, setShowHintText] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const advanceTimerRef = useRef<number | null>(null);
  const topicMeta = getTopicMeta(topic);
  const question = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const goToNext = useCallback(
    (updatedFirstTry: number) => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
      if (isLastQuestion) {
        playCelebrationSound(soundEnabled);
        onComplete(updatedFirstTry);
        return;
      }
      setCurrentIndex((prev) => prev + 1);
      setWrongChoices([]);
      setSolved(false);
      setShowHintText(false);
      setFeedback(null);
      setShowVisualAid(difficulty === 'niva1');
    },
    [difficulty, isLastQuestion, onComplete, soundEnabled],
  );

  const handleChoice = useCallback(
    (choice: number) => {
      if (solved || !question) return;

      if (choice === question.answer) {
        const wasFirstTry = wrongChoices.length === 0;
        const updatedFirstTry = wasFirstTry ? firstTryCount + 1 : firstTryCount;
        setFirstTryCount(updatedFirstTry);
        setSolved(true);
        setFeedback(PRAISE_MESSAGES[currentIndex % PRAISE_MESSAGES.length]);
        playCorrectSound(soundEnabled);

        advanceTimerRef.current = window.setTimeout(() => {
          goToNext(updatedFirstTry);
        }, 900);
      } else {
        if (!wrongChoices.includes(choice)) {
          setWrongChoices((prev) => [...prev, choice]);
        }
        setShowVisualAid(true);
        setFeedback('Nästan! Kika på bildstödet och försök igen.');
        playTryAgainSound(soundEnabled);
      }
    },
    [currentIndex, firstTryCount, goToNext, question, solved, soundEnabled, wrongChoices],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (solved || !question) return;
      const keyIndex = Number(event.key) - 1;
      if (keyIndex >= 0 && keyIndex < question.choices.length) {
        handleChoice(question.choices[keyIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleChoice, question, solved]);

  if (!question) return null;

  return (
    <div className="min-h-[100dvh] bg-[#FDF7F9] text-[#2B1B24] flex flex-col">
      {/* Kompakt topp-HUD (52px på mobil, >= 44px touch-ytor) */}
      <header className="w-full bg-white/90 border-b border-[#F2DCE4] shrink-0">
        <div className="max-w-3xl mx-auto px-2 sm:px-6 h-13 sm:h-15 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              playSoftTapSound(soundEnabled);
              onExit();
            }}
            aria-label="Tillbaka till övningar"
            className="min-h-[44px] min-w-[44px] px-2.5 sm:px-3 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#5E4150] hover:text-[#2B1B24] rounded-xl active:bg-[#FDF2F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Tillbaka</span>
          </button>

          <div className="flex flex-col items-center min-w-0">
            <span className="font-display text-sm sm:text-base font-semibold text-[#2B1B24] truncate">
              {topicMeta.title}
            </span>
            <span className="text-[11px] sm:text-xs text-[#7A5B6B] tabular-nums">
              Fråga {currentIndex + 1} av {questions.length} ·{' '}
              {difficulty === 'niva1' ? '0–10' : '0–20'}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Stäng av ljud' : 'Slå på ljud'}
            className="min-h-[44px] min-w-[44px] px-2.5 sm:px-3 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#5E4150] hover:text-[#2B1B24] rounded-xl active:bg-[#FDF2F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 sm:w-4 sm:h-4" />
            ) : (
              <VolumeX className="w-5 h-5 sm:w-4 sm:h-4" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Ljud på' : 'Ljud av'}</span>
          </button>
        </div>

        {/* Tunn stjärnrad direkt under toppfältet */}
        <div
          className="max-w-3xl mx-auto px-4 pb-2.5 flex items-center justify-center gap-2 sm:gap-3"
          aria-label={`Framsteg: ${currentIndex} av ${questions.length} klara`}
        >
          {questions.map((q, idx) => {
            const isCompleted = idx < currentIndex || (idx === currentIndex && solved);
            const isCurrent = idx === currentIndex && !solved;
            return (
              <Star
                key={q.id}
                className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-150 ${
                  isCompleted
                    ? 'text-[#D4A13B] fill-[#E8BE63]'
                    : isCurrent
                      ? 'text-[#C23B6B] fill-[#FCE4EE] scale-115'
                      : 'text-[#E8CDD8] fill-transparent'
                }`}
              />
            );
          })}
        </div>
      </header>

      {/* Mellanzon: Enhörning, matteuttryck & bildstöd */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 pt-4 pb-2 sm:py-6 flex flex-col justify-between sm:justify-center gap-4">
        <section className="flex-1 sm:flex-none bg-white rounded-3xl border border-[#F2DCE4] px-4 py-5 sm:p-9 flex flex-col items-center justify-center gap-4 sm:gap-6">
          {/* Enhörningskompis + kort uppmaning */}
          <div className="flex items-center gap-3 w-full justify-center">
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl overflow-hidden bg-[#FDF7F9] border border-[#F2DCE4] shrink-0 flex items-center justify-center">
              {!imageError ? (
                <img
                  src={unicorn.image}
                  alt={unicorn.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Star className="w-5 h-5 text-[#D95B87]" />
              )}
            </div>
            <div className="text-left min-w-0">
              <p className="text-[11px] sm:text-xs font-medium text-[#8C6476]">
                {unicorn.name} frågar
              </p>
              <p className="font-display text-sm sm:text-lg font-medium text-[#2B1B24] leading-snug">
                {question.promptLabel}
              </p>
            </div>
          </div>

          {/* Tydligt matteuttryck */}
          <div className="w-full py-1 sm:py-3 text-center">
            <h1 className="font-display text-[2.5rem] sm:text-6xl font-semibold tracking-tight text-[#2B1B24] tabular-nums leading-none">
              {solved
                ? question.expression.replace('?', String(question.answer))
                : question.expression}
            </h1>
          </div>

          {/* Bildstöd & tips */}
          <div className="flex flex-col items-center gap-3 w-full">
            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playSoftTapSound(soundEnabled);
                  setShowVisualAid((prev) => !prev);
                }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#6F4E5F] bg-[#FDF7F9] hover:bg-[#F9EBF0] border border-[#F0D6E0] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showVisualAid ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{showVisualAid ? 'Göm bildstöd' : 'Bildstöd'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSoftTapSound(soundEnabled);
                  setShowHintText((prev) => !prev);
                  setShowVisualAid(true);
                }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#6F4E5F] bg-[#FDF7F9] hover:bg-[#F9EBF0] border border-[#F0D6E0] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" />
                <span>{showHintText ? 'Göm tips' : 'Tips'}</span>
              </button>
            </div>

            {showHintText && (
              <p className="text-xs sm:text-sm text-[#5E4150] bg-[#FDF7F9] border border-[#F2DCE4] rounded-2xl px-3.5 py-2.5 text-center max-w-md leading-relaxed">
                {question.hintText}
              </p>
            )}

            {showVisualAid && (
              <div className="flex justify-center w-full">
                <VisualScaffold aid={question.visualAid} />
              </div>
            )}
          </div>

          {/* Feedbackrad */}
          <div className="min-h-6 flex items-center justify-center" aria-live="polite">
            {feedback && (
              <p
                className={`inline-flex items-center gap-1.5 text-sm font-medium text-center ${
                  solved ? 'text-[#256C52]' : 'text-[#9E3B61]'
                }`}
              >
                {solved && <Check className="w-4 h-4 shrink-0" />}
                <span>{feedback}</span>
              </p>
            )}
          </div>
        </section>

        {/* Tumzon längst ner: 4 stora svarsknappar som alltid nås utan scroll */}
        <section
          aria-label="Svarsalternativ"
          className="w-full max-w-2xl mx-auto pb-safe pt-1 sm:pt-2"
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {question.choices.map((choice) => {
              const isCorrectChoice = solved && choice === question.answer;
              const isWrongChoice = wrongChoices.includes(choice);

              return (
                <button
                  key={choice}
                  type="button"
                  disabled={solved || isWrongChoice}
                  onClick={() => handleChoice(choice)}
                  className={`min-h-[68px] sm:min-h-[82px] rounded-2xl font-display text-2xl sm:text-3xl font-semibold tabular-nums select-none transition-all duration-150 flex flex-col items-center justify-center gap-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B6B] ${
                    isCorrectChoice
                      ? 'bg-[#E9F6F0] border-2 border-[#2D7D5F] text-[#1F5C45] scale-[1.01]'
                      : isWrongChoice
                        ? 'bg-[#FAF3F6] border border-[#EFDCE4] text-[#B59AA7] cursor-default'
                        : 'bg-white border border-[#EACBD8] text-[#2B1B24] hover:bg-[#FCEBF2] hover:border-[#D97EA0] active:scale-[0.97]'
                  }`}
                >
                  <span>{choice}</span>
                  {isCorrectChoice && (
                    <span className="text-xs font-sans font-medium text-[#256C52] inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      Rätt
                    </span>
                  )}
                  {isWrongChoice && (
                    <span className="text-[11px] font-sans font-normal text-[#9F7E8E]">
                      Inte riktigt
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
