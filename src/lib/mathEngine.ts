import type { DifficultyLevel, MathQuestion, TopicId } from '../types/game';

export const QUESTIONS_PER_ROUND = 8;

type ConcreteTopic = Exclude<TopicId, 'blandat'>;

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChoices(answer: number, minVal: number, maxVal: number): number[] {
  const set = new Set<number>([answer]);
  const offsets = shuffle([-3, -2, -1, 1, 2, 3, -4, 4, 5, -5]);

  for (const offset of offsets) {
    if (set.size >= 4) break;
    const candidate = answer + offset;
    if (candidate >= minVal && candidate <= maxVal) {
      set.add(candidate);
    }
  }

  let fallback = minVal;
  while (set.size < 4) {
    if (!set.has(fallback)) {
      set.add(fallback);
    }
    fallback += 1;
  }

  return shuffle(Array.from(set));
}

function createTiokompisQuestion(index: number, difficulty: DifficultyLevel): MathQuestion {
  const a = randInt(1, 9);
  const answer = 10 - a;
  const reverseOrder = difficulty === 'niva2' && Math.random() < 0.4;

  return {
    id: `tio-${index}-${a}-${reverseOrder ? 'r' : 'f'}`,
    topic: 'tiokompisar',
    promptLabel: 'Hitta tiokompisen',
    expression: reverseOrder ? `? + ${a} = 10` : `${a} + ? = 10`,
    answer,
    choices: buildChoices(answer, 0, 10),
    hintText: `Räkna de tomma rutorna i tioramen. ${a} plus ${answer} blir 10.`,
    visualAid: {
      kind: 'ten-frame',
      filled: a,
      missing: answer,
      showMissingOutline: true,
    },
  };
}

function createAdditionQuestion(index: number, difficulty: DifficultyLevel): MathQuestion {
  let a: number;
  let b: number;

  if (difficulty === 'niva1') {
    const sum = randInt(3, 10);
    a = randInt(1, sum - 1);
    b = sum - a;
  } else {
    // Åk 1 Nivå 2: Fokus på 0-20 inklusive tiotalsövergång (t.ex. 7 + 5, 8 + 6)
    const crossTen = Math.random() < 0.7;
    if (crossTen) {
      a = randInt(5, 9);
      const minB = 11 - a;
      b = randInt(minB, Math.min(9, 20 - a));
    } else {
      a = randInt(10, 15);
      b = randInt(1, 20 - a);
    }
  }

  const answer = a + b;
  const maxChoice = difficulty === 'niva1' ? 12 : 20;

  return {
    id: `add-${index}-${a}-${b}`,
    topic: 'addition',
    promptLabel: 'Räkna ihop talen',
    expression: `${a} + ${b} = ?`,
    answer,
    choices: buildChoices(answer, 1, maxChoice),
    hintText:
      answer > 10 && a < 10
        ? `Fyll först upp till 10 (${a} + ${10 - a} = 10) och lägg till ${b - (10 - a)} till.`
        : `Börja på ${Math.max(a, b)} och räkna ${Math.min(a, b)} steg uppåt.`,
    visualAid: {
      kind: 'addition-frames',
      a,
      b,
    },
  };
}

function createSubtractionQuestion(index: number, difficulty: DifficultyLevel): MathQuestion {
  let total: number;
  let subtract: number;

  if (difficulty === 'niva1') {
    total = randInt(3, 10);
    subtract = randInt(1, total - 1);
  } else {
    const crossTen = Math.random() < 0.65;
    if (crossTen) {
      total = randInt(11, 18);
      const minSub = total - 9;
      subtract = randInt(minSub, Math.min(9, total - 2));
    } else {
      total = randInt(10, 20);
      subtract = randInt(2, Math.min(8, total - 1));
    }
  }

  const answer = total - subtract;
  const maxChoice = difficulty === 'niva1' ? 10 : 18;

  return {
    id: `sub-${index}-${total}-${subtract}`,
    topic: 'subtraktion',
    promptLabel: 'Hur många blir kvar?',
    expression: `${total} − ${subtract} = ?`,
    answer,
    choices: buildChoices(answer, 0, maxChoice),
    hintText: `Räkna prickarna som inte är överkryssade i tioramen.`,
    visualAid: {
      kind: 'subtraction-frames',
      total,
      subtract,
    },
  };
}

function createDoubleHalfQuestion(index: number, difficulty: DifficultyLevel): MathQuestion {
  const mode: 'dubbelt' | 'halften' = Math.random() < 0.5 ? 'dubbelt' : 'halften';
  const maxBase = difficulty === 'niva1' ? 5 : 10;
  const base = randInt(1, maxBase);
  const total = base * 2;

  if (mode === 'dubbelt') {
    return {
      id: `dh-d-${index}-${base}`,
      topic: 'dubbelt_halften',
      promptLabel: 'Dubbelt så mycket',
      expression: `Dubbelt av ${base}`,
      answer: total,
      choices: buildChoices(total, 2, difficulty === 'niva1' ? 12 : 20),
      hintText: `Dubbelt av ${base} är samma sak som ${base} + ${base}.`,
      visualAid: {
        kind: 'double-half',
        mode: 'dubbelt',
        base,
        total,
      },
    };
  }

  return {
    id: `dh-h-${index}-${total}`,
    topic: 'dubbelt_halften',
    promptLabel: 'Dela lika i två delar',
    expression: `Hälften av ${total}`,
    answer: base,
    choices: buildChoices(base, 1, difficulty === 'niva1' ? 8 : 12),
    hintText: `Titta på en av de två lika raderna. Hur många prickar finns i varje rad?`,
    visualAid: {
      kind: 'double-half',
      mode: 'halften',
      base,
      total,
    },
  };
}

function createPatternOrEqualityQuestion(index: number, difficulty: DifficultyLevel): MathQuestion {
  const useEquality = Math.random() < 0.4;

  if (useEquality) {
    const total = difficulty === 'niva1' ? randInt(5, 10) : randInt(9, 16);
    const knownPart = randInt(2, total - 2);
    const missingPart = total - knownPart;
    const putLeftFirst = Math.random() < 0.5;

    return {
      id: `eq-${index}-${knownPart}-${total}`,
      topic: 'monster',
      promptLabel: 'Gör båda sidor lika',
      expression: putLeftFirst
        ? `${knownPart} + ? = ${total}`
        : `${total} = ${knownPart} + ?`,
      answer: missingPart,
      choices: buildChoices(missingPart, 1, difficulty === 'niva1' ? 10 : 14),
      hintText: `Likhetstecknet (=) betyder lika mycket på båda sidor. Hur många saknas för att nå ${total}?`,
      visualAid: {
        kind: 'equation-balance',
        knownPart,
        missingPart,
        total,
      },
    };
  }

  // Talföljder enligt Lgr22 Algebra åk 1 (hoppa med 1, 2 eller 5)
  const stepOptions = difficulty === 'niva1' ? [1, 2] : [1, 2, 5];
  const step = stepOptions[randInt(0, stepOptions.length - 1)];
  const maxStart = step === 5 ? 5 : difficulty === 'niva1' ? 10 - step * 3 : 20 - step * 3;
  const start =
    step === 5
      ? 5
      : step === 2
        ? randInt(1, Math.max(1, Math.floor(maxStart / 2))) * 2
        : randInt(1, Math.max(1, maxStart));

  const seq = [start, start + step, start + step * 2, start + step * 3];
  const missingIndex = randInt(1, 3);
  const answer = seq[missingIndex];
  const items: Array<number | null> = seq.map((val, idx) => (idx === missingIndex ? null : val));

  return {
    id: `seq-${index}-${start}-${step}-${missingIndex}`,
    topic: 'monster',
    promptLabel: 'Vilket tal saknas i mönstret?',
    expression: items.map((item) => (item === null ? '?' : String(item))).join(' , '),
    answer,
    choices: buildChoices(answer, 1, 24),
    hintText: `Talen ökar med ${step} för varje steg.`,
    visualAid: {
      kind: 'sequence',
      items,
      stepLabel: `+${step} i varje steg`,
    },
  };
}

function generateSingleQuestion(
  topic: ConcreteTopic,
  index: number,
  difficulty: DifficultyLevel,
): MathQuestion {
  switch (topic) {
    case 'tiokompisar':
      return createTiokompisQuestion(index, difficulty);
    case 'addition':
      return createAdditionQuestion(index, difficulty);
    case 'subtraktion':
      return createSubtractionQuestion(index, difficulty);
    case 'dubbelt_halften':
      return createDoubleHalfQuestion(index, difficulty);
    case 'monster':
      return createPatternOrEqualityQuestion(index, difficulty);
  }
}

export function generateRound(topic: TopicId, difficulty: DifficultyLevel): MathQuestion[] {
  const concreteTopics: ConcreteTopic[] = [
    'tiokompisar',
    'addition',
    'subtraktion',
    'dubbelt_halften',
    'monster',
  ];

  const questions: MathQuestion[] = [];
  const seenExpressions = new Set<string>();

  for (let i = 0; i < QUESTIONS_PER_ROUND; i += 1) {
    const chosenTopic: ConcreteTopic =
      topic === 'blandat'
        ? concreteTopics[i % concreteTopics.length]
        : topic;

    let candidate = generateSingleQuestion(chosenTopic, i, difficulty);
    let attempts = 0;
    while (seenExpressions.has(candidate.expression) && attempts < 18) {
      candidate = generateSingleQuestion(chosenTopic, i, difficulty);
      attempts += 1;
    }

    seenExpressions.add(candidate.expression);
    questions.push(candidate);
  }

  return topic === 'blandat' ? shuffle(questions) : questions;
}
