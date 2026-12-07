import { HairStyleId } from '../../../types/game';
import { CharacterLayer, INK_STROKE, SvgPrimitive, shiftHexColor } from '../layerTypes';

export const HAIR_ASSET_DIRECTORY = '/assets/characters/hair';

export const HAIR_STYLES: { id: HairStyleId; name: string; tag: string }[] = [
  { id: 'short_crop', name: 'Curto Clássico', tag: 'Curto' },
  { id: 'short_fluffy', name: 'Curto Fofinho', tag: 'Curto' },
  { id: 'spiky', name: 'Curto Arrepiado', tag: 'Curto' },
  { id: 'bob_bangs', name: 'Chanel com Franja', tag: 'Franja' },
  { id: 'bangs_side', name: 'Franja Lateral', tag: 'Franja' },
  { id: 'long_straight', name: 'Longo Liso', tag: 'Longo' },
  { id: 'long_wavy', name: 'Longo Ondulado', tag: 'Ondulado' },
  { id: 'wavy_shoulder', name: 'Ondulado Médio', tag: 'Ondulado' },
  { id: 'curly_puff', name: 'Cacheado Volumoso', tag: 'Cacheado' },
  { id: 'curly_bob', name: 'Cachinhos Curtos', tag: 'Cacheado' },
  { id: 'braids', name: 'Tranças Duplas', tag: 'Tranças' },
  { id: 'crown_braid', name: 'Trança Coroa', tag: 'Tranças' },
  { id: 'bun_top', name: 'Coque Alto', tag: 'Coque' },
  { id: 'space_buns', name: 'Coque Duplo', tag: 'Infantil' },
  { id: 'pigtails', name: 'Maria-Chiquinha', tag: 'Maria-chiquinha' },
  { id: 'ponytail', name: 'Rabo de Cavalo', tag: 'Rabo de cavalo' },
];

export const HAIR_COLORS = [
  { id: 'chestnut', name: 'Castanho', hex: '#5E3A2A' },
  { id: 'midnight', name: 'Preto Noite', hex: '#2B2435' },
  { id: 'honey_blonde', name: 'Loiro Mel', hex: '#E8B85C' },
  { id: 'ginger', name: 'Ruivo', hex: '#D96B38' },
  { id: 'strawberry', name: 'Morango', hex: '#E96A76' },
  { id: 'lavender', name: 'Lavanda', hex: '#A988F5' },
  { id: 'mint_pastel', name: 'Menta', hex: '#57C9A7' },
  { id: 'sky_blue', name: 'Azul Céu', hex: '#54B8FF' },
  { id: 'cocoa', name: 'Chocolate', hex: '#7A4932' },
  { id: 'cotton_pink', name: 'Rosa Doce', hex: '#FF8FB1' },
];

export function buildHairLayers(hairStyle: HairStyleId, hairColor: string): CharacterLayer[] {
  const shade = shiftHexColor(hairColor, -22);
  const highlight = shiftHexColor(hairColor, 20);
  const backShapes: SvgPrimitive[] = [];
  const frontShapes: SvgPrimitive[] = [];

  // Default gentle crown cap so scalp always blends seamlessly
  const baseCap: SvgPrimitive = {
    kind: 'path',
    d: 'M 30 37 A 30 30 0 0 1 90 37 Q 74 33 60 28 Q 46 33 30 37 Z',
    fill: hairColor,
    stroke: INK_STROKE,
    strokeWidth: 2,
    lineJoin: 'round',
  };

  switch (hairStyle) {
    case 'short_crop':
      backShapes.push({
        kind: 'ellipse',
        cx: 60,
        cy: 34,
        rx: 31,
        ry: 20,
        fill: hairColor,
      });
      frontShapes.push({
        kind: 'path',
        d: 'M 30 38 A 30 29 0 0 1 90 38 Q 76 28 60 27 Q 44 28 30 38 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.2,
        lineJoin: 'round',
      });
      break;

    case 'short_fluffy':
      backShapes.push(
        { kind: 'circle', cx: 38, cy: 26, r: 12, fill: hairColor },
        { kind: 'circle', cx: 82, cy: 26, r: 12, fill: hairColor },
        { kind: 'circle', cx: 60, cy: 19, r: 14, fill: hairColor }
      );
      frontShapes.push({
        kind: 'path',
        d: 'M 29 38 C 29 22, 42 15, 60 15 C 78 15, 91 22, 91 38 Q 78 29 68 33 Q 60 25 52 33 Q 42 29 29 38 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.2,
        lineJoin: 'round',
      });
      break;

    case 'spiky':
      frontShapes.push({
        kind: 'path',
        d: 'M 30 37 L 40 12 L 54 27 L 64 9 L 76 26 L 88 14 L 90 39 Q 60 28 30 37 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.2,
        lineJoin: 'round',
      });
      break;

    case 'bob_bangs':
      backShapes.push({
        kind: 'rect',
        x: 25,
        y: 23,
        width: 70,
        height: 46,
        rx: 24,
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.4,
      });
      frontShapes.push({
        kind: 'path',
        d: 'M 30 37 A 30 30 0 0 1 90 37 L 90 35 Q 75 37 60 35 Q 45 37 30 35 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.1,
        lineJoin: 'round',
      });
      break;

    case 'bangs_side':
      backShapes.push({
        kind: 'rect',
        x: 26,
        y: 22,
        width: 68,
        height: 58,
        rx: 26,
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.3,
      });
      frontShapes.push({
        kind: 'path',
        d: 'M 29 38 A 31 30 0 0 1 91 38 C 80 33, 62 39, 44 29 C 37 33, 32 37, 29 38 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.1,
        lineJoin: 'round',
      });
      break;

    case 'long_straight':
      backShapes.push({
        kind: 'rect',
        x: 24,
        y: 22,
        width: 72,
        height: 82,
        rx: 26,
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.5,
      });
      frontShapes.push(baseCap);
      break;

    case 'long_wavy':
      backShapes.push(
        {
          kind: 'path',
          d: 'M 25 36 C 20 55, 22 80, 26 98 C 38 104, 82 104, 94 98 C 98 80, 100 55, 95 36 C 92 18, 28 18, 25 36 Z',
          fill: hairColor,
          stroke: INK_STROKE,
          strokeWidth: 2.5,
          lineJoin: 'round',
        },
        {
          kind: 'ellipse',
          cx: 32,
          cy: 76,
          rx: 6,
          ry: 14,
          fill: highlight,
          opacity: 0.35,
        }
      );
      frontShapes.push(baseCap);
      break;

    case 'wavy_shoulder':
      backShapes.push({
        kind: 'path',
        d: 'M 24 38 C 19 54, 21 68, 29 74 L 91 74 C 99 68, 101 54, 96 38 C 92 18, 28 18, 24 38 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.4,
        lineJoin: 'round',
      });
      frontShapes.push(baseCap);
      break;

    case 'curly_puff':
      backShapes.push(
        { kind: 'circle', cx: 31, cy: 26, r: 16, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.2 },
        { kind: 'circle', cx: 89, cy: 26, r: 16, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.2 },
        { kind: 'circle', cx: 45, cy: 17, r: 15, fill: hairColor },
        { kind: 'circle', cx: 75, cy: 17, r: 15, fill: hairColor },
        { kind: 'circle', cx: 60, cy: 15, r: 17, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.2 }
      );
      frontShapes.push(baseCap);
      break;

    case 'curly_bob':
      backShapes.push(
        { kind: 'circle', cx: 28, cy: 42, r: 11, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 92, cy: 42, r: 11, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 29, cy: 56, r: 10, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 91, cy: 56, r: 10, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 }
      );
      frontShapes.push({
        kind: 'path',
        d: 'M 29 36 C 32 16, 88 16, 91 36 Q 76 28 60 33 Q 44 28 29 36 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.2,
      });
      break;

    case 'braids':
      backShapes.push(
        { kind: 'rect', x: 23, y: 40, width: 13, height: 50, rx: 6.5, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.2 },
        { kind: 'rect', x: 84, y: 40, width: 13, height: 50, rx: 6.5, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.2 },
        { kind: 'line', x1: 24, y1: 55, x2: 35, y2: 59, stroke: shade, strokeWidth: 2 },
        { kind: 'line', x1: 24, y1: 68, x2: 35, y2: 72, stroke: shade, strokeWidth: 2 },
        { kind: 'line', x1: 85, y1: 55, x2: 96, y2: 59, stroke: shade, strokeWidth: 2 },
        { kind: 'line', x1: 85, y1: 68, x2: 96, y2: 72, stroke: shade, strokeWidth: 2 },
        { kind: 'circle', cx: 29.5, cy: 84, r: 3.5, fill: '#FF6B7A' },
        { kind: 'circle', cx: 90.5, cy: 84, r: 3.5, fill: '#FF6B7A' }
      );
      frontShapes.push(baseCap);
      break;

    case 'crown_braid':
      backShapes.push({
        kind: 'rect',
        x: 27,
        y: 23,
        width: 66,
        height: 46,
        rx: 22,
        fill: hairColor,
      });
      frontShapes.push(
        baseCap,
        { kind: 'circle', cx: 40, cy: 23, r: 6.5, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 50, cy: 19, r: 6.5, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 60, cy: 18, r: 6.8, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 70, cy: 19, r: 6.5, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 80, cy: 23, r: 6.5, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2 }
      );
      break;

    case 'bun_top':
      backShapes.push({
        kind: 'circle',
        cx: 60,
        cy: 13,
        r: 13,
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.3,
      });
      frontShapes.push(
        baseCap,
        {
          kind: 'rect',
          x: 50,
          y: 19,
          width: 20,
          height: 5,
          rx: 2.5,
          fill: '#FF6B7A',
          stroke: INK_STROKE,
          strokeWidth: 1.5,
        }
      );
      break;

    case 'space_buns':
      backShapes.push(
        { kind: 'circle', cx: 34, cy: 19, r: 12, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.3 },
        { kind: 'circle', cx: 86, cy: 19, r: 12, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.3 }
      );
      frontShapes.push(baseCap);
      break;

    case 'pigtails':
      backShapes.push(
        { kind: 'circle', cx: 24, cy: 44, r: 14, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.3 },
        { kind: 'circle', cx: 96, cy: 44, r: 14, fill: hairColor, stroke: INK_STROKE, strokeWidth: 2.3 },
        { kind: 'circle', cx: 31, cy: 38, r: 3.8, fill: '#FFB830', stroke: INK_STROKE, strokeWidth: 1.5 },
        { kind: 'circle', cx: 89, cy: 38, r: 3.8, fill: '#FFB830', stroke: INK_STROKE, strokeWidth: 1.5 }
      );
      frontShapes.push(baseCap);
      break;

    case 'ponytail':
      backShapes.push({
        kind: 'path',
        d: 'M 83 30 C 102 32, 108 56, 98 76 C 90 74, 84 64, 83 45 Z',
        fill: hairColor,
        stroke: INK_STROKE,
        strokeWidth: 2.3,
        lineJoin: 'round',
      });
      frontShapes.push(
        baseCap,
        { kind: 'circle', cx: 85, cy: 32, r: 4.2, fill: '#54B8FF', stroke: INK_STROKE, strokeWidth: 1.6 }
      );
      break;
  }

  return [
    {
      id: `hair_back_${hairStyle}`,
      group: 'backHair',
      zIndex: 12,
      shapes: backShapes,
    },
    {
      id: `hair_front_${hairStyle}`,
      group: 'frontHair',
      zIndex: 70,
      shapes: frontShapes,
    },
  ];
}
