import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { FlourType, IngredientId, PlayerWeighingState } from '../../types/game.types';
import { INGREDIENTS_CONFIG, INGREDIENT_ORDER } from '../../constants/recipeData';
import { IngredientIllustration } from '../illustrations/IngredientIllustration';
import { sfx } from '../../utils/soundEffects';

interface WeighingStageProps {
  weighingData: PlayerWeighingState;
  targetServings: number;
  onUpdateWeight: (id: IngredientId, amount: number) => void;
  onUpdateFlourType: (flourType: FlourType) => void;
  onCompleteWeighing: () => void;
}

export const WeighingStage: React.FC<WeighingStageProps> = ({
  weighingData,
  targetServings,
  onUpdateWeight,
  onUpdateFlourType,
  onCompleteWeighing,
}) => {
  const [currentId, setCurrentId] = useState<IngredientId>('butter');
  const [isTareFlashing, setIsTareFlashing] = useState(false);

  const currentConfig = INGREDIENTS_CONFIG[currentId];
  const currentVal = weighingData[currentId];

  const handleAdd = (delta: number) => {
    sfx.playBeep(800 + Math.min(delta * 20, 400), 0.04);
    const next = Math.max(0, Math.round((currentVal + delta) * 10) / 10);
    onUpdateWeight(currentId, next);
  };

  const handleSetExact = (val: number) => {
    sfx.playBeep(700, 0.03);
    onUpdateWeight(currentId, Math.max(0, Math.round(val * 10) / 10));
  };

  const handleTare = () => {
    sfx.playTare();
    setIsTareFlashing(true);
    onUpdateWeight(currentId, 0);
    setTimeout(() => setIsTareFlashing(false), 300);
  };

  // 檢查是否所有材料皆已秤重大於 0
  const allWeighed = INGREDIENT_ORDER.every((id) => weighingData[id] > 0);
  const scaleBounce = Math.min(1.18, 0.9 + (currentVal / Math.max(currentConfig.baseAmount, 1)) * 0.25);

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-fadeIn py-1">
      {/* 頂部食材手繪水彩切換書籤列 */}
      <div className="storybook-card rounded-2xl p-2.5 flex items-center gap-1.5 overflow-x-auto">
        {INGREDIENT_ORDER.map((id) => {
          const item = INGREDIENTS_CONFIG[id];
          const isSelected = currentId === id;
          const isWeighed = weighingData[id] > 0;
          return (
            <button
              key={id}
              onClick={() => {
                sfx.playBeep(650, 0.04);
                setCurrentId(id);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                isSelected
                  ? 'bg-cordon-navy text-lemon-300 border-lemon-400/60 shadow-sm'
                  : isWeighed
                  ? 'bg-parchment-200/80 text-cordon-navy border-parchment-300 hover:border-lemon-500/60'
                  : 'bg-parchment-50 text-ink-500 border-transparent hover:bg-parchment-100'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center p-0.5 shrink-0 ${
                  isSelected ? 'bg-parchment-50' : 'bg-parchment-100/70'
                }`}
              >
                <IngredientIllustration id={id} className="w-5 h-5" />
              </div>
              <span>{item.name}</span>
              {isWeighed && (
                <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 主工作台：法式復古精準磅秤與操作區 */}
      <div className="storybook-card rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* 左側：法式復古黃銅象牙電子秤 (佔 5 欄) */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-5 watercolor-frame rounded-3xl relative">
          <div className="text-[10px] font-french italic tracking-widest text-caramel uppercase mb-2">
            Balance de Précision · {targetServings} Portion{targetServings > 1 ? 's' : ''}
          </div>

          {/* 秤盤上的食材水彩插圖（隨重量溫柔縮放） */}
          <div className="relative flex flex-col items-center justify-end h-32 w-full mb-1">
            <div
              className="transition-transform duration-200 ease-out"
              style={{ transform: `scale(${currentVal > 0 ? scaleBounce : 0.88})` }}
            >
              <IngredientIllustration id={currentId} className="w-28 h-28" />
            </div>
          </div>

          {/* 黃銅烤盤托盤 */}
          <div className="w-48 h-4 rounded-full bg-gradient-to-r from-[#B88B3B] via-[#F2D98D] to-[#A6782B] border border-[#8A611C] shadow-md mb-1" />
          <div className="w-16 h-2.5 bg-gradient-to-b from-[#9E7428] to-[#745218] rounded-b-md mb-3" />

          {/* 原料名牌 */}
          <div className="text-center mb-3">
            <div className="text-base font-bold font-serif-tc text-cordon-navy">{currentConfig.name}</div>
            <div className="text-xs font-french italic text-ink-500">{currentConfig.nameEn}</div>
          </div>

          {/* 藍帶普魯士藍 LCD 精準顯示面板 */}
          <div className="w-full bg-cordon-navy rounded-2xl p-4 border-2 border-lemon-400/50 shadow-inner flex flex-col items-center justify-center">
            <div className="w-full flex justify-between text-[10px] font-mono text-lemon-300/75 mb-1">
              <span>LE CORDON BLEU LAB</span>
              <span>{isTareFlashing ? 'TARE...' : 'STABLE'}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className={`text-4xl md:text-5xl font-mono font-black tracking-wider transition-colors ${
                  isTareFlashing
                    ? 'text-lemon-200 animate-pulse'
                    : currentVal > 0
                    ? 'text-lemon-300'
                    : 'text-slate-500'
                }`}
              >
                {currentVal.toFixed(1)}
              </span>
              <span className="text-lg font-mono text-lemon-400 font-bold">
                {currentConfig.unit}
              </span>
            </div>
          </div>

          {/* 歸零與清空按鈕 */}
          <div className="mt-3.5 flex gap-2 w-full">
            <button
              onClick={handleTare}
              className="flex-1 py-2 rounded-full bg-cordon-dark hover:bg-cordon-navy active:scale-95 text-parchment-50 text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 border border-lemon-400/30"
            >
              <RotateCcw className="w-3.5 h-3.5 text-lemon-300" />
              <span>歸零 (TARE)</span>
            </button>
            <button
              onClick={() => {
                sfx.playBeep(300, 0.05);
                onUpdateWeight(currentId, 0);
              }}
              className="px-3.5 py-2 rounded-full bg-[#FDF3F0] hover:bg-[#F8DFD8] active:scale-95 text-[#A8382A] text-xs font-bold transition-all border border-[#E3B4A8]"
            >
              清空
            </button>
          </div>
        </div>

        {/* 右側：精準控制操作盤 (佔 7 欄) */}
        <div className="md:col-span-7 space-y-5">
          {/* 材料角色解析筆記 */}
          <div className="bg-parchment-100/90 rounded-2xl p-4 border border-parchment-300">
            <div className="text-xs font-bold font-serif-tc text-cordon-navy flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-lemon-500" />
              <span>食材烘焙角色</span>
            </div>
            <p className="text-xs text-ink-700 leading-relaxed">{currentConfig.description}</p>
          </div>

          {/* 麵粉筋度特殊選擇 (若當前為麵粉) */}
          {currentId === 'flour' && (
            <div className="bg-[#F3F6FA] rounded-2xl p-4 border border-[#C5D2E3] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-serif-tc text-cordon-navy">
                  麵粉筋度選擇 (Flour Type)
                </span>
                <span className="text-[11px] text-cordon-blue font-semibold">
                  {weighingData.flourType === 'low'
                    ? '已選：低筋麵粉（推薦）'
                    : weighingData.flourType === 'medium'
                    ? '已選：中筋麵粉'
                    : '已選：高筋麵粉'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { type: 'low', label: '低筋麵粉', desc: '蛋白質 7-9%' },
                    { type: 'medium', label: '中筋麵粉', desc: '蛋白質 10-12%' },
                    { type: 'high', label: '高筋麵粉', desc: '蛋白質 13%+' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.type}
                    onClick={() => {
                      sfx.playBeep(550, 0.05);
                      onUpdateFlourType(f.type);
                    }}
                    className={`p-2.5 rounded-xl text-left border transition-all ${
                      weighingData.flourType === f.type
                        ? 'bg-cordon-navy text-lemon-200 border-cordon-navy shadow-sm'
                        : 'bg-parchment-50 text-ink-700 border-[#C5D2E3] hover:bg-white'
                    }`}
                  >
                    <div className="text-xs font-bold">{f.label}</div>
                    <div className="text-[10px] opacity-75">{f.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 連續滑桿調節 */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-cordon-navy">
              <span>快速滑桿調節</span>
              <span className="font-mono text-caramel-dark text-sm">
                {currentVal.toFixed(1)} {currentConfig.unit}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={currentConfig.baseAmount * 1.5}
              step={currentConfig.step}
              value={currentVal}
              onChange={(e) => handleSetExact(parseFloat(e.target.value) || 0)}
              className="w-full patisserie-slider"
            />
          </div>

          {/* 微調按鈕群組 (-1, +0.1, +1, +10) */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-cordon-navy">精準微調砝碼按鈕</span>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => handleAdd(-1)}
                disabled={currentVal <= 0}
                className="py-2.5 rounded-xl bg-parchment-100 hover:bg-parchment-200 active:scale-95 text-ink-700 border border-parchment-300 text-xs font-bold transition-all disabled:opacity-40"
              >
                -1 {currentConfig.unit}
              </button>
              <button
                onClick={() => handleAdd(0.1)}
                className="py-2.5 rounded-xl bg-lemon-100/80 hover:bg-lemon-200 active:scale-95 text-cordon-navy border border-lemon-300/80 text-xs font-bold transition-all"
              >
                +0.1 {currentConfig.unit}
              </button>
              <button
                onClick={() => handleAdd(1)}
                className="py-2.5 rounded-xl bg-lemon-100 hover:bg-lemon-200 active:scale-95 text-cordon-navy border border-lemon-400/70 text-xs font-bold transition-all"
              >
                +1 {currentConfig.unit}
              </button>
              <button
                onClick={() => handleAdd(10)}
                className="py-2.5 rounded-xl bg-lemon-300/90 hover:bg-lemon-400 active:scale-95 text-cordon-navy border border-lemon-500/70 text-xs font-extrabold transition-all shadow-xs"
              >
                +10 {currentConfig.unit}
              </button>
            </div>
          </div>

          {/* 下一步按鈕 */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => {
                sfx.playSuccess();
                onCompleteWeighing();
              }}
              className="w-full sm:w-auto px-7 py-3 rounded-full btn-patisserie-gold font-extrabold text-sm flex items-center justify-center gap-2"
            >
              <span>{allWeighed ? '原料秤重完畢，進入攪拌烘烤' : '跳過未秤原料，直接開始製作'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
