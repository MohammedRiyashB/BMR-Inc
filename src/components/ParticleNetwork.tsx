import { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  phase: number;
  twinkleSpeed: number;
  driftX: number;
  driftY: number;
  cool: boolean;
  sparkle: boolean;
};

type ShootingStar = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let animationFrameId = 0;
    let nextShootingStarAt = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const createStars = () => {
      stars = [];
      const area = width * height;
      const count = Math.max(90, Math.min(coarsePointer ? 190 : 250, Math.floor(area / 6200)));

      for (let i = 0; i < count; i += 1) {
        const isBright = Math.random() > 0.91;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isBright ? 1.65 + Math.random() * 0.9 : 0.65 + Math.random() * 0.95,
          opacity: isBright ? 0.72 + Math.random() * 0.25 : 0.42 + Math.random() * 0.38,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.55 + Math.random() * 1.25,
          driftX: (Math.random() - 0.5) * 0.12,
          driftY: (Math.random() - 0.5) * 0.12,
          cool: Math.random() > 0.78,
          sparkle: isBright && Math.random() > 0.55,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      width = Math.max(1, rect?.width ?? window.innerWidth);
      height = Math.max(1, rect?.height ?? window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, coarsePointer ? 1.35 : 1.6);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
      shootingStars = [];
      nextShootingStarAt = performance.now() + 2600;
      draw(performance.now(), false);
    };

    const drawStar = (star: Star, time: number) => {
      const twinkle = prefersReducedMotion
        ? 0.92
        : 0.72 + (Math.sin(time * 0.001 * star.twinkleSpeed + star.phase) + 1) * 0.14;
      const alpha = Math.min(1, star.opacity * twinkle);
      const color = star.cool
        ? 'rgba(170, 202, 255, ' + alpha + ')'
        : 'rgba(255, 255, 255, ' + alpha + ')';

      ctx.save();
      ctx.globalAlpha = 1;
      ctx.fillStyle = color;
      if (star.radius > 1.45) {
        ctx.shadowColor = star.cool ? 'rgba(120, 170, 255, 0.9)' : 'rgba(255, 255, 255, 0.9)';
        ctx.shadowBlur = star.sparkle ? 12 : 8;
      }
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();

      if (star.sparkle && alpha > 0.68) {
        ctx.shadowBlur = 7;
        ctx.strokeStyle = 'rgba(225, 237, 255, ' + (alpha * 0.58) + ')';
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(star.x - star.radius * 2.5, star.y);
        ctx.lineTo(star.x + star.radius * 2.5, star.y);
        ctx.moveTo(star.x, star.y - star.radius * 2.5);
        ctx.lineTo(star.x, star.y + star.radius * 2.5);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawShootingStar = (meteor: ShootingStar) => {
      const progress = meteor.life / meteor.maxLife;
      const alpha = Math.max(0, 1 - progress);
      const tailX = meteor.x - meteor.vx * 8;
      const tailY = meteor.y - meteor.vy * 8;
      const gradient = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y);
      gradient.addColorStop(0, 'rgba(255,255,255,0)');
      gradient.addColorStop(0.72, 'rgba(170,205,255,' + (alpha * 0.18) + ')');
      gradient.addColorStop(1, 'rgba(255,255,255,' + (alpha * 0.95) + ')');

      ctx.save();
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = 'rgba(175,210,255,0.8)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(meteor.x, meteor.y);
      ctx.stroke();
      ctx.restore();
    };

    const draw = (time: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        drawStar(star, time);
        if (animate) {
          star.x += star.driftX;
          star.y += star.driftY;
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
          if (star.y < -4) star.y = height + 4;
          if (star.y > height + 4) star.y = -4;
        }
      }

      if (!animate) return;

      if (time > nextShootingStarAt && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * width * 0.9,
          y: Math.random() * height * 0.42,
          vx: 4.2 + Math.random() * 2.2,
          vy: 1.8 + Math.random() * 1.1,
          life: 0,
          maxLife: 42 + Math.random() * 22,
        });
        nextShootingStarAt = time + 6500 + Math.random() * 5500;
      }

      shootingStars = shootingStars.filter((meteor) => meteor.life < meteor.maxLife);
      for (const meteor of shootingStars) {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life += 1;
        drawShootingStar(meteor);
      }
    };

    let running = true;
    const animate = (time: number) => {
      if (!running) return;
      draw(time, true);
      animationFrameId = window.requestAnimationFrame(animate);
    };

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(resize)
      : null;

    if (canvas.parentElement && observer) {
      observer.observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', resize);
    }

    resize();
    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(animate);
    }

    return () => {
      running = false;
      window.cancelAnimationFrame(animationFrameId);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen opacity-90"
    />
  );
}
