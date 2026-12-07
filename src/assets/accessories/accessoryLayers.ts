import { BagId, EarringsId, GlassesId, HatId, NecklaceId } from '../../types/game';
import { CharacterLayer, INK_STROKE, SvgPrimitive } from '../characters/layerTypes';

export const ACCESSORIES_ASSET_DIRECTORY = '/assets/accessories';

export const HAT_ITEMS: { id: HatId; name: string }[] = [
  { id: 'none', name: 'Sem Chapéu' },
  { id: 'bow', name: 'Laço Gigante' },
  { id: 'double_bows', name: 'Dois Lacinhos' },
  { id: 'sun_hat', name: 'Chapéu de Sol' },
  { id: 'beret', name: 'Boina' },
  { id: 'cap', name: 'Boné' },
  { id: 'chef_hat', name: 'Chapéu de Chef' },
  { id: 'crown', name: 'Coroa Dourada' },
  { id: 'bunny_headband', name: 'Tiara Orelhinhas' },
];

export const GLASSES_ITEMS: { id: GlassesId; name: string }[] = [
  { id: 'none', name: 'Sem Óculos' },
  { id: 'round_glasses', name: 'Óculos Redondos' },
  { id: 'heart_glasses', name: 'Óculos Coração' },
  { id: 'star_glasses', name: 'Óculos Estrela' },
  { id: 'sunglasses', name: 'Óculos de Sol' },
];

export const EARRINGS_ITEMS: { id: EarringsId; name: string }[] = [
  { id: 'none', name: 'Sem Brincos' },
  { id: 'pearl_studs', name: 'Pérolas' },
  { id: 'star_drops', name: 'Estrelinhas' },
  { id: 'heart_hoops', name: 'Argolinhas' },
];

export const NECKLACE_ITEMS: { id: NecklaceId; name: string }[] = [
  { id: 'none', name: 'Sem Colar' },
  { id: 'pearl_necklace', name: 'Colar de Pérolas' },
  { id: 'heart_pendant', name: 'Pingente Coração' },
  { id: 'scarf', name: 'Cachecol Fofo' },
  { id: 'rainbow_choker', name: 'Gargantilha Arco-Íris' },
];

export const BAG_ITEMS: { id: BagId; name: string }[] = [
  { id: 'none', name: 'Sem Bolsa' },
  { id: 'star_backpack', name: 'Mochila Estrela' },
  { id: 'wing_backpack', name: 'Mochila Asinhas' },
  { id: 'bear_satchel', name: 'Bolsa Ursinho' },
  { id: 'tote_bag', name: 'Sacola Colorida' },
  { id: 'heart_purse', name: 'Bolsinha Coração' },
];

export function buildAccessoryLayers(params: {
  hat: HatId;
  glasses: GlassesId;
  earrings: EarringsId;
  necklace: NecklaceId;
  bag: BagId;
}): CharacterLayer[] {
  const layers: CharacterLayer[] = [];

  // 1. Bags / Backpacks (behind body or side)
  if (params.bag !== 'none') {
    const bagShapes: SvgPrimitive[] = [];
    if (params.bag === 'star_backpack') {
      bagShapes.push(
        { kind: 'rect', x: 30, y: 78, width: 60, height: 38, rx: 14, fill: '#FFB830', stroke: INK_STROKE, strokeWidth: 2.8 }
      );
    } else if (params.bag === 'wing_backpack') {
      bagShapes.push(
        { kind: 'ellipse', cx: 29, cy: 86, rx: 14, ry: 9, rotateDeg: -22, fill: '#FFFDF7', stroke: INK_STROKE, strokeWidth: 2.4 },
        { kind: 'ellipse', cx: 91, cy: 86, rx: 14, ry: 9, rotateDeg: 22, fill: '#FFFDF7', stroke: INK_STROKE, strokeWidth: 2.4 }
      );
    } else if (params.bag === 'bear_satchel') {
      bagShapes.push(
        { kind: 'circle', cx: 79, cy: 90, r: 5, fill: '#C98A5B', stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'circle', cx: 94, cy: 90, r: 5, fill: '#C98A5B', stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'rect', x: 74, y: 92, width: 24, height: 26, rx: 9, fill: '#C98A5B', stroke: INK_STROKE, strokeWidth: 2.5 }
      );
    } else if (params.bag === 'tote_bag') {
      bagShapes.push(
        { kind: 'rect', x: 76, y: 90, width: 22, height: 28, rx: 6, fill: '#4CD1A2', stroke: INK_STROKE, strokeWidth: 2.5 }
      );
    } else if (params.bag === 'heart_purse') {
      bagShapes.push(
        { kind: 'path', d: 'M 77 99 C 77 92, 86 92, 86 99 C 86 92, 95 92, 95 99 C 95 107, 86 114, 86 114 C 86 114, 77 107, 77 99 Z', fill: '#FF6B7A', stroke: INK_STROKE, strokeWidth: 2.4 }
      );
    }
    layers.push({ id: `bag_${params.bag}`, group: 'backBag', zIndex: 8, shapes: bagShapes });
  }

  // 2. Necklaces & Scarves
  if (params.necklace !== 'none') {
    const neckShapes: SvgPrimitive[] = [];
    if (params.necklace === 'scarf') {
      neckShapes.push(
        { kind: 'rect', x: 42, y: 71, width: 36, height: 11, rx: 5.5, fill: '#FF6B7A', stroke: INK_STROKE, strokeWidth: 2 },
        { kind: 'rect', x: 64, y: 77, width: 11, height: 18, rx: 4, fill: '#FF6B7A', stroke: INK_STROKE, strokeWidth: 2 }
      );
    } else if (params.necklace === 'pearl_necklace') {
      [48, 54, 60, 66, 72].forEach((px, idx) => {
        neckShapes.push({
          kind: 'circle',
          cx: px,
          cy: 75 + (idx === 2 ? 3 : idx === 1 || idx === 3 ? 1.8 : 0),
          r: 2.8,
          fill: '#FFFDF7',
          stroke: INK_STROKE,
          strokeWidth: 1.3,
        });
      });
    } else if (params.necklace === 'heart_pendant') {
      neckShapes.push(
        { kind: 'path', d: 'M 47 73 Q 60 83 73 73', stroke: '#FFD447', strokeWidth: 2, fill: 'none' },
        { kind: 'path', d: 'M 56.5 79.5 C 56.5 77.5, 60 77.5, 60 79.5 C 60 77.5, 63.5 77.5, 63.5 79.5 C 63.5 82, 60 84.5, 60 84.5 C 60 84.5, 56.5 82, 56.5 79.5 Z', fill: '#FF5E7E', stroke: INK_STROKE, strokeWidth: 1.3 }
      );
    } else if (params.necklace === 'rainbow_choker') {
      neckShapes.push(
        { kind: 'rect', x: 48, y: 72, width: 24, height: 5, rx: 2.5, fill: '#9E7BFF', stroke: INK_STROKE, strokeWidth: 1.5 },
        { kind: 'circle', cx: 60, cy: 76, r: 2.8, fill: '#FFB830', stroke: INK_STROKE, strokeWidth: 1.2 }
      );
    }
    layers.push({ id: `necklace_${params.necklace}`, group: 'necklace', zIndex: 48, shapes: neckShapes });
  }

  // 3. Earrings
  if (params.earrings !== 'none') {
    const earShapes: SvgPrimitive[] = [];
    if (params.earrings === 'pearl_studs') {
      earShapes.push(
        { kind: 'circle', cx: 29, cy: 54, r: 3, fill: '#FFFDF7', stroke: INK_STROKE, strokeWidth: 1.4 },
        { kind: 'circle', cx: 91, cy: 54, r: 3, fill: '#FFFDF7', stroke: INK_STROKE, strokeWidth: 1.4 }
      );
    } else if (params.earrings === 'star_drops') {
      earShapes.push(
        { kind: 'circle', cx: 28.5, cy: 56, r: 3.4, fill: '#FFD447', stroke: INK_STROKE, strokeWidth: 1.4 },
        { kind: 'circle', cx: 91.5, cy: 56, r: 3.4, fill: '#FFD447', stroke: INK_STROKE, strokeWidth: 1.4 }
      );
    } else if (params.earrings === 'heart_hoops') {
      earShapes.push(
        { kind: 'circle', cx: 28.5, cy: 56, r: 3.8, fill: 'none', stroke: '#FF6B7A', strokeWidth: 2.2 },
        { kind: 'circle', cx: 91.5, cy: 56, r: 3.8, fill: 'none', stroke: '#FF6B7A', strokeWidth: 2.2 }
      );
    }
    layers.push({ id: `earrings_${params.earrings}`, group: 'earrings', zIndex: 53, shapes: earShapes });
  }

  // 4. Glasses
  if (params.glasses !== 'none') {
    const glShapes: SvgPrimitive[] = [];
    if (params.glasses === 'round_glasses') {
      glShapes.push(
        { kind: 'circle', cx: 50, cy: 46, r: 8, fill: 'rgba(255,255,255,0.2)', stroke: INK_STROKE, strokeWidth: 2.3 },
        { kind: 'circle', cx: 70, cy: 46, r: 8, fill: 'rgba(255,255,255,0.2)', stroke: INK_STROKE, strokeWidth: 2.3 },
        { kind: 'line', x1: 58, y1: 46, x2: 62, y2: 46, stroke: INK_STROKE, strokeWidth: 2.3 }
      );
    } else if (params.glasses === 'heart_glasses') {
      glShapes.push(
        { kind: 'circle', cx: 50, cy: 46, r: 8, fill: 'rgba(255,107,122,0.18)', stroke: '#FF5E7E', strokeWidth: 2.4 },
        { kind: 'circle', cx: 70, cy: 46, r: 8, fill: 'rgba(255,107,122,0.18)', stroke: '#FF5E7E', strokeWidth: 2.4 },
        { kind: 'line', x1: 58, y1: 46, x2: 62, y2: 46, stroke: '#FF5E7E', strokeWidth: 2.3 }
      );
    } else if (params.glasses === 'star_glasses') {
      glShapes.push(
        { kind: 'rect', x: 42, y: 39, width: 16, height: 13, rx: 5, fill: 'rgba(255,212,71,0.22)', stroke: '#FFB830', strokeWidth: 2.4 },
        { kind: 'rect', x: 62, y: 39, width: 16, height: 13, rx: 5, fill: 'rgba(255,212,71,0.22)', stroke: '#FFB830', strokeWidth: 2.4 },
        { kind: 'line', x1: 58, y1: 45, x2: 62, y2: 45, stroke: '#FFB830', strokeWidth: 2.4 }
      );
    } else if (params.glasses === 'sunglasses') {
      glShapes.push(
        { kind: 'rect', x: 41, y: 40, width: 17, height: 12, rx: 5, fill: '#2B2435', stroke: '#FFFFFF', strokeWidth: 1.8 },
        { kind: 'rect', x: 62, y: 40, width: 17, height: 12, rx: 5, fill: '#2B2435', stroke: '#FFFFFF', strokeWidth: 1.8 },
        { kind: 'line', x1: 58, y1: 45, x2: 62, y2: 45, stroke: '#2B2435', strokeWidth: 2.4 }
      );
    }
    layers.push({ id: `glasses_${params.glasses}`, group: 'glasses', zIndex: 75, shapes: glShapes });
  }

  // 5. Hats & Bows
  if (params.hat !== 'none') {
    const hatShapes: SvgPrimitive[] = [];
    switch (params.hat) {
      case 'bow':
        hatShapes.push(
          { kind: 'ellipse', cx: 51, cy: 17, rx: 9, ry: 6, rotateDeg: -18, fill: '#FF6B7A', stroke: INK_STROKE, strokeWidth: 1.8 },
          { kind: 'ellipse', cx: 69, cy: 17, rx: 9, ry: 6, rotateDeg: 18, fill: '#FF6B7A', stroke: INK_STROKE, strokeWidth: 1.8 },
          { kind: 'circle', cx: 60, cy: 17, r: 4, fill: '#FFB830', stroke: INK_STROKE, strokeWidth: 1.5 }
        );
        break;
      case 'double_bows':
        hatShapes.push(
          { kind: 'ellipse', cx: 36, cy: 26, rx: 7, ry: 4.5, rotateDeg: -22, fill: '#9E7BFF', stroke: INK_STROKE, strokeWidth: 1.6 },
          { kind: 'ellipse', cx: 84, cy: 26, rx: 7, ry: 4.5, rotateDeg: 22, fill: '#9E7BFF', stroke: INK_STROKE, strokeWidth: 1.6 },
          { kind: 'circle', cx: 36, cy: 26, r: 2.6, fill: '#FFB830' },
          { kind: 'circle', cx: 84, cy: 26, r: 2.6, fill: '#FFB830' }
        );
        break;
      case 'cap':
        hatShapes.push(
          { kind: 'path', d: 'M 36 24 A 24 24 0 0 1 84 24 Z', fill: '#54B8FF', stroke: INK_STROKE, strokeWidth: 2.3 },
          { kind: 'rect', x: 58, y: 19, width: 30, height: 7, rx: 3.5, fill: '#54B8FF', stroke: INK_STROKE, strokeWidth: 2.2 }
        );
        break;
      case 'beret':
        hatShapes.push({
          kind: 'ellipse',
          cx: 58,
          cy: 19,
          rx: 26,
          ry: 10,
          rotateDeg: -8,
          fill: '#FF6B7A',
          stroke: INK_STROKE,
          strokeWidth: 2.4,
        });
        break;
      case 'sun_hat':
        hatShapes.push(
          { kind: 'ellipse', cx: 60, cy: 22, rx: 36, ry: 8, fill: '#F7C97E', stroke: INK_STROKE, strokeWidth: 2.2 },
          { kind: 'path', d: 'M 42 20 A 18 18 0 0 1 78 20 Z', fill: '#F7C97E', stroke: INK_STROKE, strokeWidth: 2.2 }
        );
        break;
      case 'chef_hat':
        hatShapes.push(
          { kind: 'circle', cx: 50, cy: 11, r: 10, fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 2.2 },
          { kind: 'circle', cx: 70, cy: 11, r: 10, fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 2.2 },
          { kind: 'circle', cx: 60, cy: 8, r: 11, fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 2.2 },
          { kind: 'rect', x: 42, y: 13, width: 36, height: 14, rx: 4, fill: '#FFFFFF', stroke: INK_STROKE, strokeWidth: 2.2 }
        );
        break;
      case 'crown':
        hatShapes.push({
          kind: 'path',
          d: 'M 44 23 L 44 10 L 52 16 L 60 7 L 68 16 L 76 10 L 76 23 Z',
          fill: '#FFD447',
          stroke: INK_STROKE,
          strokeWidth: 2.2,
          lineJoin: 'round',
        });
        break;
      case 'bunny_headband':
        hatShapes.push(
          { kind: 'ellipse', cx: 47, cy: 11, rx: 5.5, ry: 12, rotateDeg: -10, fill: '#FFFDF7', stroke: INK_STROKE, strokeWidth: 2.2 },
          { kind: 'ellipse', cx: 73, cy: 11, rx: 5.5, ry: 12, rotateDeg: 10, fill: '#FFFDF7', stroke: INK_STROKE, strokeWidth: 2.2 },
          { kind: 'ellipse', cx: 47, cy: 11, rx: 2.6, ry: 7, rotateDeg: -10, fill: '#FF9EAA' },
          { kind: 'ellipse', cx: 73, cy: 11, rx: 2.6, ry: 7, rotateDeg: 10, fill: '#FF9EAA' }
        );
        break;
    }
    layers.push({ id: `hat_${params.hat}`, group: 'hat', zIndex: 80, shapes: hatShapes });
  }

  return layers;
}
