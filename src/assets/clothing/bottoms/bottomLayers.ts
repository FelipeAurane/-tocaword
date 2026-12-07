import { BottomId, ClothingCategoryId } from '../../../types/game';
import { CharacterLayer, INK_STROKE, SvgPrimitive, shiftHexColor } from '../../characters/layerTypes';

export const BOTTOMS_ASSET_DIRECTORY = '/assets/clothing/bottoms';

export interface BottomCatalogMeta {
  id: Exclude<BottomId, 'none'>;
  name: string;
  category: ClothingCategoryId;
}

export const BOTTOM_ITEMS: BottomCatalogMeta[] = [
  { id: 'bot_pants_jeans', name: 'Calça Jeans', category: 'calcas' },
  { id: 'bot_pants_jogger', name: 'Calça Moletom', category: 'calcas' },
  { id: 'bot_skirt_pleated', name: 'Saia Pregueada', category: 'saias' },
  { id: 'bot_skirt_tutu', name: 'Saia Tutu Fofa', category: 'saias' },
  { id: 'bot_shorts_denim', name: 'Shorts Jeans', category: 'shorts' },
  { id: 'bot_shorts_sport', name: 'Shorts Esportivo', category: 'shorts' },
  { id: 'bot_pajama_pants', name: 'Calça Pijama', category: 'pijamas' },
  { id: 'bot_uniform_skirt', name: 'Saia Uniforme', category: 'uniformes' },
  { id: 'bot_party_tulle', name: 'Saia Festa Tule', category: 'festa' },
  { id: 'bot_beach_trunks', name: 'Sunga / Shorts Praia', category: 'praia' },
];

export function buildBottomLayers(bottomId: BottomId, bottomColor: string): CharacterLayer[] {
  if (bottomId === 'none') return [];

  const shade = shiftHexColor(bottomColor, -24);
  const shapes: SvgPrimitive[] = [];

  switch (bottomId) {
    case 'bot_pants_jeans':
    case 'bot_pants_jogger':
    case 'bot_pajama_pants':
      shapes.push(
        { kind: 'rect', x: 40, y: 98, width: 18, height: 28, rx: 6, fill: bottomColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 62, y: 98, width: 18, height: 28, rx: 6, fill: bottomColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 40, y: 98, width: 40, height: 9, rx: 4, fill: bottomColor, stroke: INK_STROKE, strokeWidth: 2.4 }
      );
      if (bottomId === 'bot_pajama_pants') {
        shapes.push(
          { kind: 'circle', cx: 49, cy: 113, r: 2.3, fill: '#FFFFFF' },
          { kind: 'circle', cx: 71, cy: 118, r: 2.3, fill: '#FFFFFF' }
        );
      } else if (bottomId === 'bot_pants_jogger') {
        shapes.push(
          { kind: 'rect', x: 42, y: 121, width: 14, height: 5, rx: 2, fill: shade },
          { kind: 'rect', x: 64, y: 121, width: 14, height: 5, rx: 2, fill: shade }
        );
      }
      break;

    case 'bot_shorts_denim':
    case 'bot_shorts_sport':
    case 'bot_beach_trunks':
      shapes.push(
        { kind: 'rect', x: 40, y: 98, width: 18, height: 18, rx: 6, fill: bottomColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 62, y: 98, width: 18, height: 18, rx: 6, fill: bottomColor, stroke: INK_STROKE, strokeWidth: 2.5 },
        { kind: 'rect', x: 40, y: 98, width: 40, height: 8, rx: 4, fill: bottomColor, stroke: INK_STROKE, strokeWidth: 2.3 }
      );
      if (bottomId === 'bot_shorts_sport') {
        shapes.push(
          { kind: 'line', x1: 42, y1: 101, x2: 42, y2: 114, stroke: '#FFFFFF', strokeWidth: 2.2, lineCap: 'round' },
          { kind: 'line', x1: 78, y1: 101, x2: 78, y2: 114, stroke: '#FFFFFF', strokeWidth: 2.2, lineCap: 'round' }
        );
      } else if (bottomId === 'bot_beach_trunks') {
        shapes.push(
          { kind: 'path', d: 'M 42 108 Q 49 105 56 108', stroke: '#FFFFFF', strokeWidth: 2, fill: 'none', lineCap: 'round' },
          { kind: 'path', d: 'M 64 108 Q 71 105 78 108', stroke: '#FFFFFF', strokeWidth: 2, fill: 'none', lineCap: 'round' }
        );
      }
      break;

    case 'bot_skirt_pleated':
    case 'bot_uniform_skirt':
      shapes.push(
        {
          kind: 'path',
          d: 'M 41 98 L 79 98 L 87 121 L 33 121 Z',
          fill: bottomColor,
          stroke: INK_STROKE,
          strokeWidth: 2.6,
          lineJoin: 'round',
        },
        { kind: 'line', x1: 50, y1: 101, x2: 47, y2: 119, stroke: shade, strokeWidth: 2 },
        { kind: 'line', x1: 60, y1: 101, x2: 60, y2: 119, stroke: shade, strokeWidth: 2 },
        { kind: 'line', x1: 70, y1: 101, x2: 73, y2: 119, stroke: shade, strokeWidth: 2 }
      );
      break;

    case 'bot_skirt_tutu':
    case 'bot_party_tulle':
      shapes.push(
        {
          kind: 'path',
          d: 'M 41 98 L 79 98 L 90 119 Q 75 125 60 119 Q 45 125 30 119 Z',
          fill: bottomColor,
          stroke: INK_STROKE,
          strokeWidth: 2.6,
          lineJoin: 'round',
        }
      );
      if (bottomId === 'bot_party_tulle') {
        shapes.push(
          { kind: 'circle', cx: 44, cy: 111, r: 2, fill: '#FFD447' },
          { kind: 'circle', cx: 60, cy: 113, r: 2.2, fill: '#FFFFFF' },
          { kind: 'circle', cx: 76, cy: 111, r: 2, fill: '#FFD447' }
        );
      }
      break;
  }

  return [
    {
      id: `bottom_${bottomId}`,
      group: 'bottom',
      zIndex: 35,
      shapes,
    },
  ];
}
