import {
  ExpressionId,
  EyebrowStyleId,
  FaceMarkId,
  FaceShapeId,
  FrecklesId,
  NoseStyleId,
} from '../../../types/game';
import { CharacterLayer, EYE_INK, INK_STROKE, SvgPrimitive, shiftHexColor } from '../layerTypes';

export const FACE_ASSET_DIRECTORY = '/assets/characters/faces';

export const FACE_SHAPES: { id: FaceShapeId; name: string }[] = [
  { id: 'round', name: 'Redondinho' },
  { id: 'oval', name: 'Suave Oval' },
  { id: 'chubby', name: 'Bochechudo' },
  { id: 'heart', name: 'Coração' },
];

export const EYEBROW_STYLES: { id: EyebrowStyleId; name: string }[] = [
  { id: 'soft_arc', name: 'Arco Suave' },
  { id: 'thick_cute', name: 'Fofinhas' },
  { id: 'raised', name: 'Curiosas' },
  { id: 'straight', name: 'Retinhas' },
  { id: 'none', name: 'Sem Sobrancelha' },
];

export const NOSE_STYLES: { id: NoseStyleId; name: string }[] = [
  { id: 'button', name: 'Botãozinho' },
  { id: 'round', name: 'Redondinho' },
  { id: 'tiny_dot', name: 'Pontinho' },
  { id: 'upturned', name: 'Arrebitado' },
];

export const FRECKLE_OPTIONS: { id: FrecklesId; name: string }[] = [
  { id: 'none', name: 'Sem Sardas' },
  { id: 'light', name: 'Pouquinhas' },
  { id: 'dense', name: 'Bem Pintadinho' },
];

export const FACE_MARK_OPTIONS: { id: FaceMarkId; name: string }[] = [
  { id: 'none', name: 'Sem Marca' },
  { id: 'blush_hearts', name: 'Corações' },
  { id: 'star_sticker', name: 'Estrelinha' },
  { id: 'bandaid', name: 'Curativo Fofo' },
  { id: 'rainbow_cheek', name: 'Arco-Íris' },
  { id: 'sparkle_dots', name: 'Brilhinhos' },
];

export function getHeadShapes(faceShape: FaceShapeId, skinTone: string): SvgPrimitive[] {
  const ears: SvgPrimitive[] = [
    {
      kind: 'circle',
      cx: 30,
      cy: 49,
      r: 6.5,
      fill: skinTone,
      stroke: INK_STROKE,
      strokeWidth: 2.5,
    },
    {
      kind: 'circle',
      cx: 90,
      cy: 49,
      r: 6.5,
      fill: skinTone,
      stroke: INK_STROKE,
      strokeWidth: 2.5,
    },
    {
      kind: 'circle',
      cx: 30,
      cy: 49,
      r: 3,
      fill: shiftHexColor(skinTone, -22),
    },
    {
      kind: 'circle',
      cx: 90,
      cy: 49,
      r: 3,
      fill: shiftHexColor(skinTone, -22),
    },
  ];

  let headMain: SvgPrimitive;
  switch (faceShape) {
    case 'oval':
      headMain = {
        kind: 'ellipse',
        cx: 60,
        cy: 47,
        rx: 27,
        ry: 30.5,
        fill: skinTone,
        stroke: INK_STROKE,
        strokeWidth: 3,
      };
      break;
    case 'chubby':
      headMain = {
        kind: 'path',
        d: 'M 32 45 C 32 25, 44 17, 60 17 C 76 17, 88 25, 88 45 C 91 61, 81 76, 60 76 C 39 76, 29 61, 32 45 Z',
        fill: skinTone,
        stroke: INK_STROKE,
        strokeWidth: 3,
        lineJoin: 'round',
      };
      break;
    case 'heart':
      headMain = {
        kind: 'path',
        d: 'M 31 44 C 31 25, 43 17, 60 17 C 77 17, 89 25, 89 44 C 89 60, 74 75, 60 76 C 46 75, 31 60, 31 44 Z',
        fill: skinTone,
        stroke: INK_STROKE,
        strokeWidth: 3,
        lineJoin: 'round',
      };
      break;
    case 'round':
    default:
      headMain = {
        kind: 'circle',
        cx: 60,
        cy: 47,
        r: 29.5,
        fill: skinTone,
        stroke: INK_STROKE,
        strokeWidth: 3,
      };
      break;
  }

  return [
    ...ears,
    headMain,
    {
      kind: 'ellipse',
      cx: 49,
      cy: 31,
      rx: 8.5,
      ry: 4.5,
      rotateDeg: -15,
      fill: 'rgba(255, 255, 255, 0.28)',
    },
  ];
}

export function buildFaceLayers(params: {
  skinTone: string;
  faceShape: FaceShapeId;
  eyebrowStyle: EyebrowStyleId;
  hairColor: string;
  noseStyle: NoseStyleId;
  expression: ExpressionId;
  freckles: FrecklesId;
  faceMark: FaceMarkId;
}): CharacterLayer[] {
  const {
    skinTone,
    faceShape,
    eyebrowStyle,
    hairColor,
    noseStyle,
    expression,
    freckles,
    faceMark,
  } = params;

  const browColor = shiftHexColor(hairColor, -24);
  const noseShade = shiftHexColor(skinTone, -28);

  const cheekOpacity = expression === 'shy' || expression === 'love' ? 0.65 : 0.42;
  const details: SvgPrimitive[] = [
    {
      kind: 'ellipse',
      cx: 42.5,
      cy: 55,
      rx: 6.2,
      ry: 3.8,
      fill: `rgba(255, 118, 138, ${cheekOpacity})`,
    },
    {
      kind: 'ellipse',
      cx: 77.5,
      cy: 55,
      rx: 6.2,
      ry: 3.8,
      fill: `rgba(255, 118, 138, ${cheekOpacity})`,
    },
  ];

  // Eyebrows
  if (eyebrowStyle === 'soft_arc') {
    details.push(
      { kind: 'path', d: 'M 44 37 Q 49.5 34 55 37', stroke: browColor, strokeWidth: 2.2, lineCap: 'round', fill: 'none' },
      { kind: 'path', d: 'M 65 37 Q 70.5 34 76 37', stroke: browColor, strokeWidth: 2.2, lineCap: 'round', fill: 'none' }
    );
  } else if (eyebrowStyle === 'thick_cute') {
    details.push(
      { kind: 'path', d: 'M 44 37.5 Q 49.5 34.5 55 37.5', stroke: browColor, strokeWidth: 3.4, lineCap: 'round', fill: 'none' },
      { kind: 'path', d: 'M 65 37.5 Q 70.5 34.5 76 37.5', stroke: browColor, strokeWidth: 3.4, lineCap: 'round', fill: 'none' }
    );
  } else if (eyebrowStyle === 'raised') {
    const raiseOffset = expression === 'surprised' ? -2 : 0;
    details.push(
      { kind: 'path', d: `M 44 ${36 + raiseOffset} Q 49.5 ${31 + raiseOffset} 55 ${35 + raiseOffset}`, stroke: browColor, strokeWidth: 2.3, lineCap: 'round', fill: 'none' },
      { kind: 'path', d: `M 65 ${35 + raiseOffset} Q 70.5 ${31 + raiseOffset} 76 ${36 + raiseOffset}`, stroke: browColor, strokeWidth: 2.3, lineCap: 'round', fill: 'none' }
    );
  } else if (eyebrowStyle === 'straight') {
    details.push(
      { kind: 'line', x1: 44, y1: 36.5, x2: 55, y2: 36.5, stroke: browColor, strokeWidth: 2.4, lineCap: 'round' },
      { kind: 'line', x1: 65, y1: 36.5, x2: 76, y2: 36.5, stroke: browColor, strokeWidth: 2.4, lineCap: 'round' }
    );
  }

  // Nose
  if (noseStyle === 'button') {
    details.push({
      kind: 'path',
      d: 'M 58.5 51.5 Q 60 53.5 61.5 51.5',
      stroke: noseShade,
      strokeWidth: 2.2,
      lineCap: 'round',
      fill: 'none',
    });
  } else if (noseStyle === 'round') {
    details.push({
      kind: 'ellipse',
      cx: 60,
      cy: 51.5,
      rx: 2.8,
      ry: 2.1,
      fill: noseShade,
    });
  } else if (noseStyle === 'tiny_dot') {
    details.push({
      kind: 'circle',
      cx: 60,
      cy: 51.5,
      r: 1.5,
      fill: EYE_INK,
      opacity: 0.65,
    });
  } else if (noseStyle === 'upturned') {
    details.push({
      kind: 'path',
      d: 'M 58.5 52 L 60.5 49.5 L 62 52',
      stroke: noseShade,
      strokeWidth: 2,
      lineCap: 'round',
      lineJoin: 'round',
      fill: 'none',
    });
  }

  // Freckles
  if (freckles === 'light' || freckles === 'dense') {
    const spots = [
      [41, 52],
      [44.5, 53.5],
      [79, 52],
      [75.5, 53.5],
    ];
    if (freckles === 'dense') {
      spots.push([42.5, 55.5], [46, 51.5], [77.5, 55.5], [74, 51.5]);
    }
    spots.forEach(([fx, fy]) => {
      details.push({ kind: 'circle', cx: fx, cy: fy, r: 1.05, fill: '#B66B49', opacity: 0.75 });
    });
  }

  // Decorative face marks
  if (faceMark === 'blush_hearts') {
    details.push(
      { kind: 'path', d: 'M 40 53 C 40 51.3, 42.5 51.3, 42.5 53 C 42.5 51.3, 45 51.3, 45 53 C 45 55, 42.5 57, 42.5 57 C 42.5 57, 40 55, 40 53 Z', fill: '#FF5B73' },
      { kind: 'path', d: 'M 75 53 C 75 51.3, 77.5 51.3, 77.5 53 C 77.5 51.3, 80 51.3, 80 53 C 80 55, 77.5 57, 77.5 57 C 77.5 57, 75 55, 75 53 Z', fill: '#FF5B73' }
    );
  } else if (faceMark === 'star_sticker') {
    details.push({
      kind: 'path',
      d: 'M 78 50 L 79.4 53 L 82.6 53.3 L 80.1 55.5 L 80.8 58.6 L 78 57 L 75.2 58.6 L 75.9 55.5 L 73.4 53.3 L 76.6 53 Z',
      fill: '#FFB830',
      stroke: INK_STROKE,
      strokeWidth: 1,
    });
  } else if (faceMark === 'bandaid') {
    details.push(
      { kind: 'rect', x: 72, y: 51, width: 11, height: 5.5, rx: 2.5, fill: '#FFD6A5', stroke: INK_STROKE, strokeWidth: 1.2, rotateDeg: -14 },
      { kind: 'circle', cx: 77.5, cy: 53.5, r: 0.8, fill: '#D98A54' }
    );
  } else if (faceMark === 'rainbow_cheek') {
    details.push(
      { kind: 'path', d: 'M 73 56 Q 77.5 50 82 56', stroke: '#FF6B7A', strokeWidth: 2, fill: 'none', lineCap: 'round' },
      { kind: 'path', d: 'M 74 57.5 Q 77.5 52.5 81 57.5', stroke: '#FFB830', strokeWidth: 1.8, fill: 'none', lineCap: 'round' },
      { kind: 'path', d: 'M 75 59 Q 77.5 55 80 59', stroke: '#54B8FF', strokeWidth: 1.6, fill: 'none', lineCap: 'round' }
    );
  } else if (faceMark === 'sparkle_dots') {
    details.push(
      { kind: 'circle', cx: 40, cy: 52, r: 1.6, fill: '#FFD447' },
      { kind: 'circle', cx: 44, cy: 56, r: 1.2, fill: '#54B8FF' },
      { kind: 'circle', cx: 80, cy: 52, r: 1.6, fill: '#FFD447' },
      { kind: 'circle', cx: 76, cy: 56, r: 1.2, fill: '#9E7BFF' }
    );
  }

  return [
    {
      id: `face_head_${faceShape}`,
      group: 'head',
      zIndex: 50,
      shapes: getHeadShapes(faceShape, skinTone),
    },
    {
      id: 'face_details',
      group: 'faceDetails',
      zIndex: 55,
      shapes: details,
    },
  ];
}
