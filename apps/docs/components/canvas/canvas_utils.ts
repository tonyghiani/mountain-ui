import type { ICanvasRenderer } from './canvas_types';

/** Creates a Canvas 2D context sized to its container with a device-pixel cap. */
export function createCanvasRenderer(canvas: HTMLCanvasElement): ICanvasRenderer {
  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error('Canvas 2D context is not available.');
  }

  const devicePixelRatio = Math.min(window.devicePixelRatio ?? 1, 2);

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(Math.round(rect.width * devicePixelRatio), 1);
    const height = Math.max(Math.round(rect.height * devicePixelRatio), 1);

    canvas.width = width;
    canvas.height = height;
    context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);

  return {
    context,
    resize,
    destroy: () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
    }
  };
}

/** Returns true when the user prefers reduced motion. */
export const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
