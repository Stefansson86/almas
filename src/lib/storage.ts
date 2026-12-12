import { UNICORNS } from '../data/unicorns';
import type { ProgressData, TopicId } from '../types/game';

const STORAGE_KEY = 'almas-matte-v1';

const DEFAULT_TOPIC_STARS: Record<TopicId, number> = {
  tiokompisar: 0,
  addition: 0,
  subtraktion: 0,
  dubbelt_halften: 0,
  monster: 0,
  blandat: 0,
};

export const DEFAULT_PROGRESS: ProgressData = {
  totalStars: 0,
  roundsCompleted: 0,
  totalCorrect: 0,
  topicStars: { ...DEFAULT_TOPIC_STARS },
  activeUnicornId: UNICORNS[0].id,
  soundEnabled: true,
  difficulty: 'niva1',
};

export function loadProgress(): ProgressData {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    return {
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      roundsCompleted: typeof parsed.roundsCompleted === 'number' ? parsed.roundsCompleted : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      topicStars: {
        ...DEFAULT_TOPIC_STARS,
        ...(parsed.topicStars ?? {}),
      },
      activeUnicornId:
        typeof parsed.activeUnicornId === 'string' &&
        UNICORNS.some((u) => u.id === parsed.activeUnicornId)
          ? parsed.activeUnicornId
          : UNICORNS[0].id,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      difficulty: parsed.difficulty === 'niva2' ? 'niva2' : 'niva1',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: ProgressData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function getUnlockedUnicornIds(totalStars: number): string[] {
  return UNICORNS.filter((u) => totalStars >= u.starsRequired).map((u) => u.id);
}

export function findNewlyUnlockedUnicorn(
  previousStars: number,
  newStars: number,
): string | null {
  const unlocked = UNICORNS.find(
    (u) => u.starsRequired > previousStars && u.starsRequired <= newStars,
  );
  return unlocked ? unlocked.id : null;
}
