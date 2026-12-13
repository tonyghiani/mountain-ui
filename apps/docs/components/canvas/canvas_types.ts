export interface ICanvasRenderer {
  context: CanvasRenderingContext2D;
  resize: () => void;
  destroy: () => void;
}
