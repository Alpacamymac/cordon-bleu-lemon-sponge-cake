import React, { useState } from 'react';
import { IngredientId } from '../../types/game.types';
import { INGREDIENTS_CONFIG } from '../../constants/recipeData';

interface IngredientIllustrationProps {
  id: IngredientId;
  className?: string;
  alt?: string;
}

const WatercolorLemonZestSvg: React.FC<{ className?: string; label: string }> = ({
  className = 'w-14 h-14',
  label,
}) => (
  <svg
    viewBox="0 0 160 160"
    className={`select-none pointer-events-none ${className}`}
    role="img"
    aria-label={label}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <filter id="zestWc" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
      </filter>
      <radialGradient id="lemonBodyWc" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#FFF7B2" />
        <stop offset="48%" stopColor="#F4D348" />
        <stop offset="88%" stopColor="#DEB024" />
        <stop offset="100%" stopColor="#C49118" />
      </radialGradient>
      <linearGradient id="leafWc" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8DB85C" />
        <stop offset="100%" stopColor="#4F7A38" />
      </linearGradient>
      <radialGradient id="zestShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#9A7E56" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#9A7E56" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* 柔和水彩底影 */}
    <ellipse cx="82" cy="128" rx="56" ry="12" fill="url(#zestShadow)" />

    {/* 兩片手繪水彩檸檬葉 */}
    <g filter="url(#zestWc)">
      <path
        d="M 88 52 C 102 28, 134 26, 136 46 C 122 58, 102 60, 88 52 Z"
        fill="url(#leafWc)"
        stroke="#5E4631"
        strokeWidth="1.6"
      />
      <path d="M 92 50 Q 112 43 130 44" fill="none" stroke="#3E5F2C" strokeWidth="1.1" opacity="0.7" />
      <path
        d="M 80 48 C 72 28, 92 18, 104 34 C 98 46, 88 50, 80 48 Z"
        fill="#7EA94E"
        stroke="#5E4631"
        strokeWidth="1.4"
        opacity="0.92"
      />
    </g>

    {/* 陽光鮮黃手繪檸檬本體 */}
    <g filter="url(#zestWc)" transform="rotate(-14 68 80)">
      <path
        d="M 24 80 C 26 54, 48 44, 68 44 C 88 44, 108 55, 112 78 C 115 80, 116 83, 111 85 C 104 106, 86 116, 66 116 C 46 116, 28 104, 24 85 C 19 83, 19 80, 24 80 Z"
        fill="url(#lemonBodyWc)"
        stroke="#6E5236"
        strokeWidth="1.8"
      />
      {/* 水彩留白高光 */}
      <ellipse cx="56" cy="64" rx="18" ry="7" fill="#FFFDF7" opacity="0.45" transform="rotate(-12 56 64)" />
      {/* 細微檸檬表皮油囊點 */}
      <g fill="#B38314" opacity="0.45">
        <circle cx="44" cy="86" r="1.1" />
        <circle cx="52" cy="94" r="1.2" />
        <circle cx="64" cy="98" r="1.1" />
        <circle cx="78" cy="92" r="1.2" />
        <circle cx="88" cy="84" r="1.1" />
        <circle cx="72" cy="76" r="1" />
      </g>
    </g>

    {/* 細緻黃綠檸檬皮屑小山 */}
    <g filter="url(#zestWc)">
      <ellipse cx="108" cy="116" rx="28" ry="12" fill="#F8E79B" opacity="0.7" />
      <g strokeLinecap="round" fill="none">
        <path d="M 88 118 Q 95 109 102 115" stroke="#D9A720" strokeWidth="2.4" />
        <path d="M 96 112 Q 104 104 111 112" stroke="#8EB13A" strokeWidth="2.2" />
        <path d="M 104 118 Q 112 108 120 116" stroke="#E5B935" strokeWidth="2.4" />
        <path d="M 112 111 Q 120 105 127 114" stroke="#7FA331" strokeWidth="2.1" />
        <path d="M 92 122 Q 102 116 112 122" stroke="#C9961A" strokeWidth="2.1" />
        <path d="M 108 123 Q 117 116 126 121" stroke="#EBC547" strokeWidth="2.2" />
        <path d="M 100 107 Q 108 100 115 106" stroke="#F0CC4D" strokeWidth="2" />
      </g>
    </g>

    {/* 復古不鏽鋼小刨絲刀 */}
    <g transform="translate(88 128) rotate(-8)">
      <rect x="0" y="-4" width="34" height="7" rx="3" fill="#CBD5E1" stroke="#645340" strokeWidth="1.2" />
      <rect x="33" y="-5" width="22" height="9" rx="4" fill="#9A6B43" stroke="#5E4025" strokeWidth="1.2" />
      <circle cx="8" cy="-0.5" r="1" fill="#64748B" />
      <circle cx="15" cy="-0.5" r="1" fill="#64748B" />
      <circle cx="22" cy="-0.5" r="1" fill="#64748B" />
    </g>
  </svg>
);

export const IngredientIllustration: React.FC<IngredientIllustrationProps> = ({
  id,
  className = 'w-14 h-14',
  alt,
}) => {
  const [failed, setFailed] = useState(false);
  const config = INGREDIENTS_CONFIG[id];

  // 碎檸檬皮使用同畫風手繪水彩濾鏡 SVG
  if (id === 'lemonZest') {
    return <WatercolorLemonZestSvg className={className} label={alt || `${config.name}水彩插圖`} />;
  }

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center text-3xl select-none ${className}`}
        aria-label={alt || config.name}
      >
        {config.icon}
      </div>
    );
  }

  return (
    <img
      src={`./assets/images/ingredient-${id}.webp`}
      alt={alt || `${config.name}水彩插圖`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-contain watercolor-art select-none pointer-events-none ${className}`}
    />
  );
};
