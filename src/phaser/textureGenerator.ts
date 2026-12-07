import Phaser from 'phaser';
import { drawCharacterToCanvas } from '../assets/characters/characterRenderer';
import { makeCanvasTexture } from '../assets/canvasHelpers';
import { registerFurnitureTextures } from '../assets/furniture/furnitureTextures';
import { registerDecorationTextures } from '../assets/decorations/decorationTextures';
import { registerFoodTextures } from '../assets/food/foodTextures';
import { registerNatureTextures } from '../assets/nature/natureTextures';
import { registerInteractiveTextures } from '../assets/interactive/interactiveTextures';
import { registerPropAndAnimalTextures } from '../assets/props/propTextures';
import { registerEventAndPart5Textures } from '../assets/events/eventTextures';
import { CharacterAnimationState, CharacterConfig } from '../types/game';

const PHASER_CHAR_ANIM_STATES: CharacterAnimationState[] = [
  'idle',
  'blink',
  'celebrate',
  'surprised',
  'wave',
  'dance',
];

export function getCharacterTextureKey(
  charId: string,
  animState: CharacterAnimationState = 'idle'
): string {
  if (animState === 'idle' || animState === 'walk') {
    return `char_${charId}`;
  }
  return `char_${charId}_${animState}`;
}

export function generateCharacterTexture(scene: Phaser.Scene, char: CharacterConfig) {
  for (const animState of PHASER_CHAR_ANIM_STATES) {
    const key = getCharacterTextureKey(char.id, animState);
    makeCanvasTexture(scene, key, 114, 152, (ctx, w, h) => {
      drawCharacterToCanvas(ctx, char, w, h, animState);
    });
  }
}

export function generateAllWorldTextures(scene: Phaser.Scene) {
  registerFurnitureTextures(scene);
  registerDecorationTextures(scene);
  registerFoodTextures(scene);
  registerNatureTextures(scene);
  registerInteractiveTextures(scene);
  registerPropAndAnimalTextures(scene);
  registerEventAndPart5Textures(scene);
}

export function getTextureKeyForObject(
  catalogId: string,
  state?: { isOpen?: boolean; isOn?: boolean }
): string {
  switch (catalogId) {
    case 'lamp':
      return state?.isOn ? 'item_lamp_on' : 'item_lamp_off';
    case 'fridge':
      return state?.isOpen ? 'item_fridge_open' : 'item_fridge_closed';
    case 'market_fridge':
      return state?.isOpen ? 'item_market_fridge_open' : 'item_market_fridge_closed';
    case 'wardrobe':
      return state?.isOpen ? 'item_wardrobe_open' : 'item_wardrobe_closed';
    case 'drawer_cabinet':
      return state?.isOpen ? 'item_drawer_open' : 'item_drawer_closed';
    case 'door_wood':
      return state?.isOpen ? 'item_door_open' : 'item_door_closed';
    case 'vitrine':
      return state?.isOpen ? 'item_vitrine_open' : 'item_vitrine_closed';
    case 'cash_register':
      return state?.isOpen ? 'item_cash_register_open' : 'item_cash_register_closed';
    case 'gift_box':
      return state?.isOpen ? 'item_gift_box_open' : 'item_gift_box_closed';
    case 'bathtub':
      return state?.isOn ? 'item_bathtub_on' : 'item_bathtub_off';
    case 'sink':
      return state?.isOn ? 'item_sink_on' : 'item_sink_off';
    default:
      return `item_${catalogId}`;
  }
}
