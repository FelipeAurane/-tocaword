import { CharacterAnimationState, ExpressionId, EyeStyleId } from '../../../types/game';
import { CharacterLayer, EYE_INK, SvgPrimitive } from '../layerTypes';

export const EYES_ASSET_DIRECTORY = '/assets/characters/eyes';

export const EYE_STYLES: { id: EyeStyleId; name: string }[] = [
  { id: 'round_sparkle', name: 'Brilhantes' },
  { id: 'happy_arc', name: 'Sorridentes' },
  { id: 'almond', name: 'Gentis' },
  { id: 'starry', name: 'Estrelinha' },
  { id: 'big_doe', name: 'Grandões' },
  { id: 'wink', name: 'Piscadinha' },
];

export const EYE_COLORS = [
  { id: 'espresso', name: 'Castanho', hex: '#2B2435' },
  { id: 'hazel', name: 'Mel', hex: '#7B4E2D' },
  { id: 'sky', name: 'Azul Céu', hex: '#2D7DD2' },
  { id: 'emerald', name: 'Verde', hex: '#2E8B57' },
  { id: 'violet', name: 'Violeta', hex: '#6F4EC9' },
];

function drawOpenEye(
  cx: number,
  cy: number,
  style: EyeStyleId,
  eyeColor: string,
  expression: ExpressionId
): SvgPrimitive[] {
  if (style === 'happy_arc' || expression === 'laugh') {
    return [
      {
        kind: 'path',
        d: `M ${cx - 5} ${cy + 2} Q ${cx} ${cy - 4.5} ${cx + 5} ${cy + 2}`,
        stroke: EYE_INK,
        strokeWidth: 2.7,
        lineCap: 'round',
        fill: 'none',
      },
    ];
  }

  if (expression === 'love') {
    return [
      {
        kind: 'path',
        d: `M ${cx - 5} ${cy - 1} C ${cx - 5} ${cy - 4.5}, ${cx} ${cy - 4.5}, ${cx} ${cy - 1} C ${cx} ${cy - 4.5}, ${cx + 5} ${cy - 4.5}, ${cx + 5} ${cy - 1} C ${cx + 5} ${cy + 3}, ${cx} ${cy + 6}, ${cx} ${cy + 6} C ${cx} ${cy + 6}, ${cx - 5} ${cy + 3}, ${cx - 5} ${cy - 1} Z`,
        fill: '#FF5B73',
        stroke: EYE_INK,
        strokeWidth: 1.2,
      },
    ];
  }

  const r = style === 'big_doe' || expression === 'surprised' ? 5.2 : style === 'almond' ? 4.1 : 4.6;
  const shapes: SvgPrimitive[] = [];

  if (style === 'big_doe') {
    shapes.push({
      kind: 'ellipse',
      cx,
      cy,
      rx: 5.4,
      ry: 6.1,
      fill: '#FFFFFF',
      stroke: EYE_INK,
      strokeWidth: 1.6,
    });
  }

  shapes.push({
    kind: style === 'almond' ? 'ellipse' : 'circle',
    cx,
    cy,
    ...(style === 'almond' ? { rx: 4.9, ry: 3.9 } : { r }),
    fill: eyeColor,
  } as SvgPrimitive);

  // Specular highlight
  shapes.push({
    kind: 'circle',
    cx: cx - 1.5,
    cy: cy - 1.7,
    r: 1.7,
    fill: '#FFFFFF',
  });
  shapes.push({
    kind: 'circle',
    cx: cx + 1.4,
    cy: cy + 1.6,
    r: 0.9,
    fill: 'rgba(255,255,255,0.8)',
  });

  if (style === 'starry') {
    shapes.push({
      kind: 'circle',
      cx: cx + 1.6,
      cy: cy + 1.4,
      r: 1.25,
      fill: '#FFD447',
    });
  }

  return shapes;
}

export function buildEyeLayers(params: {
  eyeStyle: EyeStyleId;
  eyeColor: string;
  expression: ExpressionId;
  animState?: CharacterAnimationState;
}): CharacterLayer[] {
  const { eyeStyle, eyeColor, expression, animState = 'idle' } = params;

  const effectiveExpression: ExpressionId =
    animState === 'celebrate'
      ? 'laugh'
      : animState === 'surprised'
      ? 'surprised'
      : expression;

  const isBlinking = animState === 'blink' || effectiveExpression === 'sleepy';
  const shapes: SvgPrimitive[] = [];

  if (isBlinking) {
    shapes.push(
      {
        kind: 'path',
        d: 'M 45 46.5 Q 50 51.5 55 46.5',
        stroke: EYE_INK,
        strokeWidth: 2.6,
        lineCap: 'round',
        fill: 'none',
      },
      {
        kind: 'path',
        d: 'M 65 46.5 Q 70 51.5 75 46.5',
        stroke: EYE_INK,
        strokeWidth: 2.6,
        lineCap: 'round',
        fill: 'none',
      }
    );
  } else {
    shapes.push(...drawOpenEye(50, 46, eyeStyle, eyeColor, effectiveExpression));
    if (eyeStyle === 'wink' && animState !== 'surprised') {
      shapes.push({
        kind: 'path',
        d: 'M 65 47 Q 70 42 75 47',
        stroke: EYE_INK,
        strokeWidth: 2.7,
        lineCap: 'round',
        fill: 'none',
      });
    } else {
      shapes.push(...drawOpenEye(70, 46, eyeStyle, eyeColor, effectiveExpression));
    }
  }

  return [
    {
      id: `eyes_${eyeStyle}`,
      group: 'eyes',
      zIndex: 60,
      shapes,
    },
  ];
}
