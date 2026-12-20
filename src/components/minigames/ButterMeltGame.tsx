import React, { useState } from 'react';
import { Flame, ArrowRight, Snowflake } from 'lucide-react';
import { ChefTipBox } from '../common/ChefTipBox';
import { StorybookCanvasFx } from '../illustrations/StorybookCanvasFx';
import { sfx } from '../../utils/soundEffects';

interface ButterMeltGameProps {
  initialTemp?: number;
  onComplete: (butterTemp: number) => void;
}

export const ButterMeltGame: React.FC<ButterMeltGameProps> = ({
  initialTemp = 20,
  onComplete,
}) => {
  const [temp, setTemp] = useState<number>(initialTemp);
  const [burstKey, setBurstKey] = useState<number>(0);

  const handleHeat = (delta: number) => {
    sfx.playPour();
    setTemp((prev) => Math.min(95, Math.max(15, prev + delta)));
    if (delta > 0) setBurstKey((k) => k + 1);
  };

  // 狀態評估
  const isSolid = temp < 32;
  const isIdeal = temp >= 35 && temp <= 55;
  const isTooHot = temp > 65;

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="text-center space-y-1">
        <div className="font-french italic text-xs text-caramel tracking-wider">
          Étape 3-1 · Beurre Fondu au Bain-Marie
        </div>
        <h3 className="text-xl font-bold font-serif-tc text-cordon-navy">
          Step 3-1 溫水融化無鹽奶油 (Melt Butter)
        </h3>
        <p className="text-xs text-ink-500">
          隔水融化無鹽奶油，控制在最佳溫熱液態（約 40°C ~ 50°C），切忌高溫焦化或油水分離。
        </p>
      </div>

      {/* 視覺加熱台 */}
      <div className="storybook-card rounded-3xl p-6 flex flex-col md:flex-row items-center justify-around gap-6">
        {/* 手繪陶瓷奶油小碗 + Canvas 光澤／煙霧氛圍 */}
        <div className="flex flex-col items-center">
          <div className="watercolor-frame rounded-3xl p-5 relative overflow-hidden w-56 h-48 flex items-center justify-center">
            <svg viewBox="0 0 200 150" className="w-48 h-36 relative z-10" aria-hidden="true">
              <defs>
                <filter id="butterWc" x="-5%" y="-5%" width="110%" height="110%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" result="n" />
                  <feDisplacementMap in="SourceGraphic" in2="n" scale="1.1" />
                </filter>
                <linearGradient id="butterBowlGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#DDD0B8" />
                  <stop offset="45%" stopColor="#FFFDF7" />
                  <stop offset="100%" stopColor="#CBB898" />
                </linearGradient>
                <radialGradient id="butterLiquid" cx="45%" cy="35%" r="65%">
                  <stop offset="0%" stopColor={isTooHot ? '#B45309' : '#FEF3C7'} />
                  <stop offset="55%" stopColor={isTooHot ? '#78350F' : isIdeal ? '#E9B935' : '#F3DC86'} />
                  <stop offset="100%" stopColor={isTooHot ? '#451A03' : '#C88D19'} />
                </radialGradient>
              </defs>

              {/* 水浴溫水盤底 */}
              <ellipse cx="100" cy="130" rx="76" ry="12" fill="#D5E3EE" opacity="0.65" />

              {/* 白色瓷碗 */}
              <g filter="url(#butterWc)">
                <path
                  d="M 28 62 C 28 128, 172 128, 172 62 Z"
                  fill="url(#butterBowlGrad)"
                  stroke="#6E5840"
                  strokeWidth="2"
                />
                <ellipse cx="100" cy="62" rx="72" ry="14" fill="#F8F3E8" stroke="#6E5840" strokeWidth="1.8" />
                {/* 融化金黃奶油液面 */}
                <ellipse
                  cx="100"
                  cy="66"
                  rx="62"
                  ry="11"
                  fill="url(#butterLiquid)"
                  opacity={isSolid ? 0.45 : 0.95}
                />
                {/* 尚未完全融化的固態奶油方塊 */}
                {temp < 44 && (
                  <g
                    transform={`translate(100, 62) scale(${Math.max(0.28, (44 - temp) / 26)}) translate(-22, -16)`}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="44"
                      height="26"
                      rx="5"
                      fill="#FBF0B2"
                      stroke="#B38930"
                      strokeWidth="1.6"
                    />
                    <path d="M 5 6 L 38 6" stroke="#FFFDF7" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                  </g>
                )}
              </g>
            </svg>

            <StorybookCanvasFx
              mode="butter-shimmer"
              active={temp >= 34}
              intensity={isTooHot ? 0.95 : isIdeal ? 0.7 : 0.35}
              burstKey={burstKey}
              className="absolute inset-0 w-full h-full z-20"
            />
          </div>

          <span
            className={`text-xs font-bold mt-2.5 px-3 py-1 rounded-full border ${
              isIdeal
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : isTooHot
                ? 'bg-[#FDF3F0] text-[#A8382A] border-[#E3B4A8]'
                : 'bg-parchment-100 text-caramel-dark border-parchment-300'
            }`}
          >
            {isSolid
              ? '冰涼固態奶油塊'
              : isIdeal
              ? '✦ 完美溫熱金黃液態'
              : isTooHot
              ? '過熱焦化・油水分離風險'
              : '奶油正柔和融化中'}
          </span>
        </div>

        {/* 溫度計與溫度控制 */}
        <div className="w-full md:w-72 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cordon-navy flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-caramel" /> 當前奶油溫度
            </span>
            <span
              className={`text-2xl font-mono font-black ${
                isIdeal ? 'text-emerald-700' : isTooHot ? 'text-[#B94132]' : 'text-caramel-dark'
              }`}
            >
              {temp}°C
            </span>
          </div>

          {/* 溫度進度條 */}
          <div className="relative w-full h-4 bg-parchment-200 rounded-full overflow-hidden border border-parchment-300">
            {/* 綠色理想區間 (35-55°C) 標記 */}
            <div className="absolute left-[36%] w-[21%] h-full bg-emerald-400/35 z-0" />
            <div
              className={`h-full transition-all duration-200 ${
                isIdeal ? 'bg-emerald-600' : isTooHot ? 'bg-[#B94132]' : 'bg-lemon-500'
              }`}
              style={{ width: `${Math.min(100, (temp / 90) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-ink-500 font-mono">
            <span>20°C 固態</span>
            <span className="text-emerald-700 font-bold">40~50°C 最佳</span>
            <span>80°C 焦化</span>
          </div>

          {/* 加熱與冷卻按鈕 */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              onClick={() => handleHeat(-5)}
              className="py-2.5 rounded-full bg-[#EDF3F9] hover:bg-[#DFEAF5] text-cordon-navy border border-[#C5D2E3] text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-1"
            >
              <Snowflake className="w-3.5 h-3.5 text-cordon-blue" />
              <span>降溫冷卻 (-5°C)</span>
            </button>
            <button
              onClick={() => handleHeat(8)}
              className="py-2.5 rounded-full btn-patisserie-gold text-xs font-bold flex items-center justify-center gap-1"
            >
              <Flame className="w-3.5 h-3.5 text-caramel-dark" />
              <span>溫水加熱 (+8°C)</span>
            </button>
          </div>
        </div>
      </div>

      <ChefTipBox
        type={isTooHot ? 'warning' : 'science'}
        tip="融化奶油最佳溫度約為 40°C~50°C。若溫度低於 35°C 倒入麵糊會直接冷卻結塊沈底；若高於 65°C 則會燙熟打發好的全蛋微氣室，造成嚴重消泡！"
      />

      <div className="flex justify-end pt-1">
        <button
          onClick={() => {
            sfx.playSuccess();
            onComplete(temp);
          }}
          className="px-7 py-3 rounded-full btn-patisserie-navy font-bold text-sm flex items-center gap-2"
        >
          <span>確認奶油溫度，進入下一步</span>
          <ArrowRight className="w-4 h-4 text-lemon-300" />
        </button>
      </div>
    </div>
  );
};
