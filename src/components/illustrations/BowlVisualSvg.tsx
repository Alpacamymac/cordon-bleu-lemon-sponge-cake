import React from 'react';

interface BowlVisualSvgProps {
  color?: string; // 麵糊顏色 (如 '#F6E39C', '#EED06B')
  isWhisking?: boolean;
  showFlourSift?: boolean;
  bubbleCount?: number;
  className?: string;
  hasZest?: boolean;
}

export const BowlVisualSvg: React.FC<BowlVisualSvgProps> = ({
  color = '#F6E39C',
  isWhisking = false,
  showFlourSift = false,
  bubbleCount = 5,
  className = 'w-60 h-48',
  hasZest = true,
}) => {
  return (
    <svg viewBox="0 0 260 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* 細微手繪水彩墨線濾鏡 */}
        <filter id="handDrawnEdge" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" />
        </filter>

        {/* 法式溫潤陶瓷／手繪奶油白攪拌盆漸層 */}
        <linearGradient id="ceramicBowl" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D7C8AE" />
          <stop offset="22%" stopColor="#F5EFE2" />
          <stop offset="52%" stopColor="#FFFDF9" />
          <stop offset="78%" stopColor="#EAE0CB" />
          <stop offset="100%" stopColor="#BCA889" />
        </linearGradient>

        {/* 藍帶深藍釉線裝飾 */}
        <linearGradient id="navyStripe" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#14213D" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#264673" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#14213D" stopOpacity="0.85" />
        </linearGradient>

        {/* 麵糊絲滑光澤漸層 */}
        <radialGradient id="batterGrad" cx="46%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.7" />
          <stop offset="45%" stopColor={color} />
          <stop offset="100%" stopColor="#D4A028" stopOpacity="0.88" />
        </radialGradient>

        {/* 柔和水彩底影 */}
        <radialGradient id="bowlShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7C5E3B" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7C5E3B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 水彩底影 */}
      <ellipse cx="130" cy="180" rx="94" ry="13" fill="url(#bowlShadow)" />

      {/* 過篩用復古黃銅篩網 (落粉時顯示) */}
      {showFlourSift && (
        <g opacity="0.95" filter="url(#handDrawnEdge)">
          <line x1="205" y1="32" x2="246" y2="24" stroke="#8C5B2B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="130" cy="36" rx="72" ry="12" fill="#E8D7B4" stroke="#7C5528" strokeWidth="2" />
          <ellipse cx="130" cy="38" rx="64" ry="9" fill="#FFFDF7" opacity="0.85" stroke="#B69560" strokeWidth="1" strokeDasharray="3 2" />
        </g>
      )}

      {/* 法式手作陶瓷打蛋盆主體 */}
      <g filter="url(#handDrawnEdge)">
        <path
          d="M 32 70 C 32 168, 228 168, 228 70 Z"
          fill="url(#ceramicBowl)"
          stroke="#6E5840"
          strokeWidth="2"
        />
        {/* 盆身法式藍帶雙條釉色 */}
        <path
          d="M 41 102 Q 130 122 219 102"
          fill="none"
          stroke="url(#navyStripe)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 47 114 Q 130 132 213 114"
          fill="none"
          stroke="#D4A537"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* 盆底小底座 */}
        <path
          d="M 86 164 Q 130 176 174 164"
          fill="none"
          stroke="#6E5840"
          strokeWidth="2"
        />

        {/* 盆口卷邊 */}
        <ellipse cx="130" cy="70" rx="98" ry="18" fill="#F6F0E3" stroke="#6E5840" strokeWidth="2" />
        <ellipse cx="130" cy="72" rx="90" ry="14" fill="#B5A184" opacity="0.28" />
      </g>

      {/* 盆內細緻鵝黃麵糊 */}
      <ellipse
        cx="130"
        cy="82"
        rx="82"
        ry="19"
        fill="url(#batterGrad)"
        className={isWhisking ? 'animate-pulse' : ''}
      />

      {/* 麵糊絲綢緞帶紋路 */}
      <g className={isWhisking ? 'animate-spin origin-[130px_82px]' : ''}>
        <path
          d="M 96 82 Q 130 71 164 82 Q 130 92 96 82"
          fill="none"
          stroke="#FFFDF7"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity={isWhisking ? '0.85' : '0.45'}
        />
        <path
          d="M 110 82 Q 130 76 150 82"
          fill="none"
          stroke="#E5B940"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* 檸檬碎皮黃綠細點 */}
      {hasZest && (
        <g opacity="0.9">
          <ellipse cx="90" cy="79" rx="2.2" ry="1.2" fill="#7CA33C" transform="rotate(-20 90 79)" />
          <ellipse cx="116" cy="85" rx="2" ry="1.1" fill="#D4A028" transform="rotate(15 116 85)" />
          <ellipse cx="144" cy="77" rx="2.2" ry="1.1" fill="#7CA33C" transform="rotate(-12 144 77)" />
          <ellipse cx="166" cy="84" rx="2" ry="1.2" fill="#D4A028" transform="rotate(28 166 84)" />
          <ellipse cx="104" cy="87" rx="1.8" ry="1" fill="#7CA33C" />
          <ellipse cx="132" cy="83" rx="1.8" ry="1" fill="#C99A1F" />
        </g>
      )}

      {/* 打發微氣泡 */}
      {Array.from({ length: bubbleCount }).map((_, i) => (
        <circle
          key={i}
          cx={80 + ((i * 21) % 98)}
          cy={75 + ((i * 11) % 13)}
          r={1.8 + (i % 2) * 1.1}
          fill="#FFFDF7"
          stroke="#E5B940"
          strokeWidth="0.6"
          opacity="0.85"
        />
      ))}

      {/* 手繪黃銅打蛋器或木柄矽膠刮刀 */}
      {isWhisking ? (
        <g className="animate-whisk origin-[130px_80px]">
          <line x1="138" y1="68" x2="184" y2="14" stroke="#7C4D2B" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="138" y1="68" x2="152" y2="52" stroke="#C59B43" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="130" cy="75" rx="13" ry="21" fill="none" stroke="#8C7B68" strokeWidth="1.8" transform="rotate(26 130 75)" />
          <ellipse cx="130" cy="75" rx="8" ry="20" fill="none" stroke="#8C7B68" strokeWidth="1.5" transform="rotate(26 130 75)" />
        </g>
      ) : (
        <g opacity="0.95">
          {/* 溫潤山毛櫸木柄與海軍藍法式刮刀 */}
          <line x1="150" y1="74" x2="190" y2="20" stroke="#9A6B43" strokeWidth="6" strokeLinecap="round" />
          <line x1="151" y1="73" x2="189" y2="21" stroke="#C6986D" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M 140 68 L 158 78 L 146 92 Q 134 90 132 79 Z"
            fill="#1D3557"
            stroke="#14213D"
            strokeWidth="1.5"
          />
        </g>
      )}
    </svg>
  );
};
