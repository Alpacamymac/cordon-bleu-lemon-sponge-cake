import React, { useState } from 'react';
import { ArrowRight, Sliders, CheckSquare, Square } from 'lucide-react';
import { ChefTipBox } from '../common/ChefTipBox';
import { sfx } from '../../utils/soundEffects';

interface PanLevelingGameProps {
  onComplete: (isLined: boolean, flatness: number) => void;
}

export const PanLevelingGame: React.FC<PanLevelingGameProps> = ({ onComplete }) => {
  const [isLined, setIsLined] = useState<boolean>(true);
  const [flatness, setFlatness] = useState<number>(50);

  const isFlatEnough = flatness >= 80;
  // 根據平整度平滑計算表面波浪振幅
  const waveAmp = isFlatEnough ? 0 : Math.round(((80 - flatness) / 60) * 20);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="text-center space-y-1">
        <div className="font-french italic text-xs text-caramel tracking-wider">
          Étape 3-4 · Chemisage &amp; Lissage à la Spatule
        </div>
        <h3 className="text-xl font-bold font-serif-tc text-cordon-navy">
          Step 3-4 拌入溫熱奶油與模具抹平 (Pan Leveling)
        </h3>
        <p className="text-xs text-ink-500">
          拌入步驟 3-1 的溫熱奶油，倒入已鋪烘焙紙的長條樹根蛋糕模，並用曲柄抹刀將頂部徹底撫平。
        </p>
      </div>

      <div className="storybook-card rounded-3xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* 左側：手繪感烤盤剖面與絲緞麵糊表面 */}
        <div className="md:col-span-6 flex flex-col items-center justify-center p-5 watercolor-frame rounded-2xl">
          <svg viewBox="0 0 280 155" className="w-64 h-36" aria-hidden="true">
            <defs>
              <linearGradient id="panTin" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6B6258" />
                <stop offset="100%" stopColor="#3F3832" />
              </linearGradient>
              <linearGradient id="batterFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FAF0B8" />
                <stop offset="55%" stopColor="#EED06B" />
                <stop offset="100%" stopColor="#D6A937" />
              </linearGradient>
            </defs>

            {/* 烤盤底影 */}
            <ellipse cx="140" cy="142" rx="116" ry="8" fill="#8C714A" opacity="0.2" />

            {/* 法式長條烤盤外框 */}
            <rect x="24" y="28" width="232" height="106" rx="14" fill="url(#panTin)" stroke="#2E2722" strokeWidth="2.5" />
            <rect x="32" y="36" width="216" height="90" rx="8" fill="#2A2420" />

            {/* 抗沾奶油色烘焙紙內襯 */}
            {isLined && (
              <path
                d="M 30 30 L 38 40 L 38 122 L 242 122 L 242 40 L 250 30 L 248 126 L 32 126 Z"
                fill="#FAF2DC"
                stroke="#D8C296"
                strokeWidth="1.5"
              />
            )}

            {/* 鵝黃海綿麵糊層（隨平整度動態平滑） */}
            <path
              d={`M 42 ${74 + waveAmp * 0.5} Q 90 ${74 - waveAmp} 140 ${74 + waveAmp * 0.7} T 238 ${74 - waveAmp * 0.4} L 238 120 L 42 120 Z`}
              fill="url(#batterFill)"
              stroke="#C99824"
              strokeWidth="1.5"
            />

            {/* 曲柄抹刀意象（靠近平整度 80%+ 時優雅滑過） */}
            <g transform={`translate(${48 + (flatness / 100) * 120}, 44)`} opacity="0.9">
              <rect x="0" y="16" width="54" height="5" rx="2.5" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.2" />
              <line x1="52" y1="18" x2="62" y2="8" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="60" y="3" width="24" height="8" rx="4" fill="#8C5A34" stroke="#57351B" strokeWidth="1.2" />
            </g>
          </svg>

          <div className="mt-1 flex items-center gap-2">
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cordon-navy text-lemon-300 font-bold">
              平整度 {flatness}%
            </span>
            <span
              className={`text-xs font-bold ${
                isFlatEnough ? 'text-emerald-700' : 'text-caramel-dark'
              }`}
            >
              {isFlatEnough ? '✦ 表面如絲緞般平整光滑' : '表面凹凸不平，出爐恐歪斜'}
            </span>
          </div>
        </div>

        {/* 右側：抹平調整滑桿與鋪紙開關 */}
        <div className="md:col-span-6 space-y-5">
          {/* 烘焙紙 Checkbox */}
          <button
            onClick={() => {
              sfx.playBeep(600, 0.05);
              setIsLined(!isLined);
            }}
            className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              isLined
                ? 'bg-parchment-100 border-lemon-400/80 text-cordon-navy'
                : 'bg-[#FDF3F0] border-[#E3B4A8] text-[#7A271E]'
            }`}
          >
            {isLined ? (
              <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <Square className="w-5 h-5 text-[#B94132] shrink-0" />
            )}
            <div className="text-xs">
              <div className="font-bold">
                {isLined ? '模具已鋪設抗沾烘焙紙 (Parchment Paper)' : '未鋪烘焙紙（將嚴重沾黏模具）'}
              </div>
              <div className="text-[10px] opacity-75">點擊可切換是否鋪紙</div>
            </div>
          </button>

          {/* 刮刀抹平滑桿 */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-cordon-navy">
              <span className="flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-caramel" />
                抹刀平整度微調 (Smoothing Spatula)
              </span>
              <span className="font-mono text-caramel-dark">{flatness}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={flatness}
              onChange={(e) => {
                sfx.playPour();
                setFlatness(parseInt(e.target.value));
              }}
              className="w-full patisserie-slider"
            />
            <div className="flex justify-between text-[10px] text-ink-500 font-mono">
              <span>凹凸不平 (20%)</span>
              <span className="text-emerald-700 font-bold">80%+ 為標準平整</span>
              <span>極致鏡面 (100%)</span>
            </div>
          </div>
        </div>
      </div>

      <ChefTipBox
        type={isFlatEnough ? 'science' : 'warning'}
        tip={
          isFlatEnough
            ? '藍帶主廚訣竅：麵糊入模後輕震兩下烤盤，震出大氣泡，並用曲柄抹刀輕輕將表面撫平，出爐後蛋糕體便能擁有均勻無暇的幾何平線。'
            : '警告：海綿麵糊具有一定稠度，若入爐前表面凹凸不平，烘烤膨脹時熱對流會偏向低窪處，導致一邊隆起一邊塌陷！'
        }
      />

      <div className="flex justify-end pt-1">
        <button
          onClick={() => {
            sfx.playSuccess();
            onComplete(isLined, flatness);
          }}
          className="px-7 py-3 rounded-full btn-patisserie-navy font-bold text-sm flex items-center gap-2"
        >
          <span>抹平完畢，送入烤箱</span>
          <ArrowRight className="w-4 h-4 text-lemon-300" />
        </button>
      </div>
    </div>
  );
};
