import { CharacterAnimationState, ExpressionId, MouthStyleId } from '../../../types/game';
import { CharacterLayer, INK_STROKE, SvgPrimitive } from '../layerTypes';

export const MOUTHS_ASSET_DIRECTORY = '/assets/characters/mouths';

export const MOUTH_STYLES: { id: MouthStyleId; name: string }[] = [
  { id: 'smile', name: 'Sorriso Doce' },
  { id: 'grin', name: 'Sorridente' },
  { id: 'open_happy', name: 'Alegre' },
  { id: 'cat_smile', name: 'Gatinho' },
  { id: 'o_mouth', name: 'Surpreso' },
  { id: 'gentle', name: 'Calmo' },
];

export const EXPRESSION_OPTIONS: { id: ExpressionId; name: string }[] = [
  { id: 'smile', name: 'Feliz' },
  { id: 'laugh', name: 'Gargalhada' },
  { id: 'surprised', name: 'Uau!' },
  { id: 'sleepy', name: 'Soninho' },
  { id: 'love', name: 'Carinho' },
  { id: 'shy', name: 'Tímido' },
];

export function buildMouthLayers(params: {
  mouthStyle: MouthStyleId;
  expression: ExpressionId;
  animState?: CharacterAnimationState;
}): CharacterLayer[] {
  const { mouthStyle, expression, animState = 'idle' } = params;

  const activeMode =
    animState === 'celebrate' || animState === 'dance'
      ? 'open_happy'
      : animState === 'wave'
      ? 'grin'
      : animState === 'surprised'
      ? 'o_mouth'
      : expression === 'laugh'
      ? 'open_happy'
      : expression === 'surprised'
      ? 'o_mouth'
      : mouthStyle;

  const shapes: SvgPrimitive[] = [];

  switch (activeMode) {
    case 'open_happy':
      shapes.push(
        {
          kind: 'path',
          d: 'M 53 56 A 7 7 0 0 0 67 56 Z',
          fill: '#FF6B7A',
          stroke: INK_STROKE,
          strokeWidth: 2.2,
          lineJoin: 'round',
        },
        {
          kind: 'path',
          d: 'M 55.5 56.5 L 64.5 56.5',
          stroke: '#FFFFFF',
          strokeWidth: 2.2,
          lineCap: 'round',
        }
      );
      break;
    case 'grin':
      shapes.push({
        kind: 'path',
        d: 'M 52.5 56 Q 60 63.5 67.5 56 Q 60 57.5 52.5 56 Z',
        fill: '#FFFFFF',
        stroke: INK_STROKE,
        strokeWidth: 2.2,
        lineJoin: 'round',
      });
      break;
    case 'o_mouth':
      shapes.push({
        kind: 'ellipse',
        cx: 60,
        cy: 59,
        rx: 3.8,
        ry: 4.5,
        fill: '#FF6B7A',
        stroke: INK_STROKE,
        strokeWidth: 2.2,
      });
      break;
    case 'cat_smile':
      shapes.push(
        {
          kind: 'path',
          d: 'M 53 57 Q 56.5 61 60 57.5 Q 63.5 61 67 57',
          fill: 'none',
          stroke: INK_STROKE,
          strokeWidth: 2.4,
          lineCap: 'round',
          lineJoin: 'round',
        }
      );
      break;
    case 'gentle':
      shapes.push({
        kind: 'path',
        d: 'M 56 58 Q 60 60.5 64 58',
        fill: 'none',
        stroke: INK_STROKE,
        strokeWidth: 2.4,
        lineCap: 'round',
      });
      break;
    case 'smile':
    default:
      shapes.push({
        kind: 'path',
        d: 'M 53.5 56.5 Q 60 62.5 66.5 56.5',
        fill: 'none',
        stroke: INK_STROKE,
        strokeWidth: 2.5,
        lineCap: 'round',
      });
      break;
  }

  return [
    {
      id: `mouth_${activeMode}`,
      group: 'mouth',
      zIndex: 62,
      shapes,
    },
  ];
}
