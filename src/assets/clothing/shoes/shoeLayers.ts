import { ShoesId } from '../../../types/game';
import { CharacterLayer, INK_STROKE, SvgPrimitive, shiftHexColor } from '../../characters/layerTypes';

export const SHOES_ASSET_DIRECTORY = '/assets/clothing/shoes';

export const SHOE_ITEMS: { id: ShoesId; name: string }[] = [
  { id: 'shoes_sneakers', name: 'Tênis' },
  { id: 'shoes_sandals', name: 'Sandálias' },
  { id: 'shoes_boots', name: 'Botas' },
  { id: 'shoes_mary_janes', name: 'Sapatos' },
  { id: 'shoes_slippers', name: 'Pantufas' },
];

export function buildShoeLayers(shoesId: ShoesId, shoesColor: string): CharacterLayer[] {
  const soleColor = '#FFFDF7';
  const darkColor = shiftHexColor(shoesColor, -26);
  const shapes: SvgPrimitive[] = [];

  switch (shoesId) {
    case 'shoes_boots':
      shapes.push(
        { kind: 'rect', x: 40, y: 122, width: 17, height: 22, rx: 6, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.4 },
        { kind: 'rect', x: 63, y: 122, width: 17, height: 22, rx: 6, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.4 },
        { kind: 'rect', x: 40, y: 139, width: 17, height: 5, rx: 2, fill: darkColor },
        { kind: 'rect', x: 63, y: 139, width: 17, height: 5, rx: 2, fill: darkColor }
      );
      break;

    case 'shoes_sandals':
      shapes.push(
        { kind: 'rect', x: 40, y: 137, width: 17, height: 7, rx: 3.5, fill: '#F3B67A', stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'rect', x: 63, y: 137, width: 17, height: 7, rx: 3.5, fill: '#F3B67A', stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'rect', x: 42, y: 132, width: 13, height: 6, rx: 3, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 1.8 },
        { kind: 'rect', x: 65, y: 132, width: 13, height: 6, rx: 3, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 1.8 }
      );
      break;

    case 'shoes_mary_janes':
      shapes.push(
        { kind: 'rect', x: 40, y: 133, width: 17, height: 11, rx: 5.5, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.4 },
        { kind: 'rect', x: 63, y: 133, width: 17, height: 11, rx: 5.5, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.4 },
        { kind: 'circle', cx: 48.5, cy: 136, r: 2.2, fill: '#FFFFFF' },
        { kind: 'circle', cx: 71.5, cy: 136, r: 2.2, fill: '#FFFFFF' }
      );
      break;

    case 'shoes_slippers':
      shapes.push(
        { kind: 'ellipse', cx: 48.5, cy: 138, rx: 9.5, ry: 6.5, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.3 },
        { kind: 'ellipse', cx: 71.5, cy: 138, rx: 9.5, ry: 6.5, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.3 },
        { kind: 'circle', cx: 45, cy: 133, r: 3, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 1.5 },
        { kind: 'circle', cx: 52, cy: 133, r: 3, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 1.5 },
        { kind: 'circle', cx: 68, cy: 133, r: 3, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 1.5 },
        { kind: 'circle', cx: 75, cy: 133, r: 3, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 1.5 }
      );
      break;

    case 'shoes_sneakers':
    default:
      shapes.push(
        { kind: 'rect', x: 39, y: 132, width: 18, height: 12, rx: 6, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.4 },
        { kind: 'rect', x: 63, y: 132, width: 18, height: 12, rx: 6, fill: shoesColor, stroke: INK_STROKE, strokeWidth: 2.4 },
        { kind: 'rect', x: 40, y: 140, width: 16, height: 4, rx: 2, fill: soleColor },
        { kind: 'rect', x: 64, y: 140, width: 16, height: 4, rx: 2, fill: soleColor }
      );
      break;
  }

  return [
    {
      id: `shoes_${shoesId}`,
      group: 'shoes',
      zIndex: 28,
      shapes,
    },
  ];
}
