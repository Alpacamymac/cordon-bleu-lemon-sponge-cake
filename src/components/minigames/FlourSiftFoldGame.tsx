import React, { useState } from 'react';
import { ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import { BowlVisualSvg } from '../illustrations/BowlVisualSvg';
import { StorybookCanvasFx } from '../illustrations/StorybookCanvasFx';
import { ChefTipBox } from '../common/ChefTipBox';
import { sfx } from '../../utils/soundEffects';

interface FlourSiftFoldGameProps {
  onComplete: (isSifted: boolean, foldCount: number) => void;
}

export const FlourSiftFoldGame: React.FC<FlourSiftFoldGameProps> = ({ onComplete }) => {
  const [siftProgress, setSiftProgress] = useState<number>(0);
  const [foldCount, setFoldCount] = useState<number>(0);
  const [isFolding, setIsFolding] = useState<boolean>(false);
  const [siftBurst, setSiftBurst] = useState<number>(0);
  const [foldBurst, setFoldBurst] = useState<number>(0);

  // 過篩動作
  const handleSift = () => {
    sfx.playSift();
    setSiftBurst((k) => k + 1);
    setSiftProgress((prev) => Math.min(100, prev + 25));
  };

  // J 字切拌動作
  const handleFold = () => {
    sfx.playPour();
    setIsFolding(true);
    setFoldBurst((k) => k + 1);
    setFoldCount((prev) => prev + 1);
    setTimeout(() => setIsFolding(false), 250);
  };

  const isSiftedComplete = siftProgress >= 100;
  const isOvermixed = foldCount > 24;
  const isIdealFolds = foldCount >= 10 && foldCount <= 18;

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="text-center space-y-1">
        <div className="font-french italic text-xs text-caramel tracking-wider">
          Étape 3-3 · Tamisage &amp; Macaronnage Délicat
        </div>
        <h3 className="text-xl font-bold font-serif-tc text-cordon-navy">
          Step 3-3 檸檬汁、過篩麵粉與 J 字切拌 (Sift &amp; Fold)
        </h3>
        <p className="text-xs text-ink-500">
          加入檸檬汁，並將低筋麵粉與泡打粉仔細過篩，採用法式刮刀輕柔「J 字切拌」，切忌過度攪拌導致出筋！
        </p>
      </div>

      <div className="storybook-card rounded-3xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* 左側：手繪陶瓷盆切拌與 Canvas 飄雪落粉視覺 */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-4 watercolor-frame rounded-2xl relative overflow-hidden">
          <div className="relative z-10">
            <BowlVisualSvg
              color="#F6E39C"
              isWhisking={isFolding}
              showFlourSift={siftProgress > 0 && siftProgress < 100}
              bubbleCount={Math.max(2, 8 - Math.floor(foldCount / 4))}
              hasZest={true}
            />
          </div>

          {/* 過篩細雪麵粉粒子層 */}
          <StorybookCanvasFx
            mode="flour-sift"
            active={siftProgress > 0 && siftProgress < 100}
            intensity={0.85}
            burstKey={siftBurst}
            className="absolute inset-0 w-full h-full z-20"
          />

          {/* 切拌絲滑氣泡粒子層 */}
          <StorybookCanvasFx
            mode="batter-swirl"
            active={false}
            intensity={0.5}
            burstKey={foldBurst}
            className="absolute inset-0 w-full h-full z-20"
          />

          <div className="mt-2 text-center text-xs space-y-1.5 relative z-30">
            <div className="font-bold text-cordon-navy">
              過篩狀態：{isSiftedComplete ? '✓ 已完全過篩細緻落粉' : `${siftProgress}%（請輕拍篩網）`}
            </div>
            <div
              className={`font-mono font-bold px-3 py-0.5 rounded-full inline-block border ${
                isOvermixed
                  ? 'bg-[#FDF3F0] text-[#A8382A] border-[#E3B4A8]'
                  : isIdealFolds
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-parchment-100 text-caramel-dark border-parchment-300'
              }`}
            >
              已切拌：{foldCount} 次 {isOvermixed && '· 嚴重過度攪拌！'}
              {isIdealFolds && ' ✦ 最佳均勻狀態'}
            </div>
          </div>
        </div>

        {/* 右側：過篩與切拌雙步驟操作 */}
        <div className="md:col-span-7 space-y-4">
          {/* Phase 1: 點擊過篩 */}
          <div className="space-y-2.5 p-4 bg-parchment-100/80 rounded-2xl border border-parchment-300">
            <div className="flex justify-between items-center text-xs font-bold text-cordon-navy">
              <span>1. 黃銅細網過篩粉類 (Sifting)</span>
              <span className="font-mono text-caramel-dark">{siftProgress}%</span>
            </div>
            <div className="w-full h-2.5 bg-parchment-200 rounded-full overflow-hidden border border-parchment-300/80">
              <div
                className="h-full bg-lemon-500 transition-all duration-200"
                style={{ width: `${siftProgress}%` }}
              />
            </div>
            <button
              onClick={handleSift}
              disabled={isSiftedComplete}
              className={`w-full py-2.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 border ${
                isSiftedComplete
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 cursor-default'
                  : 'bg-lemon-100 hover:bg-lemon-200 active:scale-95 text-cordon-navy border-lemon-400/70'
              }`}
            >
              <Sparkles className="w-4 h-4 text-lemon-500" />
              <span>{isSiftedComplete ? '已過篩完成 ✓' : '輕拍篩網落粉 (Tap Sifter)'}</span>
            </button>
          </div>

          {/* Phase 2: 刮刀切拌 (J-Fold) */}
          <div className="space-y-2.5 p-4 bg-parchment-100/80 rounded-2xl border border-parchment-300">
            <div className="flex justify-between items-center text-xs font-bold text-cordon-navy">
              <span>2. 法式刮刀切拌 (Gentle Folding)</span>
              <span className="text-[11px] text-ink-500">標準理想次數：12~16 次</span>
            </div>

            <button
              onClick={handleFold}
              className={`w-full py-3.5 rounded-full text-xs font-extrabold transition-all flex items-center justify-center gap-2 active:scale-95 ${
                isOvermixed
                  ? 'bg-[#B94132] hover:bg-[#9E3427] text-parchment-50 animate-pulse shadow-md'
                  : 'btn-patisserie-gold'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${isFolding ? 'animate-spin' : ''}`} />
              <span>進行一次 J 字切拌（點擊 +1 次）</span>
            </button>
          </div>
        </div>
      </div>

      <ChefTipBox
        type={isOvermixed ? 'warning' : 'science'}
        tip={
          isOvermixed
            ? '警告：切拌超過 24 次會使麵粉中的麵筋網絡過度緊繃，烘烤時麵糊將無法均勻向上延展，表面必定撕裂爆開！'
            : '藍帶切拌心法：右手持刮刀從盆中央垂直切入，沿著盆底劃「J」字型翻上來，左手同時將鋼盆逆時針轉動 60 度，均勻又防消泡。'
        }
      />

      <div className="flex justify-end pt-1">
        <button
          onClick={() => {
            sfx.playSuccess();
            onComplete(isSiftedComplete, foldCount);
          }}
          disabled={foldCount < 6}
          className="px-7 py-3 rounded-full btn-patisserie-navy disabled:opacity-40 font-bold text-sm flex items-center gap-2"
        >
          <span>拌合完成，倒入模具抹平</span>
          <ArrowRight className="w-4 h-4 text-lemon-300" />
        </button>
      </div>
    </div>
  );
};
