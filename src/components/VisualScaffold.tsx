import type { VisualAid } from '../types/game';

interface VisualScaffoldProps {
  aid: VisualAid;
}

function TenFrameGrid({
  cells,
  caption,
  compact = false,
}: {
  cells: Array<'rose' | 'gold' | 'crossed' | 'empty-outline' | 'empty'>;
  caption?: string;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`grid grid-cols-5 ${
          compact ? 'gap-1 p-1.5 sm:gap-2 sm:p-2.5' : 'gap-1.5 p-2 sm:gap-2 sm:p-2.5'
        } rounded-2xl bg-[#FDF7F9] border border-[#F0D6E0]`}
        role="img"
        aria-label={caption ?? 'Tioram'}
      >
        {cells.map((state, idx) => (
          <div
            key={idx}
            className={`${
              compact
                ? 'w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl'
                : 'w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl'
            } bg-white border border-[#F0D6E0] flex items-center justify-center relative`}
          >
            {state === 'rose' && (
              <span
                className={`${
                  compact ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-4.5 h-4.5 sm:w-6 sm:h-6'
                } rounded-full bg-[#D95B87] block`}
              />
            )}
            {state === 'gold' && (
              <span
                className={`${
                  compact ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-4.5 h-4.5 sm:w-6 sm:h-6'
                } rounded-full bg-[#E5B85C] block`}
              />
            )}
            {state === 'crossed' && (
              <span
                className={`${
                  compact ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-4.5 h-4.5 sm:w-6 sm:h-6'
                } rounded-full bg-[#F2D3DF] flex items-center justify-center relative`}
              >
                <span className="w-3 sm:w-4 h-0.5 bg-[#9E3B61] rotate-45 absolute rounded-full" />
                <span className="w-3 sm:w-4 h-0.5 bg-[#9E3B61] -rotate-45 absolute rounded-full" />
              </span>
            )}
            {state === 'empty-outline' && (
              <span
                className={`${
                  compact ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-4.5 h-4.5 sm:w-6 sm:h-6'
                } rounded-full border-2 border-dashed border-[#DF9BB3] block`}
              />
            )}
          </div>
        ))}
      </div>
      {caption && <span className="text-xs text-[#7A5B6B]">{caption}</span>}
    </div>
  );
}

export function VisualScaffold({ aid }: VisualScaffoldProps) {
  if (aid.kind === 'ten-frame') {
    const cells = Array.from({ length: 10 }, (_, idx) => {
      if (idx < aid.filled) return 'rose' as const;
      return aid.showMissingOutline ? ('empty-outline' as const) : ('empty' as const);
    });

    return (
      <div className="flex flex-col items-center gap-1.5">
        <TenFrameGrid cells={cells} caption="Tioram · tio rutor tillsammans" />
      </div>
    );
  }

  if (aid.kind === 'addition-frames') {
    const total = aid.a + aid.b;
    const frameCount = total > 10 ? 2 : 1;
    const totalSlots = frameCount * 10;
    const allCells = Array.from({ length: totalSlots }, (_, idx) => {
      if (idx < aid.a) return 'rose' as const;
      if (idx < total) return 'gold' as const;
      return 'empty' as const;
    });

    return (
      <div className="flex flex-col items-center gap-2">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <TenFrameGrid cells={allCells.slice(0, 10)} compact={frameCount === 2} />
          {frameCount === 2 && (
            <TenFrameGrid cells={allCells.slice(10, 20)} compact />
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-[#7A5B6B] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D95B87] inline-block" />
            {aid.a} rosa
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5B85C] inline-block" />
            {aid.b} gyllene
          </span>
        </div>
      </div>
    );
  }

  if (aid.kind === 'subtraction-frames') {
    const frameCount = aid.total > 10 ? 2 : 1;
    const totalSlots = frameCount * 10;
    const remaining = aid.total - aid.subtract;

    const allCells = Array.from({ length: totalSlots }, (_, idx) => {
      if (idx < remaining) return 'rose' as const;
      if (idx < aid.total) return 'crossed' as const;
      return 'empty' as const;
    });

    return (
      <div className="flex flex-col items-center gap-2">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <TenFrameGrid cells={allCells.slice(0, 10)} compact={frameCount === 2} />
          {frameCount === 2 && (
            <TenFrameGrid cells={allCells.slice(10, 20)} compact />
          )}
        </div>
        <div className="flex items-center gap-2.5 text-xs text-[#7A5B6B] tabular-nums">
          <span>Började med {aid.total}</span>
          <span aria-hidden="true">·</span>
          <span>Tog bort {aid.subtract}</span>
        </div>
      </div>
    );
  }

  if (aid.kind === 'double-half') {
    const dots = Array.from({ length: aid.base }, (_, i) => i);

    return (
      <div className="flex flex-col items-center gap-2">
        <div className="p-2.5 sm:p-3.5 rounded-2xl bg-[#FDF7F9] border border-[#F0D6E0] flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {dots.map((i) => (
              <span
                key={`top-${i}`}
                className="w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-[#D95B87] block"
              />
            ))}
          </div>
          <div className="h-px bg-[#EED2DD] w-full" />
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {dots.map((i) => (
              <span
                key={`bottom-${i}`}
                className={`w-5 h-5 sm:w-7 sm:h-7 rounded-full block ${
                  aid.mode === 'dubbelt'
                    ? 'bg-[#E5B85C]'
                    : 'bg-[#F2C7D8] border border-[#DF9BB3]'
                }`}
              />
            ))}
          </div>
        </div>
        <span className="text-xs text-[#7A5B6B] text-center">
          {aid.mode === 'dubbelt'
            ? 'Två lika rader — räkna alla prickar'
            : 'Två lika rader — räkna en av raderna'}
        </span>
      </div>
    );
  }

  if (aid.kind === 'sequence') {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          {aid.items.map((item, idx) => (
            <div
              key={idx}
              className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-display text-lg sm:text-xl font-semibold tabular-nums ${
                item === null
                  ? 'bg-[#FCEBF2] border-2 border-dashed border-[#C23B6B] text-[#C23B6B]'
                  : 'bg-[#FDF7F9] border border-[#F0D6E0] text-[#2B1B24]'
              }`}
            >
              {item === null ? '?' : item}
            </div>
          ))}
        </div>
        <span className="text-xs text-[#7A5B6B] text-center">
          Titta på hur mycket talen ökar i varje steg
        </span>
      </div>
    );
  }

  const leftDots = Array.from({ length: aid.knownPart }, (_, i) => i);
  const totalDots = Array.from({ length: aid.total }, (_, i) => i);

  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-md">
      <div className="w-full p-3 rounded-2xl bg-[#FDF7F9] border border-[#F0D6E0] grid grid-cols-[1fr_auto_1fr] items-center gap-2.5">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {leftDots.map((i) => (
            <span key={`k-${i}`} className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#D95B87] block" />
          ))}
          <span className="px-2 py-0.5 text-xs font-medium text-[#C23B6B] border border-dashed border-[#DF9BB3] rounded-md">
            + ?
          </span>
        </div>
        <span className="font-display text-lg font-semibold text-[#7A5B6B]">=</span>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {totalDots.map((i) => (
            <span key={`t-${i}`} className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#E5B85C] block" />
          ))}
        </div>
      </div>
      <span className="text-xs text-[#7A5B6B] text-center">
        Båda sidor om likhetstecknet ska ha lika många prickar
      </span>
    </div>
  );
}
