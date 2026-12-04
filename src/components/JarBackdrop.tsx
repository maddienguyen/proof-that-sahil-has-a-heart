import { useEffect, useRef } from 'react';

interface JarBackdropProps {
  powerPercent: number;
  showcaseMode: boolean;
}

interface PixelSpark {
  xRatio: number;
  yRatio: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  isGold: boolean;
}

export function getPublicAssetUrl(filename: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${filename.replace(/^\/+/, '')}`;
}

export function JarBackdrop({ powerPercent, showcaseMode }: JarBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const sparkCount = powerPercent >= 100 ? 46 : Math.max(18, 18 + Math.floor(powerPercent / 4));
    const gridSnap = 4;

    const createSpark = (randomY = false): PixelSpark => ({
      xRatio: 0.36 + Math.random() * 0.28,
      yRatio: randomY ? 0.14 + Math.random() * 0.62 : 0.68 + Math.random() * 0.08,
      vy: 0.00055 + Math.random() * 0.0009,
      vx: (Math.random() - 0.5) * 0.00028,
      size: Math.random() > 0.6 ? 4 : 3,
      alpha: 0.35 + Math.random() * 0.6,
      isGold: powerPercent >= 100 && Math.random() > 0.55,
    });

    const sparks: PixelSpark[] = Array.from({ length: sparkCount }, () =>
      createSpark(true)
    );

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.yRatio -= s.vy;
        s.xRatio += s.vx;

        if (s.yRatio < 0.12) {
          sparks[i] = createSpark(false);
          continue;
        }

        const px = Math.round((s.xRatio * canvas.width) / gridSnap) * gridSnap;
        const py = Math.round((s.yRatio * canvas.height) / gridSnap) * gridSnap;
        const fade = Math.min(1, (s.yRatio - 0.12) * 3.5);
        const a = (s.alpha * fade * (showcaseMode ? 0.88 : 0.65)).toFixed(2);

        ctx.fillStyle = s.isGold
          ? `rgba(251, 191, 36, ${a})`
          : `rgba(103, 232, 249, ${a})`;
        ctx.fillRect(px, py, s.size, s.size);
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [powerPercent, showcaseMode]);

  return (
    <div
      className={`jar-backdrop-layer ${showcaseMode ? 'is-showcase' : ''}`}
      aria-hidden="true"
    >
      <img
        src={getPublicAssetUrl('proof-sahil-heart-bg.png')}
        alt=""
        className="jar-backdrop-img"
      />
      <div className="jar-vignette" />
      <canvas ref={canvasRef} className="jar-canvas-sparks" />
      <div className="jar-scanlines" />
    </div>
  );
}
