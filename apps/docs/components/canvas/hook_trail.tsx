'use client';

import React, { useEffect, useRef } from 'react';

import { createCanvasRenderer } from './canvas_utils';

interface IHookTrailProps {
  className?: string;
  eventCount?: number;
}

/** Canvas event trail that responds to hook state changes, with a DOM trail beside it. */
export function HookTrail({ className, eventCount = 8 }: IHookTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<ReturnType<typeof createCanvasRenderer> | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const renderer = createCanvasRenderer(canvas);
    rendererRef.current = renderer;

    const draw = () => {
      const { context } = renderer;
      context.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width / (window.devicePixelRatio ?? 1);
      const height = canvas.height / (window.devicePixelRatio ?? 1);

      context.beginPath();
      context.moveTo(0, height / 2);

      for (let i = 0; i <= eventCount; i++) {
        const x = (width / eventCount) * i;
        const wave = Math.sin((i + Date.now() * 0.002) * 1.5) * 20;
        context.lineTo(x, height / 2 - wave);
      }

      context.lineTo(width, height);
      context.lineTo(0, height);
      context.closePath();
      context.fillStyle = 'var(--c-accent)';
      context.fill();

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
      renderer.destroy();
    };
  }, [eventCount]);

  return (
    <canvas
      className={className}
      ref={canvasRef}
      role='img'
      aria-label='Hook event trail'
      aria-hidden='true'
    />
  );
}
