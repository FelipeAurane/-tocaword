import React, { useEffect, useState } from 'react';
import { assembleCharacterLayers } from '../assets/characters/characterRenderer';
import { CharacterLayer, SvgPrimitive } from '../assets/characters/layerTypes';
import { CharacterAnimationState, CharacterConfig } from '../types/game';

interface CharacterPreviewProps {
  character: CharacterConfig;
  size?: number;
  className?: string;
  animState?: CharacterAnimationState;
  autoBlink?: boolean;
}

export function renderPrimitiveSvg(shape: SvgPrimitive, key: string) {
  switch (shape.kind) {
    case 'path':
      return (
        <path
          key={key}
          d={shape.d}
          fill={shape.fill || 'none'}
          stroke={shape.stroke}
          strokeWidth={shape.strokeWidth}
          strokeLinecap={shape.lineCap}
          strokeLinejoin={shape.lineJoin}
          opacity={shape.opacity}
          transform={shape.transform}
        />
      );
    case 'circle':
      return (
        <circle
          key={key}
          cx={shape.cx}
          cy={shape.cy}
          r={shape.r}
          fill={shape.fill || 'none'}
          stroke={shape.stroke}
          strokeWidth={shape.strokeWidth}
          opacity={shape.opacity}
        />
      );
    case 'ellipse':
      return (
        <ellipse
          key={key}
          cx={shape.cx}
          cy={shape.cy}
          rx={shape.rx}
          ry={shape.ry}
          fill={shape.fill || 'none'}
          stroke={shape.stroke}
          strokeWidth={shape.strokeWidth}
          opacity={shape.opacity}
          transform={
            shape.rotateDeg ? `rotate(${shape.rotateDeg} ${shape.cx} ${shape.cy})` : undefined
          }
        />
      );
    case 'rect': {
      const cx = shape.x + shape.width / 2;
      const cy = shape.y + shape.height / 2;
      return (
        <rect
          key={key}
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          rx={shape.rx}
          fill={shape.fill || 'none'}
          stroke={shape.stroke}
          strokeWidth={shape.strokeWidth}
          opacity={shape.opacity}
          transform={shape.rotateDeg ? `rotate(${shape.rotateDeg} ${cx} ${cy})` : undefined}
        />
      );
    }
    case 'line':
      return (
        <line
          key={key}
          x1={shape.x1}
          y1={shape.y1}
          x2={shape.x2}
          y2={shape.y2}
          stroke={shape.stroke}
          strokeWidth={shape.strokeWidth || 2}
          strokeLinecap={shape.lineCap || 'round'}
          opacity={shape.opacity}
        />
      );
  }
}

export const CharacterPreview: React.FC<CharacterPreviewProps> = ({
  character,
  size = 160,
  className = '',
  animState = 'idle',
  autoBlink = true,
}) => {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (!autoBlink || animState === 'blink') return;
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3400);
    return () => clearInterval(interval);
  }, [autoBlink, animState]);

  const effectiveAnim: CharacterAnimationState =
    animState === 'blink' || isBlinking ? 'blink' : animState;

  const layers = assembleCharacterLayers(character, effectiveAnim);

  const wrapperAnimClass =
    animState === 'walk'
      ? 'animate-char-walk'
      : animState === 'celebrate'
      ? 'animate-char-celebrate'
      : animState === 'surprised'
      ? 'animate-char-surprised'
      : 'animate-char-idle';

  return (
    <svg
      width={size}
      height={size * 1.33}
      viewBox="0 0 120 160"
      className={`${wrapperAnimClass} ${className}`}
      role="img"
      aria-label={`Personagem ${character.name}`}
    >
      {layers.map((layer) => (
        <g key={layer.id} data-layer-group={layer.group}>
          {layer.shapes.map((shape, idx) => renderPrimitiveSvg(shape, `${layer.id}_${idx}`))}
        </g>
      ))}
    </svg>
  );
};

interface LayerThumbnailSvgProps {
  layers: CharacterLayer[];
  viewBox?: string;
  size?: number;
}

export const LayerThumbnailSvg: React.FC<LayerThumbnailSvgProps> = ({
  layers,
  viewBox = '15 5 90 90',
  size = 48,
}) => {
  return (
    <svg width={size} height={size} viewBox={viewBox} aria-hidden="true">
      {layers.map((layer) => (
        <g key={layer.id}>
          {layer.shapes.map((shape, idx) => renderPrimitiveSvg(shape, `${layer.id}_${idx}`))}
        </g>
      ))}
    </svg>
  );
};
