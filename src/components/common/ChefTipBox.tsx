import React from 'react';
import { Feather, Sparkles, AlertTriangle } from 'lucide-react';

interface ChefTipBoxProps {
  tip: string;
  title?: string;
  type?: 'info' | 'warning' | 'science';
}

export const ChefTipBox: React.FC<ChefTipBoxProps> = ({
  tip,
  title = '藍帶主廚科學筆記',
  type = 'info',
}) => {
  const getStyles = () => {
    switch (type) {
      case 'warning':
        return {
          wrap: 'bg-[#FDF3F0] border-[#E3B4A8] text-[#6E261E]',
          accent: 'bg-[#B94132]',
          iconWrap: 'bg-[#F8DFD8] text-[#A8382A] border-[#E3B4A8]',
          icon: <AlertTriangle className="w-4 h-4" />,
        };
      case 'science':
        return {
          wrap: 'bg-[#F3F6FA] border-[#C5D2E3] text-cordon-navy',
          accent: 'bg-cordon-blue',
          iconWrap: 'bg-[#E5EDF7] text-cordon-blue border-[#C5D2E3]',
          icon: <Sparkles className="w-4 h-4" />,
        };
      case 'info':
      default:
        return {
          wrap: 'bg-parchment-100/90 border-parchment-300 text-ink-900',
          accent: 'bg-lemon-500',
          iconWrap: 'bg-lemon-100 text-caramel-dark border-lemon-300',
          icon: <Feather className="w-4 h-4" />,
        };
    }
  };

  const current = getStyles();

  return (
    <div
      className={`relative rounded-2xl border px-4 py-3.5 transition-all flex items-start gap-3 overflow-hidden shadow-xs ${current.wrap}`}
    >
      <span className={`absolute left-0 top-0 bottom-0 w-1 ${current.accent}`} />
      <div
        className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center mt-0.5 ${current.iconWrap}`}
      >
        {current.icon}
      </div>
      <div className="text-xs space-y-1">
        <div className="font-bold font-serif-tc tracking-wide flex items-center gap-2">
          <span>{title}</span>
          <span className="font-french italic font-normal text-[11px] opacity-65">
            Note du Chef
          </span>
        </div>
        <p className="leading-relaxed opacity-90">{tip}</p>
      </div>
    </div>
  );
};
