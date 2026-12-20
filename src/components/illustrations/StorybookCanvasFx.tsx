import React, { useEffect, useRef } from 'react';

export type CanvasFxMode =
  | 'butter-shimmer'
  | 'batter-swirl'
  | 'flour-sift'
  | 'oven-steam'
  | 'celebration-gold'
  | 'burnt-smoke';

interface StorybookCanvasFxProps {
  mode: CanvasFxMode;
  active?: boolean;
  /** 0 ~ 1 之間，控制粒子密度或活躍強度 */
  intensity?: number;
  /** 當數值遞增時，額外噴發一波互動粒子（例如點擊打蛋或輕拍篩網） */
  burstKey?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  angle: number;
  spin: number;
  kind: 'dot' | 'star' | 'puff' | 'ribbon';
}

export const StorybookCanvasFx: React.FC<StorybookCanvasFxProps> = ({
  mode,
  active = true,
  intensity = 0.7,
  burstKey = 0,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const burstRef = useRef<number>(burstKey);

  // 監聽 burstKey，觸發即時互動粒子噴發
  useEffect(() => {
    if (burstKey === burstRef.current) return;
    burstRef.current = burstKey;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 240;
    const h = rect.height || 180;

    if (mode === 'flour-sift') {
      for (let i = 0; i < 24; i++) {
        particlesRef.current.push({
          x: w * (0.2 + Math.random() * 0.6),
          y: h * (0.05 + Math.random() * 0.18),
          vx: (Math.random() - 0.5) * 0.8,
          vy: 0.9 + Math.random() * 1.4,
          size: 1.8 + Math.random() * 3.2,
          alpha: 0.75 + Math.random() * 0.25,
          life: 0,
          maxLife: 65 + Math.random() * 45,
          color: Math.random() > 0.3 ? '#FFFDF7' : '#F6EED9',
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.08,
          kind: 'dot',
        });
      }
    } else if (mode === 'batter-swirl') {
      for (let i = 0; i < 16; i++) {
        const theta = Math.random() * Math.PI * 2;
        const radius = 14 + Math.random() * 44;
        particlesRef.current.push({
          x: w * 0.5 + Math.cos(theta) * radius,
          y: h * 0.52 + Math.sin(theta) * (radius * 0.42),
          vx: -Math.sin(theta) * (1.2 + Math.random() * 1.1),
          vy: Math.cos(theta) * 0.45 - 0.45,
          size: 2.5 + Math.random() * 4.5,
          alpha: 0.8,
          life: 0,
          maxLife: 40 + Math.random() * 30,
          color: i % 3 === 0 ? '#FFFDF7' : i % 3 === 1 ? '#FBF3CC' : '#E9C44C',
          angle: theta,
          spin: 0.14,
          kind: i % 4 === 0 ? 'ribbon' : 'dot',
        });
      }
    } else if (mode === 'butter-shimmer') {
      for (let i = 0; i < 10; i++) {
        particlesRef.current.push({
          x: w * (0.28 + Math.random() * 0.44),
          y: h * (0.45 + Math.random() * 0.25),
          vx: (Math.random() - 0.5) * 0.4,
          vy: -0.6 - Math.random() * 0.8,
          size: 3 + Math.random() * 4,
          alpha: 0.7,
          life: 0,
          maxLife: 50 + Math.random() * 30,
          color: '#E9C44C',
          angle: 0,
          spin: 0.04,
          kind: 'star',
        });
      }
    }
  }, [burstKey, mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 240;
    let height = 180;
    let frame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    observer?.observe(canvas);

    const spawnAmbient = () => {
      if (!active) return;
      const cap = 56;
      if (particlesRef.current.length > cap) return;

      const clamped = Math.max(0.15, Math.min(1, intensity));

      if (mode === 'celebration-gold' && Math.random() < 0.26 * clamped) {
        particlesRef.current.push({
          x: width * (0.08 + Math.random() * 0.84),
          y: height * (0.1 + Math.random() * 0.75),
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.25 - Math.random() * 0.45,
          size: 3 + Math.random() * 4.5,
          alpha: 0.85,
          life: 0,
          maxLife: 90 + Math.random() * 60,
          color: Math.random() > 0.35 ? '#E5B940' : '#F6E39C',
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.04,
          kind: Math.random() > 0.35 ? 'star' : 'dot',
        });
      } else if (mode === 'burnt-smoke' && Math.random() < 0.22 * clamped) {
        particlesRef.current.push({
          x: width * (0.28 + Math.random() * 0.44),
          y: height * (0.48 + Math.random() * 0.16),
          vx: (Math.random() - 0.5) * 0.45,
          vy: -0.55 - Math.random() * 0.5,
          size: 8 + Math.random() * 14,
          alpha: 0.28,
          life: 0,
          maxLife: 95 + Math.random() * 55,
          color: Math.random() > 0.5 ? '#6B635B' : '#8C8175',
          angle: Math.random() * Math.PI,
          spin: 0.015,
          kind: 'puff',
        });
      } else if (mode === 'oven-steam' && Math.random() < 0.28 * clamped) {
        const hot = clamped > 0.78;
        particlesRef.current.push({
          x: width * (0.18 + Math.random() * 0.64),
          y: height * (0.68 + Math.random() * 0.18),
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.5 - Math.random() * 0.75 * clamped,
          size: hot ? 5 + Math.random() * 9 : 6 + Math.random() * 10,
          alpha: hot ? 0.36 : 0.24,
          life: 0,
          maxLife: 70 + Math.random() * 45,
          color: hot ? '#F59E0B' : '#FBE7B2',
          angle: Math.random() * Math.PI,
          spin: 0.02,
          kind: hot && Math.random() > 0.5 ? 'dot' : 'puff',
        });
      } else if (mode === 'butter-shimmer' && Math.random() < 0.2 * clamped) {
        const tooHot = clamped > 0.82;
        particlesRef.current.push({
          x: width * (0.25 + Math.random() * 0.5),
          y: height * (0.55 + Math.random() * 0.18),
          vx: (Math.random() - 0.5) * 0.3,
          vy: -0.45 - Math.random() * 0.55,
          size: tooHot ? 7 + Math.random() * 9 : 2.5 + Math.random() * 3.5,
          alpha: tooHot ? 0.32 : 0.65,
          life: 0,
          maxLife: 65 + Math.random() * 35,
          color: tooHot ? '#78716C' : '#F3C94C',
          angle: Math.random() * Math.PI,
          spin: 0.03,
          kind: tooHot ? 'puff' : 'star',
        });
      } else if (mode === 'flour-sift' && Math.random() < 0.32 * clamped) {
        particlesRef.current.push({
          x: width * (0.22 + Math.random() * 0.56),
          y: height * 0.08,
          vx: (Math.random() - 0.5) * 0.45,
          vy: 0.7 + Math.random() * 0.9,
          size: 1.6 + Math.random() * 2.6,
          alpha: 0.78,
          life: 0,
          maxLife: 75 + Math.random() * 45,
          color: '#FFFDF7',
          angle: Math.random() * Math.PI,
          spin: 0.04,
          kind: 'dot',
        });
      } else if (mode === 'batter-swirl' && Math.random() < 0.16 * clamped) {
        const theta = Math.random() * Math.PI * 2;
        const r = 12 + Math.random() * 36;
        particlesRef.current.push({
          x: width * 0.5 + Math.cos(theta) * r,
          y: height * 0.5 + Math.sin(theta) * r * 0.45,
          vx: -Math.sin(theta) * 0.6,
          vy: -0.25 - Math.random() * 0.3,
          size: 2 + Math.random() * 3,
          alpha: 0.65,
          life: 0,
          maxLife: 50 + Math.random() * 30,
          color: '#FFFDF7',
          angle: theta,
          spin: 0.06,
          kind: 'dot',
        });
      }
    };

    const drawFourPointStar = (
      x: number,
      y: number,
      radius: number,
      rotation: number,
      color: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const nextA = a + Math.PI / 4;
        const outerX = Math.cos(a) * radius;
        const outerY = Math.sin(a) * radius;
        const innerX = Math.cos(nextA) * (radius * 0.28);
        const innerY = Math.sin(nextA) * (radius * 0.28);
        if (i === 0) ctx.moveTo(outerX, outerY);
        else ctx.lineTo(outerX, outerY);
        ctx.lineTo(innerX, innerY);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);
      spawnAmbient();

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          list.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
        const currentAlpha = Math.max(0, p.alpha * fade);

        if (mode === 'flour-sift') {
          p.x += p.vx + Math.sin(frame * 0.05 + p.angle) * 0.35;
          p.y += p.vy;
        } else if (p.kind === 'puff') {
          p.x += p.vx + Math.sin(frame * 0.03 + p.angle) * 0.28;
          p.y += p.vy;
          p.size += 0.08;
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spin;
        }

        if (p.kind === 'star') {
          drawFourPointStar(p.x, p.y, p.size, p.angle, p.color, currentAlpha);
        } else if (p.kind === 'puff') {
          ctx.save();
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'rgba(255,253,247,0)');
          ctx.globalAlpha = currentAlpha;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'ribbon') {
          ctx.save();
          ctx.globalAlpha = currentAlpha;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.4, p.angle, p.angle + 1.4);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = currentAlpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [mode, active, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
};
