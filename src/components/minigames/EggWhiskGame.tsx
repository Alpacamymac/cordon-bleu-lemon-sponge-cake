import React, { useState } from 'react';
import { ArrowRight, Thermometer, Sparkles } from 'lucide-react';
import { BowlVisualSvg } from '../illustrations/BowlVisualSvg';
import { StorybookCanvasFx } from '../illustrations/StorybookCanvasFx';
import { ChefTipBox } from '../common/ChefTipBox';
import { sfx } from '../../utils/soundEffects';

interface EggWhiskGameProps {
  onComplete: (progress: number, heatRate: 'slow' | 'ideal' | 'too_fast') => void;
}

export const EggWhiskGame: React.FC<EggWhiskGameProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState<number>(0);
  const [heatRate, setHeatRate] = useState<'slow' | 'ideal' | 'too_fast'>('ideal');
  const [isWhisking, setIsWhisking] = useState<boolean>(false);
  const [burstKey, setBurstKey] = useState<number>(0);

  const handleWhiskClick = () => {
    sfx.playWhisk();
    setIsWhisking(true);
    setBurstKey((k) => k + 1);
    setProgress((prev) => Math.min(100, prev + 12));
    setTimeout(() => setIsWhisking(false), 220);
  };

  const isRibbonStage = progress >= 85;

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="text-center space-y-1">
        <div className="font-french italic text-xs text-caramel tracking-wider">
          Étape 3-2 · Sabayon &amp; Ruban d&apos;Œufs Entiers
        </div>
        <h3 className="text-xl font-bold font-serif-tc text-cordon-navy">
          Step 3-2 隔溫水全蛋打發 (Whisking Whole Eggs)
        </h3>
        <p className="text-xs text-ink-500">
          將全蛋、細砂糖與檸檬皮屑混合，隔溫水打發至顏色變淺、柔軟細緻的「緞帶紋路狀（Ribbon Stage）」。
        </p>
      </div>

      <div className="storybook-card rounded-3xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* 左側：手繪陶瓷盆打發視覺 + Canvas 奶油漩渦微氣泡 */}
        <div className="md:col-span-6 flex flex-col items-center justify-center p-4 watercolor-frame rounded-2xl relative overflow-hidden">
          <div className="relative z-10">
            <BowlVisualSvg
              color={progress < 40 ? '#E9C44C' : progress < 75 ? '#F5DF89' : '#FBF3CC'}
              isWhisking={isWhisking}
              bubbleCount={Math.floor(progress / 10)}
              hasZest={true}
            />
          </div>
          <StorybookCanvasFx
            mode="batter-swirl"
            active={progress > 0}
            intensity={Math.max(0.25, progress / 100)}
            burstKey={burstKey}
            className="absolute inset-0 w-full h-full z-20"
          />
          <div className="mt-2 text-center relative z-30">
            <span
              className={`text-xs font-bold px-3.5 py-1 rounded-full border ${
                isRibbonStage
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-parchment-100 text-caramel-dark border-parchment-300'
              }`}
            >
              {isRibbonStage
                ? '✦ 完美緞帶狀！滴落紋路維持 3 秒不消失'
                : `打發進度：${progress}%（繼續點擊攪打）`}
            </span>
          </div>
        </div>

        {/* 右側：打發互動與升溫速度控制 */}
        <div className="md:col-span-6 space-y-5">
          {/* 打發進度條 */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-cordon-navy">
              <span>全蛋打發蓬鬆度 (Aeration)</span>
              <span className="font-mono text-caramel-dark">{progress}%</span>
            </div>
            <div className="w-full h-3.5 bg-parchment-200 rounded-full overflow-hidden border border-parchment-300">
              <div
                className="h-full bg-gradient-to-r from-lemon-400 to-lemon-500 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* 打發點擊按鈕 */}
          <button
            onClick={handleWhiskClick}
            className="w-full py-4 rounded-2xl btn-patisserie-gold font-extrabold text-sm flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>高速打發全蛋！（連續點擊攪打）</span>
          </button>

          {/* 溫水浴加熱速度選擇器 */}
          <div className="space-y-2 pt-2 border-t border-parchment-300/80">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cordon-navy flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-caramel" />
                溫水浴升溫控制 (Heating Rate)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'slow', label: '慢速微溫', desc: '升溫過慢' },
                  { id: 'ideal', label: '均勻溫熱 (38~40°C)', desc: '藍帶標準溫控' },
                  { id: 'too_fast', label: '猛火急速升溫', desc: '熱水過燙易熟化' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => {
                    sfx.playBeep(mode.id === 'ideal' ? 800 : 400, 0.05);
                    setHeatRate(mode.id);
                  }}
                  className={`p-2.5 rounded-xl text-left border transition-all text-xs ${
                    heatRate === mode.id
                      ? 'bg-cordon-navy text-lemon-200 border-cordon-navy shadow-sm'
                      : 'bg-parchment-50 text-ink-700 border-parchment-300 hover:bg-parchment-100'
                  }`}
                >
                  <div className="font-bold">{mode.label}</div>
                  <div className="text-[10px] opacity-75 mt-0.5">{mode.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ChefTipBox
        type={heatRate === 'too_fast' ? 'warning' : 'science'}
        tip={
          heatRate === 'too_fast'
            ? '警告：若升溫過快（水溫超過 50°C），蛋液中的蛋白質會迅速變性熟化成蛋花，失去包裹微氣室的彈性，出爐後蛋糕將會又乾又硬！'
            : '科學小常識：全蛋表面張力隨溫度升高而降低，在人體體溫（約 38~40°C）時最容易包覆空氣形成細緻堅韌的乳霜泡沫。'
        }
      />

      <div className="flex justify-end pt-1">
        <button
          onClick={() => {
            sfx.playSuccess();
            onComplete(progress, heatRate);
          }}
          disabled={progress < 60}
          className="px-7 py-3 rounded-full btn-patisserie-navy disabled:opacity-40 font-bold text-sm flex items-center gap-2"
        >
          <span>{progress >= 85 ? '打發完成，進入過篩與切拌' : '打發程度稍不足，繼續進行'}</span>
          <ArrowRight className="w-4 h-4 text-lemon-300" />
        </button>
      </div>
    </div>
  );
};
