'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

import { createCanvasRenderer } from './canvas_utils';

interface IPackageExplorerProps {
  className?: string;
}

/** Canvas explorer showing package relationships as peaks and trails. */
export function PackageExplorer({ className }: IPackageExplorerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<ReturnType<typeof createCanvasRenderer> | null>(null);
  const animationRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, []);

  useEffect(() => {
    setIsMounted(true);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const renderer = createCanvasRenderer(canvas);
    rendererRef.current = renderer;

    const draw = () => {
      const { context } = renderer;
      context.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width / (window.devicePixelRatio ?? 1);
      const height = canvas.height / (window.devicePixelRatio ?? 1);
      const { x: pointerX, y: pointerY } = pointerRef.current;

      // Draw package regions as peaks
      const regions = [
        { x: width * 0.2, height: height * 0.6, color: 'var(--c-accent)', label: 'Components' },
        { x: width * 0.5, height: height * 0.4, color: 'var(--c-ok)', label: 'Hooks' },
        { x: width * 0.8, height: height * 0.7, color: 'var(--c-warn)', label: 'Utilities' },
        { x: width * 0.95, height: height * 0.3, color: 'var(--c-border)', label: 'Icons' }
      ];

      regions.forEach(region => {
        context.beginPath();
        context.moveTo(region.x - region.height * 0.8, height);
        context.lineTo(region.x, height - region.height);
        context.lineTo(region.x + region.height * 0.8, height);
        context.closePath();
        context.fillStyle = region.color;
        context.fill();

        context.beginPath();
        context.moveTo(region.x, height - region.height);
        context.lineTo(
          region.x + (pointerX - region.x) * 0.1,
          height - region.height + (pointerY - (height - region.height)) * 0.1
        );
        context.strokeStyle = 'var(--c-text-muted)';
        context.stroke();
      });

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

  if (!isMounted) {
    return (
      <div className={className} role='img' aria-label='Package explorer' aria-hidden='true' />
    );
  }

  return (
    <canvas
      className={className}
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      role='img'
      aria-label='Package explorer'
      aria-hidden='true'
    />
  );
}
