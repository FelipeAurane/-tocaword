import { CharacterAnimationState, CharacterConfig } from '../../types/game';
import { buildAccessoryLayers } from '../accessories/accessoryLayers';
import { buildBottomLayers } from '../clothing/bottoms/bottomLayers';
import { buildDressLayers } from '../clothing/dresses/dressLayers';
import { buildShoeLayers } from '../clothing/shoes/shoeLayers';
import { buildTopLayers } from '../clothing/tops/topLayers';
import { buildBodyLayers } from './bodies/bodyLayers';
import { buildEyeLayers } from './eyes/eyeLayers';
import { buildFaceLayers } from './faces/faceLayers';
import { buildHairLayers } from './hair/hairLayers';
import { CharacterLayer, SvgPrimitive } from './layerTypes';
import { buildMouthLayers } from './mouths/mouthLayers';

export function assembleCharacterLayers(
  char: CharacterConfig,
  animState: CharacterAnimationState = 'idle'
): CharacterLayer[] {
  const isDressMode = char.dressId && char.dressId !== 'none';

  const clothingLayers: CharacterLayer[] = isDressMode
    ? buildDressLayers(char.dressId, char.topColor, char.bottomColor)
    : [
        ...buildBottomLayers(char.bottomId === 'none' ? 'bot_pants_jeans' : char.bottomId, char.bottomColor),
        ...buildTopLayers(char.topId === 'none' ? 'top_tee_classic' : char.topId, char.topColor),
      ];

  const layers: CharacterLayer[] = [
    ...buildBodyLayers(char.skinTone, animState),
    ...buildShoeLayers(char.shoesId || 'shoes_sneakers', char.shoesColor),
    ...clothingLayers,
    ...buildHairLayers(char.hairStyle, char.hairColor),
    ...buildFaceLayers({
      skinTone: char.skinTone,
      faceShape: char.faceShape || 'round',
      eyebrowStyle: char.eyebrowStyle || 'soft_arc',
      hairColor: char.hairColor,
      noseStyle: char.noseStyle || 'button',
      expression: char.expression,
      freckles: char.freckles || 'none',
      faceMark: char.faceMark || 'none',
    }),
    ...buildEyeLayers({
      eyeStyle: char.eyeStyle,
      eyeColor: char.eyeColor || '#2B2435',
      expression: char.expression,
      animState,
    }),
    ...buildMouthLayers({
      mouthStyle: char.mouthStyle || 'smile',
      expression: char.expression,
      animState,
    }),
    ...buildAccessoryLayers({
      hat: char.hat,
      glasses: char.glasses || 'none',
      earrings: char.earrings || 'none',
      necklace: char.necklace || 'none',
      bag: char.bag,
    }),
  ];

  return layers.sort((a, b) => a.zIndex - b.zIndex);
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawPrimitiveToCanvas(ctx: CanvasRenderingContext2D, shape: SvgPrimitive) {
  ctx.save();
  if (shape.opacity !== undefined) {
    ctx.globalAlpha *= shape.opacity;
  }

  switch (shape.kind) {
    case 'path': {
      const path2d = new Path2D(shape.d);
      ctx.lineCap = shape.lineCap || 'butt';
      ctx.lineJoin = shape.lineJoin || 'miter';
      if (shape.fill && shape.fill !== 'none') {
        ctx.fillStyle = shape.fill;
        ctx.fill(path2d);
      }
      if (shape.stroke && shape.strokeWidth) {
        ctx.strokeStyle = shape.stroke;
        ctx.lineWidth = shape.strokeWidth;
        ctx.stroke(path2d);
      }
      break;
    }

    case 'circle': {
      ctx.beginPath();
      ctx.arc(shape.cx, shape.cy, shape.r, 0, Math.PI * 2);
      if (shape.fill && shape.fill !== 'none') {
        ctx.fillStyle = shape.fill;
        ctx.fill();
      }
      if (shape.stroke && shape.strokeWidth) {
        ctx.strokeStyle = shape.stroke;
        ctx.lineWidth = shape.strokeWidth;
        ctx.stroke();
      }
      break;
    }

    case 'ellipse': {
      ctx.beginPath();
      const rot = shape.rotateDeg ? (shape.rotateDeg * Math.PI) / 180 : 0;
      ctx.ellipse(shape.cx, shape.cy, shape.rx, shape.ry, rot, 0, Math.PI * 2);
      if (shape.fill && shape.fill !== 'none') {
        ctx.fillStyle = shape.fill;
        ctx.fill();
      }
      if (shape.stroke && shape.strokeWidth) {
        ctx.strokeStyle = shape.stroke;
        ctx.lineWidth = shape.strokeWidth;
        ctx.stroke();
      }
      break;
    }

    case 'rect': {
      if (shape.rotateDeg) {
        const cx = shape.x + shape.width / 2;
        const cy = shape.y + shape.height / 2;
        ctx.translate(cx, cy);
        ctx.rotate((shape.rotateDeg * Math.PI) / 180);
        ctx.translate(-cx, -cy);
      }
      drawRoundedRectPath(ctx, shape.x, shape.y, shape.width, shape.height, shape.rx || 0);
      if (shape.fill && shape.fill !== 'none') {
        ctx.fillStyle = shape.fill;
        ctx.fill();
      }
      if (shape.stroke && shape.strokeWidth) {
        ctx.strokeStyle = shape.stroke;
        ctx.lineWidth = shape.strokeWidth;
        ctx.stroke();
      }
      break;
    }

    case 'line': {
      ctx.beginPath();
      ctx.moveTo(shape.x1, shape.y1);
      ctx.lineTo(shape.x2, shape.y2);
      ctx.strokeStyle = shape.stroke;
      ctx.lineWidth = shape.strokeWidth || 2;
      ctx.lineCap = shape.lineCap || 'round';
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

export function drawCharacterToCanvas(
  ctx: CanvasRenderingContext2D,
  char: CharacterConfig,
  width: number,
  height: number,
  animState: CharacterAnimationState = 'idle'
) {
  ctx.save();
  const scaleX = width / 120;
  const scaleY = height / 160;
  ctx.scale(scaleX, scaleY);

  const layers = assembleCharacterLayers(char, animState);
  for (const layer of layers) {
    for (const shape of layer.shapes) {
      drawPrimitiveToCanvas(ctx, shape);
    }
  }

  ctx.restore();
}
