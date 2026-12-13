'use client';

import React, { useCallback, useEffect, useRef } from 'react';

import { createCanvasRenderer } from './canvas_utils';

interface ITopographicRidgeProps {
  className?: string;
}

/** Decorative pointer-responsive ridgeline that marks the landing page as a topographic guide. */
export function TopographicRidge({ className }: ITopographicRidgeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<ReturnType<typeof createCanvasRenderer> | null>(null);
  const animationRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, []);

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
      const centerY = height * 0.55;
      const { x: pointerX, y: pointerY } = pointerRef.current;

      context.beginPath();
      context.moveTo(0, centerY);

      for (let i = 0; i <= width; i += 10) {
        const distance = Math.abs(i - pointerX) + Math.abs(pointerY) * 2;
        const influence = Math.max(0, 40 - distance / 10);
        const wave = Math.sin(i * 0.02 + Date.now() * 0.001) * 12;
        context.lineTo(i, centerY - wave - influence);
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
  }, []);

  return (
    <canvas
      className={className}
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      role='img'
      aria-label='Topographic ridgeline'
      aria-hidden='true'
    />
  );
}
