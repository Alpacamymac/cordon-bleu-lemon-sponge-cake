import React, { useState } from 'react';
import { EndingId } from '../../types/game.types';
import { ENDINGS_CONFIG } from '../../constants/endingsData';
import { EndingCakeSvg } from './EndingCakeSvg';
import { StorybookCanvasFx } from './StorybookCanvasFx';

interface EndingIllustrationProps {
  ending: EndingId;
  className?: string;
}

export const EndingIllustration: React.FC<EndingIllustrationProps> = ({
  ending,
  className = 'w-64 h-64',
}) => {
  const [failedMap, setFailedMap] = useState<Partial<Record<EndingId, boolean>>>({});
  const config = ENDINGS_CONFIG[ending];
  const hasFailed = Boolean(failedMap[ending]);

  const fxMode =
    ending === 'perfect'
      ? 'celebration-gold'
      : ending === 'darkEdges' || ending === 'cracked'
      ? 'burnt-smoke'
      : ending === 'piggy'
      ? 'celebration-gold'
      : null;

  return (
    <div className={`watercolor-frame rounded-2xl p-3 relative overflow-hidden flex items-center justify-center ${className}`}>
      {/* 古典四角細緻裝飾 */}
      <span className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-lemon-500/60" />
      <span className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-lemon-500/60" />
      <span className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-lemon-500/60" />
      <span className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-lemon-500/60" />

      {hasFailed ? (
        <EndingCakeSvg ending={ending} className="w-full h-full relative z-10" />
      ) : (
        <img
          key={ending}
          src={`./assets/images/ending-${ending}.webp`}
          alt={`${config.title}水彩插圖`}
          onError={() => setFailedMap((prev) => ({ ...prev, [ending]: true }))}
          className="w-full h-full object-contain watercolor-art relative z-10 animate-fadeIn"
        />
      )}

      {fxMode && (
        <StorybookCanvasFx
          mode={fxMode}
          active={true}
          intensity={ending === 'perfect' ? 0.9 : ending === 'piggy' ? 0.45 : 0.75}
          className="absolute inset-0 w-full h-full z-20"
        />
      )}
    </div>
  );
};
