import React from 'react';
import { RotateCcw, CheckCircle2, AlertTriangle, XCircle, Sparkles, Award, HelpCircle } from 'lucide-react';
import { EndingId, EvaluationResult } from '../../types/game.types';
import { ENDINGS_CONFIG } from '../../constants/endingsData';
import { EndingIllustration } from '../illustrations/EndingIllustration';
import { sfx } from '../../utils/soundEffects';

interface ResultStageProps {
  evaluation: EvaluationResult;
  targetServings: number;
  onRestart: () => void;
  onSelectEndingPreview: (ending: EndingId) => void;
}

export const ResultStage: React.FC<ResultStageProps> = ({
  evaluation,
  targetServings,
  onRestart,
  onSelectEndingPreview,
}) => {
  const endingConfig = ENDINGS_CONFIG[evaluation.primaryEnding];

  const getStatusIcon = (status: 'perfect' | 'warning' | 'fail') => {
    switch (status) {
      case 'perfect':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />;
      case 'fail':
        return <XCircle className="w-4 h-4 text-[#B94132] shrink-0" />;
    }
  };

  const getStatusBadge = (status: 'perfect' | 'warning' | 'fail') => {
    switch (status) {
      case 'perfect':
        return (
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100/90 text-emerald-900 border border-emerald-200">
            完美工藝
          </span>
        );
      case 'warning':
        return (
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-lemon-100 text-caramel-dark border border-lemon-300">
            稍有偏差
          </span>
        );
      case 'fail':
        return (
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#F8DFD8] text-[#8F2E22] border border-[#E3B4A8]">
            科學失誤
          </span>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn py-1">
      {/* 藍帶主廚評鑑證書 × 裱框水彩結局卡片 */}
      <div className="storybook-card rounded-3xl p-6 md:p-8 overflow-hidden relative">
        <div className="flex flex-col md:flex-row items-center gap-7 justify-between">
          {/* 左側：評鑑文案與主廚語錄 */}
          <div className="space-y-3.5 flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold wax-seal text-lemon-300">
                {endingConfig.badge}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-lemon-100 text-caramel-dark border border-lemon-300">
                {endingConfig.tag}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-ink-500 bg-parchment-100 border border-parchment-300">
                目標人數：{targetServings} 人份
              </span>
            </div>

            <div>
              <div className="font-french italic text-xs text-caramel tracking-wider mb-0.5">
                Diplôme de Pâtisserie · Résultat de Cuisson
              </div>
              <h2 className="text-2xl md:text-3xl font-black font-serif-tc text-cordon-navy tracking-tight">
                {endingConfig.title}
              </h2>
            </div>

            <p className="text-xs md:text-sm font-semibold text-caramel-dark">
              {endingConfig.subtitle}
            </p>

            <p className="text-xs md:text-sm text-ink-700 leading-relaxed max-w-xl">
              {endingConfig.description}
            </p>

            {/* 主廚手寫評語卡 */}
            <div className="p-3.5 rounded-2xl bg-parchment-100/90 border border-parchment-300 text-xs italic text-cordon-navy font-serif-tc relative">
              <span className="font-french not-italic text-lemon-500 font-bold mr-1">“</span>
              {endingConfig.chefQuote}
            </div>
          </div>

          {/* 右側：裱框法式水彩結局畫作 + Canvas 氛圍特效 */}
          <div className="shrink-0 flex flex-col items-center justify-center">
            <EndingIllustration
              ending={evaluation.primaryEnding}
              className="w-64 h-64 sm:w-72 sm:h-72"
            />
          </div>
        </div>

        {/* 重新挑戰與操作按鈕 */}
        <div className="mt-6 pt-4 border-t border-parchment-300/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-ink-500 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-lemon-500" />
            <span>下滑查閱全步驟藍帶主廚科學診斷報告</span>
          </div>

          <button
            onClick={() => {
              sfx.playSuccess();
              onRestart();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full btn-patisserie-navy font-bold text-xs flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5 text-lemon-300" />
            <span>重新挑戰烘焙</span>
          </button>
        </div>
      </div>

      {/* 全步驟藍帶主廚科學診斷報告卡片 */}
      <div className="storybook-card rounded-3xl p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-parchment-300/90">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full wax-seal text-lemon-300 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold font-serif-tc text-cordon-navy">
                全步驟藍帶科學診斷報告
              </h3>
              <p className="text-[11px] font-french italic text-ink-500">
                Rapport Scientifique du Chef · 逐一步驟解析物理化學反應與操作細節
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-cordon-navy bg-parchment-100 border border-parchment-300 px-3 py-1 rounded-full">
            共 {evaluation.diagnostics.length} 項指標評估
          </span>
        </div>

        {/* 診斷項目列表 */}
        <div className="space-y-3">
          {evaluation.diagnostics.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-colors flex items-start gap-3 ${
                item.status === 'perfect'
                  ? 'bg-[#F4FAF6] border-[#C4DEC9]'
                  : item.status === 'warning'
                  ? 'bg-parchment-100/90 border-lemon-300/80'
                  : 'bg-[#FDF4F2] border-[#E5B8AE]'
              }`}
            >
              <div className="mt-0.5">{getStatusIcon(item.status)}</div>

              <div className="flex-1 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold font-serif-tc text-cordon-navy">{item.stepTitle}</div>
                  <div>{getStatusBadge(item.status)}</div>
                </div>

                <div className="font-medium text-ink-700">{item.summary}</div>

                <div className="text-[11px] text-ink-700 bg-parchment-50/90 p-2.5 rounded-xl border border-parchment-300/70 leading-relaxed">
                  <span className="font-bold text-cordon-navy">藍帶烘焙原理：</span>
                  <span>{item.scienceExplanation}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部 Demo 結局快速預覽列（期末發表專用） */}
      <div className="bg-cordon-navy text-parchment-50 rounded-3xl p-5 shadow-lg border border-lemon-400/35 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-lemon-300">
            <HelpCircle className="w-4 h-4" />
            <span>期末發表專用：快速切換預覽其他 5 種結局</span>
          </div>
          <span className="text-[10px] text-parchment-300/70">點擊即時更換展示</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {(
            [
              { id: 'perfect', label: '👑 完美蛋糕' },
              { id: 'piggy', label: '🐷 吃成豬豬' },
              { id: 'cracked', label: '💥 表面裂開' },
              { id: 'darkEdges', label: '🔥 邊緣焦黑' },
              { id: 'denseDry', label: '🧱 組織乾硬' },
              { id: 'uneven', label: '📐 形狀歪斜' },
            ] as const
          ).map((e) => (
            <button
              key={e.id}
              onClick={() => {
                if (e.id === 'piggy') sfx.playPiggy();
                else if (e.id === 'perfect') sfx.playSuccess();
                else sfx.playFail();
                onSelectEndingPreview(e.id);
              }}
              className={`p-2 rounded-xl text-center text-xs font-bold transition-all border ${
                evaluation.primaryEnding === e.id
                  ? 'bg-lemon-400 text-cordon-navy border-parchment-50 shadow-md'
                  : 'bg-cordon-dark/80 text-parchment-200 border-white/10 hover:bg-cordon-blue/70'
              }`}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
