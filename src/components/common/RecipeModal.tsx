import React from 'react';
import { X, Award, Sparkles, BookOpen } from 'lucide-react';
import {
  FOUR_CHEF_SECRETS,
  INGREDIENTS_CONFIG,
  INGREDIENT_ORDER,
  STANDARD_RECIPE_SERVINGS,
} from '../../constants/recipeData';
import { IngredientIllustration } from '../illustrations/IngredientIllustration';
import { sfx } from '../../utils/soundEffects';

interface RecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cordon-navy/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl storybook-card rounded-3xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-cordon-navy via-cordon-dark to-cordon-navy text-parchment-50 px-6 py-4 flex items-center justify-between border-b border-lemon-400/35">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full wax-seal flex items-center justify-center text-lemon-300 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-french italic text-lemon-300 tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Le Cordon Bleu · Carnet de Recettes</span>
              </div>
              <h2 className="text-lg font-bold font-serif-tc text-parchment-50">
                藍帶檸檬海綿蛋糕（{STANDARD_RECIPE_SERVINGS} 人份標準配方）
              </h2>
            </div>
          </div>
          <button
            onClick={() => {
              sfx.playBeep(450, 0.05);
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-parchment-100 flex items-center justify-center transition-colors border border-white/15"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-ink-900">
          {/* 原版食材清單卡片 */}
          <div>
            <h3 className="text-xs font-bold text-cordon-navy tracking-wider mb-3 flex items-center gap-2">
              <span className="text-lemon-500">✦</span>
              <span>標準 10 人份原料基準清單</span>
              <span className="font-french italic font-normal text-ink-500">
                Standard Ingredients for 10
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {INGREDIENT_ORDER.map((id) => {
                const item = INGREDIENTS_CONFIG[id];
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between p-2.5 rounded-2xl bg-parchment-50 border border-parchment-300 hover:border-lemon-500/70 transition-colors shadow-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-xl bg-parchment-100/80 border border-parchment-200 flex items-center justify-center p-1 shrink-0">
                        <IngredientIllustration id={id} className="w-9 h-9" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-ink-900 font-serif-tc">{item.name}</div>
                        <div className="text-[11px] font-french italic text-ink-500">{item.nameEn}</div>
                      </div>
                    </div>
                    <div className="text-right pr-1">
                      <span className="text-base font-extrabold text-caramel-dark font-mono">
                        {item.baseAmount}
                      </span>
                      <span className="text-xs text-ink-500 ml-0.5">{item.unit}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 藍帶主廚 4 大完美秘訣 */}
          <div className="bg-parchment-100/90 border border-parchment-300 rounded-2xl p-4 relative">
            <h4 className="text-sm font-bold font-serif-tc text-cordon-navy flex items-center gap-1.5 mb-2.5">
              <Sparkles className="w-4 h-4 text-lemon-500" />
              藍帶烘焙科學：四大完美海綿蛋糕秘訣
            </h4>
            <div className="space-y-2 text-xs text-ink-700 leading-relaxed">
              {FOUR_CHEF_SECRETS.map((secret, i) => (
                <div key={i} className="flex gap-2">
                  <span className="font-serif-tc font-bold text-caramel shrink-0">0{i + 1}.</span>
                  <div>
                    <span className="font-bold text-cordon-navy">{secret.title}：</span>
                    <span>{secret.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-parchment-100/80 border-t border-parchment-300 flex justify-end">
          <button
            onClick={() => {
              sfx.playBeep(450, 0.05);
              onClose();
            }}
            className="px-6 py-2 rounded-full btn-patisserie-navy font-semibold text-xs tracking-wide"
          >
            我記住了，合上手冊
          </button>
        </div>
      </div>
    </div>
  );
};
