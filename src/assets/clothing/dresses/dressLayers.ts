import { ClothingCategoryId, DressId } from '../../../types/game';
import { CharacterLayer, INK_STROKE, SvgPrimitive, shiftHexColor } from '../../characters/layerTypes';

export const DRESSES_ASSET_DIRECTORY = '/assets/clothing/dresses';

export interface DressCatalogMeta {
  id: Exclude<DressId, 'none'>;
  name: string;
  category: ClothingCategoryId;
}

export const DRESS_ITEMS: DressCatalogMeta[] = [
  { id: 'dress_sundress', name: 'Vestido Verão', category: 'vestidos' },
  { id: 'dress_overalls', name: 'Jardineira Fofa', category: 'vestidos' },
  { id: 'dress_party_gown', name: 'Vestido de Festa', category: 'festa' },
  { id: 'dress_uniform_jumper', name: 'Vestido Uniforme', category: 'uniformes' },
  { id: 'dress_pajama_onesie', name: 'Pijama Macacão', category: 'pijamas' },
  { id: 'dress_beach_swimsuit', name: 'Maiô Arco-Íris', category: 'praia' },
];

export function buildDressLayers(
  dressId: DressId,
  topColor: string,
  bottomColor: string
): CharacterLayer[] {
  if (dressId === 'none') return [];

  const accent = shiftHexColor(topColor, 28);
  const shapes: SvgPrimitive[] = [];

  switch (dressId) {
    case 'dress_sundress':
      shapes.push(
        {
          kind: 'path',
          d: 'M 42 74 L 78 74 L 88 122 L 32 122 Z',
          fill: topColor,
          stroke: INK_STROKE,
          strokeWidth: 2.8,
          lineJoin: 'round',
        },
        { kind: 'rect', x: 40, y: 94, width: 40, height: 7.5, rx: 3.5, fill: bottomColor }
      );
      break;

    case 'dress_overalls':
      shapes.push(
        { kind: 'rect', x: 39, y: 73, width: 42, height: 28, rx: 10, fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 40, y: 95, width: 18, height: 30, rx: 6, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 62, y: 95, width: 18, height: 30, rx: 6, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 43, y: 74, width: 6, height: 22, rx: 3, fill: topColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'rect', x: 71, y: 74, width: 6, height: 22, rx: 3, fill: topColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'rect', x: 44, y: 88, width: 32, height: 14, rx: 4, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.2 },
        { kind: 'circle', cx: 46, cy: 90, r: 2, fill: '#FFB830' },
        { kind: 'circle', cx: 74, cy: 90, r: 2, fill: '#FFB830' }
      );
      break;

    case 'dress_party_gown':
      shapes.push(
        {
          kind: 'path',
          d: 'M 41 74 L 79 74 L 93 125 Q 60 131 27 125 Z',
          fill: topColor,
          stroke: INK_STROKE,
          strokeWidth: 2.8,
          lineJoin: 'round',
        },
        { kind: 'rect', x: 40, y: 92, width: 40, height: 7, rx: 3.5, fill: '#FFD447', stroke: INK_STROKE, strokeWidth: 1.5 },
        { kind: 'circle', cx: 46, cy: 111, r: 2.4, fill: '#FFFFFF' },
        { kind: 'circle', cx: 60, cy: 115, r: 2.8, fill: '#FFD447' },
        { kind: 'circle', cx: 74, cy: 111, r: 2.4, fill: '#FFFFFF' }
      );
      break;

    case 'dress_uniform_jumper':
      shapes.push(
        { kind: 'rect', x: 39, y: 73, width: 42, height: 26, rx: 10, fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 2.5 },
        {
          kind: 'path',
          d: 'M 42 84 L 78 84 L 86 121 L 34 121 Z',
          fill: topColor,
          stroke: INK_STROKE,
          strokeWidth: 2.6,
          lineJoin: 'round',
        },
        { kind: 'rect', x: 45, y: 74, width: 6, height: 14, rx: 2, fill: topColor, stroke: INK_STROKE, strokeWidth: 1.8 },
        { kind: 'rect', x: 69, y: 74, width: 6, height: 14, rx: 2, fill: topColor, stroke: INK_STROKE, strokeWidth: 1.8 }
      );
      break;

    case 'dress_pajama_onesie':
      shapes.push(
        { kind: 'rect', x: 39, y: 73, width: 42, height: 32, rx: 12, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.6 },
        { kind: 'rect', x: 40, y: 98, width: 18, height: 29, rx: 6, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 62, y: 98, width: 18, height: 29, rx: 6, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'ellipse', cx: 60, cy: 89, rx: 11, ry: 9, fill: accent }
      );
      break;

    case 'dress_beach_swimsuit':
      shapes.push(
        {
          kind: 'path',
          d: 'M 42 75 L 78 75 L 81 112 Q 70 116 60 110 Q 50 116 39 112 Z',
          fill: topColor,
          stroke: INK_STROKE,
          strokeWidth: 2.6,
          lineJoin: 'round',
        },
        { kind: 'rect', x: 41, y: 90, width: 38, height: 5, rx: 2, fill: '#FFD447' },
        { kind: 'rect', x: 41, y: 97, width: 38, height: 5, rx: 2, fill: bottomColor }
      );
      break;
  }

  return [
    {
      id: `dress_${dressId}`,
      group: 'dress',
      zIndex: 42,
      shapes,
    },
  ];
}
