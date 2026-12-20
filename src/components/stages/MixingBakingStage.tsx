import React from 'react';
import { PlayerMinigameState, SubStep } from '../../types/game.types';
import { ButterMeltGame } from '../minigames/ButterMeltGame';
import { EggWhiskGame } from '../minigames/EggWhiskGame';
import { FlourSiftFoldGame } from '../minigames/FlourSiftFoldGame';
import { PanLevelingGame } from '../minigames/PanLevelingGame';
import { OvenControlGame } from '../minigames/OvenControlGame';

interface MixingBakingStageProps {
  currentSubStep: SubStep;
  minigameData: PlayerMinigameState;
  onUpdateSubStep: (step: SubStep) => void;
  onUpdateMinigameData: (updater: (prev: PlayerMinigameState) => PlayerMinigameState) => void;
  onFinishMixingBaking: () => void;
}

const SUB_STEPS: { id: SubStep; label: string; code: string }[] = [
  { id: 'MELT_BUTTER', code: '3-1', label: '融化奶油' },
  { id: 'WHISK_EGGS', code: '3-2', label: '全蛋打發' },
  { id: 'SIFT_FOLD', code: '3-3', label: '過篩切拌' },
  { id: 'PAN_LEVEL', code: '3-4', label: '模具抹平' },
  { id: 'OVEN_BAKE', code: '3-5', label: '烤箱溫控' },
];

export const MixingBakingStage: React.FC<MixingBakingStageProps> = ({
  currentSubStep,
  minigameData,
  onUpdateSubStep,
  onUpdateMinigameData,
  onFinishMixingBaking,
}) => {
  const activeIdx = SUB_STEPS.findIndex((s) => s.id === currentSubStep);

  return (
    <div className="max-w-4xl mx-auto py-1 space-y-5">
      {/* 法式烘焙工序章節絲帶 */}
      <div className="storybook-card rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 overflow-x-auto">
        {SUB_STEPS.map((step, idx) => {
          const isDone = idx < activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <div key={step.id} className="flex items-center gap-2 shrink-0">
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  isCurrent
                    ? 'bg-cordon-navy text-lemon-300 shadow-xs'
                    : isDone
                    ? 'bg-lemon-100/90 text-caramel-dark border border-lemon-300/70'
                    : 'text-ink-500'
                }`}
              >
                <span className="font-mono text-[10px] opacity-80">
                  {isDone ? '✓' : step.code}
                </span>
                <span>{step.label}</span>
              </div>
              {idx < SUB_STEPS.length - 1 && (
                <span className={`text-[10px] ${isDone ? 'text-lemon-500' : 'text-parchment-400'}`}>
                  ✦
                </span>
              )}
            </div>
          );
        })}
      </div>

      {currentSubStep === 'MELT_BUTTER' && (
        <ButterMeltGame
          initialTemp={minigameData.butterTemp}
          onComplete={(butterTemp) => {
            onUpdateMinigameData((prev) => ({
              ...prev,
              butterTemp,
              isButterMelted: butterTemp >= 35,
            }));
            onUpdateSubStep('WHISK_EGGS');
          }}
        />
      )}

      {currentSubStep === 'WHISK_EGGS' && (
        <EggWhiskGame
          onComplete={(eggWhiskProgress, eggTempRiseRate) => {
            onUpdateMinigameData((prev) => ({
              ...prev,
              eggWhiskProgress,
              eggTempRiseRate,
            }));
            onUpdateSubStep('SIFT_FOLD');
          }}
        />
      )}

      {currentSubStep === 'SIFT_FOLD' && (
        <FlourSiftFoldGame
          onComplete={(isFlourSifted, foldCount) => {
            onUpdateMinigameData((prev) => ({
              ...prev,
              isFlourSifted,
              foldCount,
            }));
            onUpdateSubStep('PAN_LEVEL');
          }}
        />
      )}

      {currentSubStep === 'PAN_LEVEL' && (
        <PanLevelingGame
          onComplete={(isParchmentLined, panFlatnessScore) => {
            onUpdateMinigameData((prev) => ({
              ...prev,
              isParchmentLined,
              panFlatnessScore,
            }));
            onUpdateSubStep('OVEN_BAKE');
          }}
        />
      )}

      {currentSubStep === 'OVEN_BAKE' && (
        <OvenControlGame
          onComplete={(isPreheated, ovenTemp, bakeMinutes) => {
            onUpdateMinigameData((prev) => ({
              ...prev,
              isPreheated,
              ovenTemp,
              bakeMinutes,
            }));
            onFinishMixingBaking();
          }}
        />
      )}
    </div>
  );
};
