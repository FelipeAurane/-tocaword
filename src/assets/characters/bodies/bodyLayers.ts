import { CharacterAnimationState } from '../../../types/game';
import { CharacterLayer, INK_STROKE, shiftHexColor } from '../layerTypes';

export const BODY_ASSET_DIRECTORY = '/assets/characters/bodies';

export function buildBodyLayers(
  skinTone: string,
  animState: CharacterAnimationState = 'idle'
): CharacterLayer[] {
  const neckShade = shiftHexColor(skinTone, -18);
  const leftArmRaised = animState === 'dance' || animState === 'celebrate';
  const rightArmRaised = animState === 'wave' || animState === 'dance' || animState === 'celebrate';

  return [
    {
      id: 'body_shadow',
      group: 'shadow',
      zIndex: 0,
      shapes: [
        {
          kind: 'ellipse',
          cx: 60,
          cy: 149,
          rx: 30,
          ry: 7.5,
          fill: 'rgba(59, 46, 62, 0.16)',
        },
      ],
    },
    {
      id: 'body_left_leg',
      group: 'leftLeg',
      zIndex: 20,
      shapes: [
        {
          kind: 'rect',
          x: 44,
          y: 112,
          width: 11.5,
          height: 25,
          rx: 5.5,
          fill: skinTone,
          stroke: INK_STROKE,
          strokeWidth: 2.2,
        },
      ],
    },
    {
      id: 'body_right_leg',
      group: 'rightLeg',
      zIndex: 20,
      shapes: [
        {
          kind: 'rect',
          x: 64.5,
          y: 112,
          width: 11.5,
          height: 25,
          rx: 5.5,
          fill: skinTone,
          stroke: INK_STROKE,
          strokeWidth: 2.2,
        },
      ],
    },
    {
      id: 'body_neck_torso',
      group: 'arms',
      zIndex: 25,
      shapes: [
        {
          kind: 'rect',
          x: 53,
          y: 67,
          width: 14,
          height: 12,
          rx: 6,
          fill: neckShade,
          stroke: INK_STROKE,
          strokeWidth: 2.2,
        },
      ],
    },
    {
      id: 'body_left_arm',
      group: 'leftArm',
      zIndex: 45,
      shapes: leftArmRaised
        ? [
            {
              kind: 'rect',
              x: 22,
              y: 56,
              width: 11.5,
              height: 24,
              rx: 5.75,
              rotateDeg: -36,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.4,
            },
            {
              kind: 'circle',
              cx: 21,
              cy: 56,
              r: 4.8,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.2,
            },
          ]
        : [
            {
              kind: 'rect',
              x: 29,
              y: 76,
              width: 11.5,
              height: 26,
              rx: 5.75,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.4,
            },
            {
              kind: 'circle',
              cx: 34.75,
              cy: 101,
              r: 4.8,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.2,
            },
          ],
    },
    {
      id: 'body_right_arm',
      group: 'rightArm',
      zIndex: 45,
      shapes: rightArmRaised
        ? [
            {
              kind: 'rect',
              x: 86.5,
              y: 52,
              width: 11.5,
              height: 25,
              rx: 5.75,
              rotateDeg: 38,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.4,
            },
            {
              kind: 'circle',
              cx: 99,
              cy: 52,
              r: 5,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.2,
            },
          ]
        : [
            {
              kind: 'rect',
              x: 79.5,
              y: 76,
              width: 11.5,
              height: 26,
              rx: 5.75,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.4,
            },
            {
              kind: 'circle',
              cx: 85.25,
              cy: 101,
              r: 4.8,
              fill: skinTone,
              stroke: INK_STROKE,
              strokeWidth: 2.2,
            },
          ],
    },
  ];
}
