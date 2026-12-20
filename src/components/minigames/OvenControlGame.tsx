import React, { useState } from 'react';
import { ArrowRight, Flame, Clock, Power } from 'lucide-react';
import { ChefTipBox } from '../common/ChefTipBox';
import { StorybookCanvasFx } from '../illustrations/StorybookCanvasFx';
import { sfx } from '../../utils/soundEffects';

interface OvenControlGameProps {
  onComplete: (isPreheated: boolean, temp: number, minutes: number) => void;
}

export const OvenControlGame: React.FC<OvenControlGameProps> = ({ onComplete }) => {
  const [isPreheated, setIsPreheated] = useState<boolean>(true);
  const [temp, setTemp] = useState<number>(180);
  const [minutes, setMinutes] = useState<number>(28);

  const isTempIdeal = temp >= 175 && temp <= 185;
  const isTimeIdeal = minutes >= 25 && minutes <= 30;
  const steamIntensity = isPreheated ? Math.min(1, (temp - 140) / 80) : 0.15;

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="text-center space-y-1">
        <div className="font-french italic text-xs text-caramel tracking-wider">
          Étape 3-5 · Cuisson au Four Traditionnel
        </div>
        <h3 className="text-xl font-bold font-serif-tc text-cordon-navy">
          Step 3-5 烤箱預熱與火候溫控 (Oven Baking)
        </h3>
        <p className="text-xs text-ink-500">
          最後關鍵：設定烤箱預熱至 180°C，調節烘烤溫度（標準 180°C）與時間（標準 25~30 分鐘）。
        </p>
      </div>

      <div className="storybook-card rounded-3xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* 左側：巴黎復古普魯士藍＋黃銅烤箱視窗 + Canvas 熱氣波紋 */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-5 bg-cordon-navy rounded-3xl border-2 border-lemon-400/50 shadow-xl relative">
          {/* 頂部黃銅旋鈕裝飾 */}
          <div className="w-full flex items-center justify-between px-2 mb-3">
            <span className="font-french italic text-[11px] text-lemon-300 tracking-wider">
              Four Parisien
            </span>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-lemon-200 to-lemon-500 border border-parchment-50/40" />
              <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-lemon-200 to-lemon-500 border border-parchment-50/40" />
            </div>
          </div>

          {/* 烤箱門玻璃視窗 */}
          <div className="w-full max-w-[236px] h-44 rounded-2xl bg-[#111827] border-[3px] border-[#C9A24B] relative overflow-hidden flex items-center justify-center shadow-inner">
            {/* 上下電熱管發光 */}
            <div
              className={`absolute top-2.5 w-44 h-1.5 rounded-full transition-all duration-300 ${
                temp > 190
                  ? 'bg-[#E15241] shadow-[0_0_16px_#E15241]'
                  : isPreheated
                  ? 'bg-[#E59236] shadow-[0_0_12px_#E59236]'
                  : 'bg-slate-700'
              }`}
            />
            <div
              className={`absolute bottom-2.5 w-44 h-1.5 rounded-full transition-all duration-300 ${
                temp > 190
                  ? 'bg-[#E15241] shadow-[0_0_16px_#E15241]'
                  : isPreheated
                  ? 'bg-[#E59236] shadow-[0_0_12px_#E59236]'
                  : 'bg-slate-700'
              }`}
            />

            {/* 烤箱內暖光與手繪膨脹海綿蛋糕輪廓 */}
            <div
              className={`w-40 h-24 rounded-xl transition-all duration-500 flex items-end justify-center pb-2 relative ${
                isPreheated
                  ? temp > 195
                    ? 'bg-orange-950/80 border border-rose-400/40'
                    : 'bg-amber-400/15 border border-lemon-300/30 animate-ovenGlow'
                  : 'bg-slate-900/90 border border-slate-700/50'
              }`}
            >
              <svg viewBox="0 0 140 76" className="w-32 h-16 relative z-10" aria-hidden="true">
                {/* 烤盤托架 */}
                <line x1="12" y1="68" x2="128" y2="68" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
                {/* 烤模 */}
                <rect x="28" y="42" width="84" height="24" rx="4" fill="#57534E" stroke="#292524" strokeWidth="1.5" />
                {/* 隨溫度蓬起的蛋糕頂部 */}
                <path
                  d={`M 32 44 C 36 ${temp < 165 ? 36 : 16}, 104 ${temp < 165 ? 36 : 16}, 108 44 Z`}
                  fill={temp > 195 ? '#7C2D12' : '#E9B935'}
                  stroke={temp > 195 ? '#431407' : '#B47614'}
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            {/* Canvas 熱氣與爐火微光 */}
            <StorybookCanvasFx
              mode="oven-steam"
              active={isPreheated}
              intensity={steamIntensity}
              className="absolute inset-0 w-full h-full z-20"
            />

            {/* LCD 讀數 */}
            <div className="absolute top-2 left-3 text-[10px] font-mono text-lemon-300 z-30">
              {temp}°C · {minutes}m
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isPreheated ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'
              }`}
            />
            <span className="text-[11px] font-mono text-parchment-200">
              {isPreheated ? 'PREHEATED · 180°C READY' : 'NO PREHEAT (COLD OVEN)'}
            </span>
          </div>
        </div>

        {/* 右側：烤箱控制旋鈕與開關 */}
        <div className="md:col-span-7 space-y-5">
          {/* 預熱開關 */}
          <button
            onClick={() => {
              sfx.playBeep(isPreheated ? 400 : 900, 0.05);
              setIsPreheated(!isPreheated);
            }}
            className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              isPreheated
                ? 'bg-[#F4FAF6] border-[#C4DEC9] text-emerald-950'
                : 'bg-parchment-100 border-parchment-300 text-ink-700'
            }`}
          >
            <Power
              className={`w-5 h-5 shrink-0 ${
                isPreheated ? 'text-emerald-600' : 'text-ink-500'
              }`}
            />
            <div className="text-xs">
              <div className="font-bold">
                {isPreheated
                  ? '烤箱已提前預熱至 180°C (Preheated)'
                  : '未預熱（冷爐直接烘烤）'}
              </div>
              <div className="text-[10px] opacity-75">點擊切換預熱狀態</div>
            </div>
          </button>

          {/* 烘烤溫度調整 */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-bold text-cordon-navy">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-caramel" />
                烘烤溫度設定 (Temperature)
              </span>
              <span
                className={`font-mono text-sm font-bold ${
                  isTempIdeal ? 'text-emerald-700' : 'text-[#B94132]'
                }`}
              >
                {temp}°C {isTempIdeal ? '（標準黃金溫控）' : temp > 190 ? '（過熱危險）' : '（溫度過低）'}
              </span>
            </div>
            <input
              type="range"
              min="150"
              max="220"
              step="5"
              value={temp}
              onChange={(e) => {
                sfx.playBeep(parseInt(e.target.value) * 3, 0.02);
                setTemp(parseInt(e.target.value));
              }}
              className="w-full patisserie-slider"
            />
            <div className="flex justify-between text-[10px] text-ink-500 font-mono">
              <span>150°C</span>
              <span className="text-emerald-700 font-bold">180°C 標準</span>
              <span>220°C 焦化</span>
            </div>
          </div>

          {/* 烘烤時間設定 */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-bold text-cordon-navy">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-cordon-blue" />
                烘烤時間設定 (Bake Time)
              </span>
              <span
                className={`font-mono text-sm font-bold ${
                  isTimeIdeal ? 'text-emerald-700' : 'text-caramel-dark'
                }`}
              >
                {minutes} 分鐘 {isTimeIdeal ? '（理想時間）' : ''}
              </span>
            </div>
            <input
              type="range"
              min="15"
              max="45"
              step="1"
              value={minutes}
              onChange={(e) => {
                sfx.playBeep(parseInt(e.target.value) * 20, 0.02);
                setMinutes(parseInt(e.target.value));
              }}
              className="w-full patisserie-slider"
            />
            <div className="flex justify-between text-[10px] text-ink-500 font-mono">
              <span>15 分鐘</span>
              <span className="text-emerald-700 font-bold">25~30 分鐘 標準</span>
              <span>45 分鐘</span>
            </div>
          </div>
        </div>
      </div>

      <ChefTipBox
        type="science"
        tip="熱對流物理學：海綿蛋糕的膨脹來自麵糊內部微氣孔中的水分迅速受熱轉化為水蒸氣膨脹。預熱 180°C 能讓外層蛋白質及時凝固定型，支撐起蓬鬆高聳的雲朵結構！"
      />

      <div className="flex justify-end pt-1">
        <button
          onClick={() => {
            sfx.playOvenDing();
            onComplete(isPreheated, temp, minutes);
          }}
          className="px-8 py-3.5 rounded-full btn-patisserie-gold font-black text-sm flex items-center gap-2"
        >
          <span>送入烤箱烘烤！出爐揭曉結局</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
