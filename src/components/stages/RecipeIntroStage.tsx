import React, { useState } from 'react';
import { ChefHat, Users, ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import {
  FOUR_CHEF_SECRETS,
  INGREDIENTS_CONFIG,
  INGREDIENT_ORDER,
  STANDARD_RECIPE_SERVINGS,
} from '../../constants/recipeData';
import { IngredientIllustration } from '../illustrations/IngredientIllustration';
import { StorybookCanvasFx } from '../illustrations/StorybookCanvasFx';
import { sfx } from '../../utils/soundEffects';

interface RecipeIntroStageProps {
  targetServings: number;
  onSelectServings: (servings: number) => void;
  onStartGame: () => void;
}

export const RecipeIntroStage: React.FC<RecipeIntroStageProps> = ({
  targetServings,
  onSelectServings,
  onStartGame,
}) => {
  const servingOptions = [1, 2, 5, 10];
  const [heroFailed, setHeroFailed] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn py-1">
      {/* 精裝食譜書扉頁主視覺 */}
      <div className="storybook-card rounded-3xl p-6 md:p-8 overflow-hidden relative">
        {/* 柔和背景水彩光暈 */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-lemon-200/45 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-64 h-64 bg-parchment-300/50 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* 左側：法式主廚扉頁文案 */}
          <div className="md:col-span-7 space-y-3.5 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cordon-navy text-lemon-300 text-[11px] font-semibold tracking-wider border border-lemon-400/40 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-lemon-300" />
              <span className="font-french italic text-xs">Le Cordon Bleu Paris</span>
              <span className="opacity-50">·</span>
              <span>法式烘焙工坊</span>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black font-serif-tc text-cordon-navy tracking-tight leading-snug">
                法式經典檸檬海綿蛋糕挑戰
              </h1>
              <p className="font-french italic text-sm md:text-base text-caramel tracking-wide">
                Génoise au Citron · L&apos;Art de la Pâtisserie Française
              </p>
            </div>

            <div className="w-16 h-[1.5px] bg-gradient-to-r from-lemon-500 to-transparent mx-auto md:mx-0" />

            <p className="text-xs md:text-sm text-ink-700 max-w-xl leading-relaxed">
              歡迎翻開藍帶主廚的甜點食譜筆記！法式海綿蛋糕（Génoise）以全蛋隔溫水打發的蓬鬆微氣室結構聞名。
              請細讀下方標準食譜與主廚工藝原則，選定今日想製作的份數，踏入溫馨的巴黎烘焙工作台。
            </p>
          </div>

          {/* 右側：裱框法式水彩主視覺插圖 */}
          <div className="md:col-span-5 flex justify-center">
            <div className="watercolor-frame rounded-2xl p-3 w-56 h-56 sm:w-64 sm:h-64 relative overflow-hidden flex items-center justify-center">
              <span className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-lemon-500/60" />
              <span className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-lemon-500/60" />
              <span className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-lemon-500/60" />
              <span className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-lemon-500/60" />

              {heroFailed ? (
                <div className="text-6xl animate-floatSlow">🍋</div>
              ) : (
                <img
                  src="./assets/images/hero-lemon-cake.webp"
                  alt="法式水彩檸檬海綿蛋糕主視覺"
                  onError={() => setHeroFailed(true)}
                  className="w-full h-full object-contain watercolor-art animate-floatSlow relative z-10"
                />
              )}
              <StorybookCanvasFx
                mode="celebration-gold"
                active={true}
                intensity={0.35}
                className="absolute inset-0 w-full h-full z-20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 核心工作台：10 人份標準食譜水彩圖鑑卡片 */}
      <div className="storybook-card rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-parchment-300/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full wax-seal flex items-center justify-center text-lemon-300 shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif-tc text-cordon-navy">
                主廚標準食譜配方（{STANDARD_RECIPE_SERVINGS} 人份）
              </h2>
              <p className="text-xs font-french italic text-ink-500">
                Ingrédients Standards pour 10 Portions
              </p>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-parchment-100 text-caramel-dark font-bold border border-parchment-300">
            基準：{STANDARD_RECIPE_SERVINGS} 人份
          </span>
        </div>

        {/* 7 項食材手繪水彩圖鑑網格 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {INGREDIENT_ORDER.map((id) => {
            const item = INGREDIENTS_CONFIG[id];
            return (
              <div
                key={id}
                className="p-3 rounded-2xl bg-parchment-50 border border-parchment-300/90 hover:border-lemon-500 hover:shadow-md transition-all flex flex-col items-center text-center justify-between group"
              >
                <div className="w-16 h-16 rounded-xl bg-parchment-100/70 flex items-center justify-center p-1 mb-2 group-hover:scale-105 transition-transform">
                  <IngredientIllustration id={id} className="w-14 h-14" />
                </div>
                <div className="w-full space-y-0.5">
                  <div className="text-xs font-bold text-cordon-navy font-serif-tc">{item.name}</div>
                  <div className="text-[10px] font-french italic text-ink-500 truncate">{item.nameEn}</div>
                  <div className="pt-1 text-base font-extrabold text-caramel-dark font-mono">
                    {item.baseAmount}
                    <span className="text-xs font-normal text-ink-500 ml-0.5">{item.unit}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 烘焙四大完美秘訣（書頁備註欄） */}
        <div className="bg-parchment-100/90 rounded-2xl p-4 border border-parchment-300/90">
          <h3 className="text-xs font-bold font-serif-tc tracking-wider text-cordon-navy mb-2.5 flex items-center gap-1.5">
            <ChefHat className="w-4 h-4 text-caramel" />
            <span>主廚烘焙工藝原則</span>
            <span className="font-french italic font-normal text-ink-500 ml-1">
              Les Quatre Secrets
            </span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-ink-700">
            {FOUR_CHEF_SECRETS.map((secret, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <span className="text-lemon-500 font-bold shrink-0">✦</span>
                <span className="leading-relaxed">
                  <strong className="text-cordon-navy">{secret.title}：</strong>
                  {secret.desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 設定目標人數與進入按鈕（自然設定，保留探索樂趣，不劇透換算陷阱） */}
        <div className="pt-4 border-t border-parchment-300/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-1.5 text-xs font-bold text-cordon-navy whitespace-nowrap">
              <Users className="w-4 h-4 text-cordon-blue" />
              <span>你想製作幾人份？</span>
            </div>
            <div className="flex items-center gap-1.5 bg-parchment-100 p-1 rounded-full border border-parchment-300 w-full sm:w-auto justify-center">
              {servingOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    sfx.playBeep(480 + opt * 30, 0.05);
                    onSelectServings(opt);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    targetServings === opt
                      ? 'bg-cordon-navy text-lemon-300 shadow-sm'
                      : 'text-ink-700 hover:text-cordon-navy hover:bg-parchment-50'
                  }`}
                >
                  {opt} 人份
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              sfx.playSuccess();
              onStartGame();
            }}
            className="w-full sm:w-auto px-7 py-3 rounded-full btn-patisserie-gold font-extrabold text-sm flex items-center justify-center gap-2"
          >
            <span>進入烘焙工作台</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
