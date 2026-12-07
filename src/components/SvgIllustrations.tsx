import React from 'react';
import { LocationId } from '../types/game';

export const LuluLogoEmblem: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 420 155" className={className} role="img" aria-label="Lulu World">
    {/* Decorative pastel sun & roof crest */}
    <circle cx="210" cy="52" r="42" fill="#FFE066" stroke="#3B2E3E" strokeWidth="4" />
    <path
      d="M150 66 L210 18 L270 66"
      fill="#FF6B7A"
      stroke="#3B2E3E"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="130" cy="48" r="14" fill="#FFFFFF" stroke="#3B2E3E" strokeWidth="3" />
    <circle cx="290" cy="48" r="14" fill="#FFFFFF" stroke="#3B2E3E" strokeWidth="3" />

    {/* Pill Banner */}
    <rect
      x="28"
      y="56"
      width="364"
      height="82"
      rx="41"
      fill="#FFFDF7"
      stroke="#3B2E3E"
      strokeWidth="5"
    />
    <rect x="38" y="65" width="344" height="64" rx="32" fill="#FFF1DC" />

    <text
      x="210"
      y="109"
      textAnchor="middle"
      fontFamily="Fredoka, sans-serif"
      fontWeight="700"
      fontSize="44"
      fill="#FF6B7A"
      stroke="#3B2E3E"
      strokeWidth="6"
      paintOrder="stroke fill"
      letterSpacing="2"
    >
      LULU WORLD
    </text>
  </svg>
);

export const TownBuildingIllustration: React.FC<{
  locationId: LocationId;
  color: string;
  size?: number;
}> = ({ locationId, color, size = 104 }) => {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 120 102" aria-hidden="true">
      <ellipse cx="60" cy="94" rx="46" ry="7" fill="rgba(59,46,62,0.16)" />

      {locationId === 'park' ? (
        <>
          <circle cx="36" cy="46" r="24" fill="#5CC964" stroke="#3B2E3E" strokeWidth="3" />
          <circle cx="82" cy="50" r="22" fill="#4CD1A2" stroke="#3B2E3E" strokeWidth="3" />
          <rect x="32" y="64" width="8" height="24" rx="3" fill="#B87B4B" stroke="#3B2E3E" strokeWidth="2.5" />
          <rect x="78" y="66" width="8" height="22" rx="3" fill="#B87B4B" stroke="#3B2E3E" strokeWidth="2.5" />
          <ellipse cx="60" cy="84" rx="28" ry="10" fill="#6ED3FF" stroke="#3B2E3E" strokeWidth="2.5" />
          <path d="M52 54 Q66 56 76 76" fill="none" stroke="#FF6B7A" strokeWidth="8" strokeLinecap="round" />
        </>
      ) : locationId === 'beach' ? (
        <>
          <ellipse cx="60" cy="84" rx="48" ry="12" fill="#FFE28A" stroke="#3B2E3E" strokeWidth="2.5" />
          <path d="M16 74 Q40 66 64 74 Q88 82 106 74" fill="none" stroke="#54B8FF" strokeWidth="6" strokeLinecap="round" />
          <line x1="58" y1="78" x2="62" y2="34" stroke="#B87B4B" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 38 A30 22 0 0 1 92 38 Z" fill={color} stroke="#3B2E3E" strokeWidth="3" />
        </>
      ) : (
        <>
          {/* Building body */}
          <rect x="22" y="42" width="76" height="48" rx="10" fill="#FFFDF7" stroke="#3B2E3E" strokeWidth="3" />
          {/* Roof / Awning */}
          {locationId === 'bakery' || locationId === 'icecream' || locationId === 'market' ? (
            <>
              <rect x="16" y="34" width="88" height="18" rx="9" fill={color} stroke="#3B2E3E" strokeWidth="3" />
              <circle cx="60" cy="22" r="14" fill="#FFE6B3" stroke="#3B2E3E" strokeWidth="3" />
            </>
          ) : (
            <path d="M14 46 L60 14 L106 46 Z" fill={color} stroke="#3B2E3E" strokeWidth="3" strokeLinejoin="round" />
          )}

          {/* Door */}
          <rect x="49" y="58" width="22" height="32" rx="11" fill="#F3B67A" stroke="#3B2E3E" strokeWidth="2.5" />
          <circle cx="66" cy="75" r="2.2" fill="#3B2E3E" />

          {/* Windows */}
          <rect x="29" y="56" width="14" height="14" rx="4" fill="#9ED8FF" stroke="#3B2E3E" strokeWidth="2.2" />
          <rect x="77" y="56" width="14" height="14" rx="4" fill="#9ED8FF" stroke="#3B2E3E" strokeWidth="2.2" />

          {/* Distinct Sign */}
          {locationId === 'hospital' && (
            <path d="M56 26 H64 V34 H56 Z M53 29 H67 V31 H53 Z" fill="#FFFFFF" />
          )}
          {locationId === 'petshop' && (
            <circle cx="60" cy="26" r="5" fill="#FFB830" stroke="#3B2E3E" strokeWidth="2" />
          )}
        </>
      )}
    </svg>
  );
};

export const CatalogItemThumb: React.FC<{
  catalogId: string;
  colorPrimary: string;
  colorSecondary?: string;
}> = ({ catalogId, colorPrimary, colorSecondary = '#FFF7EB' }) => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="21" fill="#FFF7EB" stroke="#3B2E3E" strokeWidth="2" />
    {catalogId.includes('cake') || catalogId.includes('cupcake') || catalogId === 'apple_pie' ? (
      <>
        <rect x="13" y="21" width="22" height="14" rx="4" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <rect x="11" y="17" width="26" height="7" rx="3.5" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="2" />
        <circle cx="24" cy="13" r="3.5" fill="#FF4D6D" />
      </>
    ) : catalogId === 'cat_mochi' || catalogId === 'dog_pipoca' || catalogId === 'bunny_pompom' || catalogId === 'duck_lago' ? (
      <>
        <circle cx="24" cy="25" r="11" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <circle cx="16" cy="15" r="4" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.8" />
        <circle cx="32" cy="15" r="4" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.8" />
        <circle cx="20" cy="24" r="1.6" fill="#3B2E3E" />
        <circle cx="28" cy="24" r="1.6" fill="#3B2E3E" />
      </>
    ) : catalogId === 'park_tree' || catalogId === 'plant' || catalogId === 'flower_bed' ? (
      <>
        <rect x="21" y="26" width="6" height="12" rx="2" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.8" />
        <circle cx="24" cy="19" r="10" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
      </>
    ) : catalogId === 'apple' || catalogId === 'orange' || catalogId === 'tomato' || catalogId === 'strawberry' ? (
      <>
        <circle cx="24" cy="26" r="10" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <rect x="21" y="11" width="6" height="5" rx="2.5" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.6" />
      </>
    ) : catalogId === 'carrot' || catalogId === 'banana' ? (
      <>
        <path d="M16 16 L32 22 L20 36 Z" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="17" cy="15" r="4" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.6" />
      </>
    ) : catalogId === 'shopping_cart' || catalogId === 'shopping_basket' || catalogId === 'picnic_basket' ? (
      <>
        <rect x="13" y="18" width="22" height="14" rx="4" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <circle cx="18" cy="35" r="3" fill="#3B2E3E" />
        <circle cx="30" cy="35" r="3" fill="#3B2E3E" />
      </>
    ) : catalogId === 'gift_box' ? (
      <>
        <rect x="13" y="18" width="22" height="17" rx="4" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <rect x="22" y="18" width="4" height="17" fill={colorSecondary} />
        <circle cx="20" cy="14" r="3.5" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.6" />
        <circle cx="28" cy="14" r="3.5" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.6" />
      </>
    ) : catalogId === 'balloons' ? (
      <>
        <line x1="18" y1="22" x2="24" y2="37" stroke="#3B2E3E" strokeWidth="1.8" />
        <line x1="30" y1="22" x2="24" y2="37" stroke="#3B2E3E" strokeWidth="1.8" />
        <circle cx="18" cy="18" r="6" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="1.8" />
        <circle cx="30" cy="19" r="6" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.8" />
        <circle cx="24" cy="13" r="6" fill="#FFB830" stroke="#3B2E3E" strokeWidth="1.8" />
      </>
    ) : catalogId === 'beach_umbrella' ? (
      <>
        <circle cx="24" cy="24" r="13" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <path d="M24 11 A13 13 0 0 1 37 24 L24 24 Z" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.5" />
        <path d="M24 37 A13 13 0 0 1 11 24 L24 24 Z" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="3" fill="#FFD447" stroke="#3B2E3E" strokeWidth="1.5" />
      </>
    ) : catalogId.includes('bed') || catalogId === 'sofa' || catalogId === 'bench' || catalogId === 'picnic_table' || catalogId === 'sleep_bag' ? (
      <>
        <rect x="11" y="19" width="26" height="14" rx="5" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <rect x="14" y="14" width="10" height="7" rx="3" fill={colorSecondary} stroke="#3B2E3E" strokeWidth="1.6" />
      </>
    ) : (
      <>
        <rect x="13" y="14" width="22" height="20" rx="6" fill={colorPrimary} stroke="#3B2E3E" strokeWidth="2" />
        <circle cx="24" cy="24" r="5" fill={colorSecondary} />
      </>
    )}
  </svg>
);
