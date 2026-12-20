import React, { useState } from 'react';
import { BookOpen, Volume2, VolumeX, Sparkles, ChevronDown, RotateCcw } from 'lucide-react';
import { EndingId, GameStage, SubStep } from '../../types/game.types';
import { sfx } from '../../utils/soundEffects';

interface TopNavbarProps {
  currentStage: GameStage;
  subStep?: SubStep;
  targetServings: number;
  onOpenRecipe: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onAutofillCorrect: () => void;
  onDirectPreviewEnding: (ending: EndingId) => void;
  onResetGame: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  currentStage,
  subStep,
  targetServings,
  onOpenRecipe,
  isMuted,
  onToggleMute,
  onAutofillCorrect,
  onDirectPreviewEnding,
  onResetGame,
}) => {
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);

  const stages: { id: GameStage; label: string; number: number }[] = [
    { id: 'STAGE_1_RECIPE_INTRO', label: '食譜閱讀', number: 1 },
    { id: 'STAGE_2_WEIGHING', label: '精準秤重', number: 2 },
    { id: 'STAGE_3_MIXING_AND_BAKING', label: '製作烘烤', number: 3 },
    { id: 'STAGE_4_RESULT', label: '主廚診斷', number: 4 },
  ];

  const currentStageIndex = stages.findIndex((s) => s.id === currentStage);

  const getSubStepText = () => {
    if (currentStage !== 'STAGE_3_MIXING_AND_BAKING' || !subStep) return null;
    switch (subStep) {
      case 'MELT_BUTTER':
        return '3-1 融化奶油';
      case 'WHISK_EGGS':
        return '3-2 全蛋打發';
      case 'SIFT_FOLD':
        return '3-3 過篩拌合';
      case 'PAN_LEVEL':
        return '3-4 模具抹平';
      case 'OVEN_BAKE':
        return '3-5 烤箱溫控';
      default:
        return null;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-cordon-navy/95 backdrop-blur-md text-parchment-50 border-b border-lemon-400/30 shadow-[0_6px_20px_-6px_rgba(20,33,61,0.45)]">
      {/* 細緻燙金頂線 */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-lemon-400/70 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
        {/* Logo 與法式徽章 */}
        <div
          onClick={onResetGame}
          className="flex items-center gap-2.5 cursor-pointer group transition-transform active:scale-95"
        >
          <div className="w-9 h-9 rounded-full wax-seal flex items-center justify-center shrink-0">
            <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
              <ellipse cx="16" cy="17" rx="10" ry="7.5" fill="#E9C44C" stroke="#FFFDF7" strokeWidth="1.2" />
              <path d="M5 17 C7 14, 9 14, 10 17" fill="#E9C44C" />
              <path d="M27 17 C25 14, 23 14, 22 17" fill="#E9C44C" />
              <path d="M16 9.5 C19 5.5, 24 6.5, 22 10.5 C19.5 11.5, 17 11, 16 9.5 Z" fill="#6AA86D" />
              <ellipse cx="13.5" cy="14.5" rx="3.2" ry="1.4" fill="#FFFDF7" opacity="0.55" transform="rotate(-18 13.5 14.5)" />
            </svg>
          </div>
          <div>
            <div className="text-[11px] font-french italic tracking-wider text-lemon-300 flex items-center gap-1.5">
              <span>Le Cordon Bleu Paris</span>
              <span className="not-italic font-sans text-[9px] bg-cordon-blue/80 text-lemon-200 px-1.5 py-0.5 rounded-full border border-lemon-400/30">
                法式藍帶
              </span>
            </div>
            <h1 className="text-sm md:text-base font-bold font-serif-tc text-parchment-50 group-hover:text-lemon-300 transition-colors leading-tight">
              檸檬海綿蛋糕挑戰
            </h1>
          </div>
        </div>

        {/* 階段進度條（精裝書章節感） */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {stages.map((stage, idx) => {
            const isCompleted = idx < currentStageIndex;
            const isCurrent = idx === currentStageIndex;
            return (
              <div key={stage.id} className="flex items-center gap-1.5">
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                    isCurrent
                      ? 'bg-gradient-to-r from-lemon-400 to-lemon-300 text-cordon-navy font-bold shadow-sm ring-1 ring-parchment-50/60'
                      : isCompleted
                      ? 'bg-cordon-dark/90 text-lemon-200 border border-lemon-400/25'
                      : 'bg-cordon-dark/40 text-parchment-300/60 border border-white/5'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                      isCurrent
                        ? 'bg-cordon-navy text-lemon-300 font-bold'
                        : isCompleted
                        ? 'bg-lemon-400/20 text-lemon-300'
                        : 'bg-white/10 text-parchment-300/60'
                    }`}
                  >
                    {isCompleted ? '✓' : stage.number}
                  </span>
                  <span>{stage.label}</span>
                  {isCurrent && getSubStepText() && (
                    <span className="text-[10px] bg-cordon-navy/90 text-lemon-200 px-1.5 py-0.5 rounded-full font-normal">
                      {getSubStepText()}
                    </span>
                  )}
                </div>
                {idx < stages.length - 1 && (
                  <span className={`text-[10px] ${isCompleted ? 'text-lemon-400/75' : 'text-white/20'}`}>✦</span>
                )}
              </div>
            );
          })}
        </nav>

        {/* 右側操作群 */}
        <div className="flex items-center gap-2">
          {/* 目標人數標籤 */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cordon-dark/80 border border-lemon-400/25 text-xs">
            <span className="text-parchment-300/80">目標</span>
            <span className="text-lemon-300 font-bold">{targetServings} 人份</span>
          </div>

          {/* 查看食譜按鈕 */}
          <button
            onClick={() => {
              sfx.playBeep(600, 0.05);
              onOpenRecipe();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-cordon-blue/70 hover:bg-cordon-blue border border-lemon-300/35 text-xs text-parchment-50 font-medium transition-colors shadow-sm active:scale-95"
            title="隨時查看 10 人份藍帶標準食譜"
          >
            <BookOpen className="w-3.5 h-3.5 text-lemon-300" />
            <span className="hidden sm:inline">原版食譜</span>
          </button>

          {/* 音效開關按鈕 */}
          <button
            onClick={() => {
              sfx.playBeep(700, 0.05);
              onToggleMute();
            }}
            className={`p-1.5 rounded-full border text-xs transition-colors ${
              isMuted
                ? 'bg-cordon-dark/60 text-parchment-300/40 border-white/10'
                : 'bg-cordon-dark/80 text-lemon-300 border-lemon-400/30 hover:bg-cordon-blue/70'
            }`}
            title={isMuted ? '取消靜音' : '靜音'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* 期末 Demo 快速選單 Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                sfx.playBeep(520, 0.04);
                setDemoMenuOpen(!demoMenuOpen);
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-lemon-400/15 hover:bg-lemon-400/25 border border-lemon-400/45 text-lemon-200 text-xs font-semibold transition-all active:scale-95"
              title="期末報告展示與快速測試"
            >
              <Sparkles className="w-3.5 h-3.5 text-lemon-300" />
              <span>Demo 輔助</span>
              <ChevronDown className="w-3 h-3 transition-transform" />
            </button>

            {demoMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setDemoMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-64 bg-cordon-navy border border-lemon-400/35 rounded-2xl shadow-2xl p-3 z-50 text-xs space-y-2">
                  <div className="text-[11px] font-bold text-lemon-200/90 px-1 border-b border-white/10 pb-1.5 font-serif-tc">
                    期末發表快速切換選單
                  </div>

                  <button
                    onClick={() => {
                      sfx.playSuccess();
                      onAutofillCorrect();
                      setDemoMenuOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-xl bg-lemon-400/10 hover:bg-lemon-400/20 text-lemon-200 font-medium flex items-center gap-1.5 transition-colors border border-lemon-400/20"
                  >
                    <span>✦</span> 一鍵填入 {targetServings} 人份精準換算克數
                  </button>

                  <div className="text-[11px] font-bold text-parchment-300/80 px-1 pt-1 border-t border-white/10">
                    一鍵直達 6 大結局診斷：
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => {
                        sfx.playSuccess();
                        onDirectPreviewEnding('perfect');
                        setDemoMenuOpen(false);
                      }}
                      className="px-2 py-1.5 text-left rounded-lg bg-cordon-dark/80 hover:bg-lemon-400/20 text-lemon-200 font-medium border border-white/5"
                    >
                      👑 完美蛋糕
                    </button>
                    <button
                      onClick={() => {
                        sfx.playPiggy();
                        onDirectPreviewEnding('piggy');
                        setDemoMenuOpen(false);
                      }}
                      className="px-2 py-1.5 text-left rounded-lg bg-cordon-dark/80 hover:bg-pink-400/20 text-pink-200 font-medium border border-white/5"
                    >
                      🐷 吃成豬豬
                    </button>
                    <button
                      onClick={() => {
                        sfx.playFail();
                        onDirectPreviewEnding('cracked');
                        setDemoMenuOpen(false);
                      }}
                      className="px-2 py-1.5 text-left rounded-lg bg-cordon-dark/80 hover:bg-rose-400/20 text-rose-200 font-medium border border-white/5"
                    >
                      💥 表面裂開
                    </button>
                    <button
                      onClick={() => {
                        sfx.playFail();
                        onDirectPreviewEnding('darkEdges');
                        setDemoMenuOpen(false);
                      }}
                      className="px-2 py-1.5 text-left rounded-lg bg-cordon-dark/80 hover:bg-orange-400/20 text-orange-200 font-medium border border-white/5"
                    >
                      🔥 邊緣焦黑
                    </button>
                    <button
                      onClick={() => {
                        sfx.playFail();
                        onDirectPreviewEnding('denseDry');
                        setDemoMenuOpen(false);
                      }}
                      className="px-2 py-1.5 text-left rounded-lg bg-cordon-dark/80 hover:bg-stone-400/20 text-stone-200 font-medium border border-white/5"
                    >
                      🧱 組織乾硬
                    </button>
                    <button
                      onClick={() => {
                        sfx.playFail();
                        onDirectPreviewEnding('uneven');
                        setDemoMenuOpen(false);
                      }}
                      className="px-2 py-1.5 text-left rounded-lg bg-cordon-dark/80 hover:bg-amber-400/20 text-amber-200 font-medium border border-white/5"
                    >
                      📐 形狀歪斜
                    </button>
                  </div>

                  <div className="pt-1.5 border-t border-white/10">
                    <button
                      onClick={() => {
                        sfx.playBeep(440, 0.1);
                        onResetGame();
                        setDemoMenuOpen(false);
                      }}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-rose-950/60 text-rose-200 flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3 h-3" /> 重設並回到起點
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
