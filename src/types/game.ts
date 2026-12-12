export type TopicId =
  | 'tiokompisar'
  | 'addition'
  | 'subtraktion'
  | 'dubbelt_halften'
  | 'monster'
  | 'blandat';

export type DifficultyLevel = 'niva1' | 'niva2';

export type GameViewMode = 'HOME' | 'PLAYING' | 'SUMMARY' | 'STABLE' | 'CURRICULUM';

export interface TopicMeta {
  id: TopicId;
  title: string;
  shortTitle: string;
  description: string;
  lgr22Area: string;
  example: string;
}

export type VisualAid =
  | {
      kind: 'ten-frame';
      filled: number;
      missing: number;
      showMissingOutline: boolean;
    }
  | {
      kind: 'addition-frames';
      a: number;
      b: number;
    }
  | {
      kind: 'subtraction-frames';
      total: number;
      subtract: number;
    }
  | {
      kind: 'double-half';
      mode: 'dubbelt' | 'halften';
      base: number;
      total: number;
    }
  | {
      kind: 'sequence';
      items: Array<number | null>;
      stepLabel: string;
    }
  | {
      kind: 'equation-balance';
      knownPart: number;
      missingPart: number;
      total: number;
    };

export interface MathQuestion {
  id: string;
  topic: Exclude<TopicId, 'blandat'>;
  promptLabel: string;
  expression: string;
  answer: number;
  choices: number[];
  hintText: string;
  visualAid: VisualAid;
}

export interface RoundResult {
  topic: TopicId;
  difficulty: DifficultyLevel;
  totalQuestions: number;
  firstTryCorrect: number;
  starsEarned: number;
  newlyUnlockedUnicornId: string | null;
}

export interface ProgressData {
  totalStars: number;
  roundsCompleted: number;
  totalCorrect: number;
  topicStars: Record<TopicId, number>;
  activeUnicornId: string;
  soundEnabled: boolean;
  difficulty: DifficultyLevel;
}

export interface UnicornCompanion {
  id: string;
  name: string;
  title: string;
  description: string;
  starsRequired: number;
  image: string;
  cheerLine: string;
}
