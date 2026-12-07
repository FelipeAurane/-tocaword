import { ClothingCategoryId, TopId } from '../../../types/game';
import { CharacterLayer, INK_STROKE, SvgPrimitive, shiftHexColor } from '../../characters/layerTypes';

export const TOPS_ASSET_DIRECTORY = '/assets/clothing/tops';

export interface TopCatalogMeta {
  id: Exclude<TopId, 'none'>;
  name: string;
  category: ClothingCategoryId;
}

export const TOP_ITEMS: TopCatalogMeta[] = [
  { id: 'top_tee_classic', name: 'Camiseta Básica', category: 'camisetas' },
  { id: 'top_tee_star', name: 'Camiseta Estrela', category: 'camisetas' },
  { id: 'top_tee_striped', name: 'Camiseta Listrada', category: 'camisetas' },
  { id: 'top_blouse_puff', name: 'Blusa Manginha', category: 'blusas' },
  { id: 'top_blouse_collar', name: 'Blusa Gola Fofa', category: 'blusas' },
  { id: 'top_pajama_cloud', name: 'Blusa Pijama', category: 'pijamas' },
  { id: 'top_uniform_school', name: 'Casaquinho Escolar', category: 'uniformes' },
  { id: 'top_party_sparkle', name: 'Blusa Brilhante', category: 'festa' },
  { id: 'top_beach_rashguard', name: 'Blusa Surf Praia', category: 'praia' },
];

export function buildTopLayers(topId: TopId, topColor: string): CharacterLayer[] {
  if (topId === 'none') return [];

  const accent = shiftHexColor(topColor, 34);
  const darkAccent = shiftHexColor(topColor, -34);
  const shapes: SvgPrimitive[] = [];

  // Base shirt torso
  shapes.push({
    kind: 'rect',
    x: 38,
    y: 73,
    width: 44,
    height: 32,
    rx: 12,
    fill: topColor,
    stroke: INK_STROKE,
    strokeWidth: 2.8,
  });

  // Short sleeves
  if (topId === 'top_blouse_puff') {
    shapes.push(
      { kind: 'circle', cx: 36, cy: 80, r: 8.5, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.4 },
      { kind: 'circle', cx: 84, cy: 80, r: 8.5, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.4 }
    );
  } else {
    shapes.push(
      { kind: 'rect', x: 29, y: 74, width: 13, height: 14, rx: 6, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.4 },
      { kind: 'rect', x: 78, y: 74, width: 13, height: 14, rx: 6, fill: topColor, stroke: INK_STROKE, strokeWidth: 2.4 }
    );
  }

  switch (topId) {
    case 'top_tee_star':
      shapes.push({
        kind: 'path',
        d: 'M 60 80 L 62.6 85.4 L 68.5 86.2 L 64.2 90.3 L 65.2 96.2 L 60 93.4 L 54.8 96.2 L 55.8 90.3 L 51.5 86.2 L 57.4 85.4 Z',
        fill: '#FFD447',
        stroke: INK_STROKE,
        strokeWidth: 1.5,
      });
      break;

    case 'top_tee_striped':
      shapes.push(
        { kind: 'rect', x: 40, y: 82, width: 40, height: 4.5, rx: 2, fill: '#FFFFFF', opacity: 0.9 },
        { kind: 'rect', x: 40, y: 92, width: 40, height: 4.5, rx: 2, fill: '#FFFFFF', opacity: 0.9 }
      );
      break;

    case 'top_blouse_collar':
      shapes.push(
        { kind: 'path', d: 'M 50 74 L 60 82 L 70 74 Z', fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 1.8, lineJoin: 'round' }
      );
      break;

    case 'top_pajama_cloud':
      shapes.push(
        { kind: 'circle', cx: 56, cy: 89, r: 4.5, fill: '#FFFFFF' },
        { kind: 'circle', cx: 61, cy: 87, r: 5.2, fill: '#FFFFFF' },
        { kind: 'circle', cx: 66, cy: 89, r: 4.2, fill: '#FFFFFF' },
        { kind: 'circle', cx: 60, cy: 79, r: 1.8, fill: darkAccent },
        { kind: 'circle', cx: 60, cy: 97, r: 1.8, fill: darkAccent }
      );
      break;

    case 'top_uniform_school':
      shapes.push(
        { kind: 'path', d: 'M 51 74 L 60 88 L 69 74 Z', fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 1.6 },
        { kind: 'path', d: 'M 58 78 L 62 78 L 61.5 92 L 60 95 L 58.5 92 Z', fill: '#FF6B7A', stroke: INK_STROKE, strokeWidth: 1.2 }
      );
      break;

    case 'top_party_sparkle':
      shapes.push(
        { kind: 'circle', cx: 50, cy: 84, r: 2.2, fill: '#FFD447' },
        { kind: 'circle', cx: 60, cy: 89, r: 2.6, fill: '#FFFFFF' },
        { kind: 'circle', cx: 70, cy: 84, r: 2.2, fill: '#FFD447' },
        { kind: 'circle', cx: 54, cy: 95, r: 2, fill: accent },
        { kind: 'circle', cx: 66, cy: 95, r: 2, fill: accent }
      );
      break;

    case 'top_beach_rashguard':
      shapes.push(
        { kind: 'rect', x: 58, y: 74, width: 4, height: 29, rx: 2, fill: accent },
        { kind: 'circle', cx: 60, cy: 88, r: 5, fill: '#FFD447', stroke: INK_STROKE, strokeWidth: 1.4 }
      );
      break;
  }

  return [
    {
      id: `top_${topId}`,
      group: 'top',
      zIndex: 40,
      shapes,
    },
  ];
}
