export type LayerAnimGroup =
  | 'shadow'
  | 'backBag'
  | 'backHair'
  | 'legs'
  | 'leftLeg'
  | 'rightLeg'
  | 'shoes'
  | 'bottom'
  | 'top'
  | 'dress'
  | 'arms'
  | 'leftArm'
  | 'rightArm'
  | 'necklace'
  | 'head'
  | 'earrings'
  | 'faceDetails'
  | 'eyes'
  | 'mouth'
  | 'frontHair'
  | 'glasses'
  | 'hat';

export type SvgPrimitive =
  | {
      kind: 'path';
      d: string;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      lineCap?: 'round' | 'butt' | 'square';
      lineJoin?: 'round' | 'miter' | 'bevel';
      opacity?: number;
      transform?: string;
    }
  | {
      kind: 'circle';
      cx: number;
      cy: number;
      r: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
    }
  | {
      kind: 'ellipse';
      cx: number;
      cy: number;
      rx: number;
      ry: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
      rotateDeg?: number;
    }
  | {
      kind: 'rect';
      x: number;
      y: number;
      width: number;
      height: number;
      rx?: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
      rotateDeg?: number;
    }
  | {
      kind: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      stroke: string;
      strokeWidth?: number;
      lineCap?: 'round' | 'butt' | 'square';
      opacity?: number;
    };

export interface CharacterLayer {
  id: string;
  group: LayerAnimGroup;
  zIndex: number;
  shapes: SvgPrimitive[];
}

export const INK_STROKE = '#3B2E3E';
export const EYE_INK = '#2B2435';

export function shiftHexColor(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return hex;
  const r = Math.max(0, Math.min(255, ((num >> 16) & 255) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (num & 255) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
