import {
  AssetCategory,
  AssetMetadata,
  CatalogItem,
  CharacterConfig,
  CharacterInstance,
  ContextualPrompt,
  ExternalAssetPack,
  LocationId,
  RoomCustomization,
  SaveData,
  WorldObject,
} from '../types/game';
import { getCatalogItem, RECIPES } from '../data/catalogItems';
import {
  INITIAL_CHARACTER_INSTANCES,
  INITIAL_WORLD_OBJECTS,
  TOWN_LOCATIONS,
} from '../data/environments';
import {
  DEFAULT_FAMILIES,
  DEFAULT_FRIEND_GROUPS,
} from '../systems/FamilySystem';
import { DEFAULT_RELATIONSHIPS } from '../systems/RelationshipSystem';
import { DEFAULT_ALBUMS, DEFAULT_ALBUM_ID } from '../systems/AlbumSystem';
import {
  CLOTHING_COLORS,
  SKIN_TONES,
  STARTER_CHARACTERS,
} from '../data/starterCharacters';
import { HAIR_COLORS, HAIR_STYLES } from '../assets/characters/hair/hairLayers';
import { EYE_COLORS, EYE_STYLES } from '../assets/characters/eyes/eyeLayers';
import {
  EYEBROW_STYLES,
  FACE_MARK_OPTIONS,
  FACE_SHAPES,
  FRECKLE_OPTIONS,
  NOSE_STYLES,
} from '../assets/characters/faces/faceLayers';
import { EXPRESSION_OPTIONS, MOUTH_STYLES } from '../assets/characters/mouths/mouthLayers';
import { TOP_ITEMS } from '../assets/clothing/tops/topLayers';
import { BOTTOM_ITEMS } from '../assets/clothing/bottoms/bottomLayers';
import { DRESS_ITEMS } from '../assets/clothing/dresses/dressLayers';
import { SHOE_ITEMS } from '../assets/clothing/shoes/shoeLayers';
import {
  BAG_ITEMS,
  EARRINGS_ITEMS,
  GLASSES_ITEMS,
  HAT_ITEMS,
  NECKLACE_ITEMS,
} from '../assets/accessories/accessoryLayers';

export const SAVE_VERSION = 4;

export function getObjectDepth(obj: WorldObject, item?: CatalogItem): number {
  const layer = item?.depthLayer || 'furniture';
  const layerWeight =
    layer === 'floor' ? -35 : layer === 'prop' ? 52 : layer === 'tall' ? 2 : 0;
  return Math.round(obj.y + layerWeight + (obj.zOffset || 0));
}

export function rotateWorldObject(
  objects: WorldObject[],
  objectId: string,
  stepDeg = 90
): WorldObject[] {
  return objects.map((obj) =>
    obj.id === objectId
      ? { ...obj, rotation: (((obj.rotation || 0) + stepDeg) % 360 + 360) % 360 }
      : obj
  );
}

export function toggleFlipWorldObject(
  objects: WorldObject[],
  objectId: string
): WorldObject[] {
  return objects.map((obj) =>
    obj.id === objectId ? { ...obj, flipX: !obj.flipX } : obj
  );
}

export function nudgeWorldObjectDepth(
  objects: WorldObject[],
  objectId: string,
  delta: number
): WorldObject[] {
  return objects.map((obj) =>
    obj.id === objectId
      ? {
          ...obj,
          zOffset: Math.max(-60, Math.min(60, (obj.zOffset || 0) + delta)),
        }
      : obj
  );
}

export function removeWorldObjectById(
  objects: WorldObject[],
  objectId: string
): WorldObject[] {
  return objects.filter((obj) => obj.id !== objectId);
}

export function resetRoomObjects(
  objects: WorldObject[],
  locationId: LocationId,
  roomId: string
): WorldObject[] {
  const withoutRoom = objects.filter(
    (obj) => !(obj.locationId === locationId && obj.roomId === roomId)
  );
  const seeded = INITIAL_WORLD_OBJECTS.filter(
    (obj) => obj.locationId === locationId && obj.roomId === roomId
  ).map((obj) => ({ ...obj }));
  return [...withoutRoom, ...seeded];
}

export function resetLocationEnvironment(
  objects: WorldObject[],
  customizations: Record<string, RoomCustomization>,
  locationId: LocationId
): {
  worldObjects: WorldObject[];
  roomCustomizations: Record<string, RoomCustomization>;
} {
  const withoutLocation = objects.filter((obj) => obj.locationId !== locationId);
  const seededLocation = INITIAL_WORLD_OBJECTS.filter(
    (obj) => obj.locationId === locationId
  ).map((obj) => ({ ...obj }));

  const locDef = TOWN_LOCATIONS.find((l) => l.id === locationId);
  const nextCustomizations = { ...customizations };
  if (locDef) {
    for (const room of locDef.rooms) {
      nextCustomizations[`${locationId}:${room.id}`] = {
        wallpaperId: room.defaultWallpaper,
        floorId: room.defaultFloor,
      };
    }
  }

  return {
    worldObjects: [...withoutLocation, ...seededLocation],
    roomCustomizations: nextCustomizations,
  };
}

export function findMatchingRecipe(ingredientIds: string[]) {
  if (ingredientIds.length < 2) return null;
  const [first, second] = ingredientIds.slice(-2);
  return (
    RECIPES.find(
      (recipe) =>
        (recipe.ingredients[0] === first && recipe.ingredients[1] === second) ||
        (recipe.ingredients[0] === second && recipe.ingredients[1] === first)
    ) || null
  );
}

export function getContextualPrompt(
  charactersInRoom: CharacterInstance[],
  objectsInRoom: WorldObject[],
  maxDistance = 125
): ContextualPrompt | null {
  let bestPrompt: ContextualPrompt | null = null;
  let bestDist = maxDistance;

  for (const charInst of charactersInRoom) {
    for (const obj of objectsInRoom) {
      const item = getCatalogItem(obj.catalogId);
      if (!item) continue;
      if (item.interaction === 'pickup') continue;

      const dx = charInst.x - obj.x;
      const dy = charInst.y - obj.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= bestDist) {
        bestDist = dist;
        bestPrompt = {
          objectId: obj.id,
          catalogId: obj.catalogId,
          label: item.name,
          actionLabel: getActionVerb(item.interaction, obj),
          characterId: charInst.characterId,
          interaction: item.interaction,
        };
      }
    }
  }

  return bestPrompt;
}

export function getActionVerb(interaction: string, obj: WorldObject): string {
  switch (interaction) {
    case 'sit':
      return obj.occupiedBy ? 'Levantar' : 'Sentar';
    case 'sleep':
      return obj.occupiedBy ? 'Acordar' : 'Dormir';
    case 'toggle_light':
      return obj.isOn ? 'Apagar Luz' : 'Acender Luz';
    case 'open_door':
    case 'open_drawer':
    case 'display_case':
      return obj.isOpen ? 'Fechar' : 'Abrir';
    case 'water_fixture':
      return obj.isOn ? 'Fechar Água' : 'Ligar Água';
    case 'cook_station':
      return (obj.cookingSlots?.length || 0) >= 1 ? 'Cozinhar!' : 'Usar Fogão';
    case 'slide':
      return 'Escorregar!';
    case 'swing':
      return 'Balançar!';
    case 'pet_animal':
      return 'Acariciar';
    case 'music_player':
      return obj.isOn ? 'Pausar Som' : 'Tocar Música';
    case 'cash_register':
      return obj.isOpen ? 'Fechar Gaveta' : 'Registrar Compra';
    case 'sandbox_play':
      return 'Brincar na Areia';
    case 'shopping_cart':
      return 'Usar Carrinho';
    case 'gift_open':
      return obj.isOpen ? 'Fechar Caixa' : 'Abrir Presente!';
    case 'party_celebrate':
      return 'Festejar!';
    case 'school_study':
      return 'Escrever na Lousa';
    case 'beach_relax':
      return 'Relaxar na Praia';
    default:
      return 'Interagir';
  }
}

export function filterAssets(
  assets: AssetMetadata[],
  category: AssetCategory | 'All',
  query = ''
): AssetMetadata[] {
  const normalizedQuery = query.trim().toLowerCase();
  return assets.filter((asset) => {
    const matchesCat = category === 'All' || asset.category === category;
    const matchesQuery =
      !normalizedQuery ||
      asset.name.toLowerCase().includes(normalizedQuery) ||
      asset.id.toLowerCase().includes(normalizedQuery) ||
      asset.origin.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesQuery;
  });
}

export function validateExternalAssetPack(pack: unknown): pack is ExternalAssetPack {
  if (!pack || typeof pack !== 'object') return false;
  const candidate = pack as Partial<ExternalAssetPack>;
  if (
    typeof candidate.packId !== 'string' ||
    typeof candidate.packName !== 'string' ||
    !Array.isArray(candidate.assets)
  ) {
    return false;
  }
  return candidate.assets.every(
    (item) =>
      item &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.category === 'string' &&
      typeof item.license === 'string'
  );
}

export function migrateCharacterConfig(raw: Partial<CharacterConfig> & { id: string }): CharacterConfig {
  const fallback = STARTER_CHARACTERS.find((s) => s.id === raw.id) || STARTER_CHARACTERS[0];
  const outfitType = raw.outfitType || fallback.outfitType;
  const legacyAcc = raw.accessory || 'none';

  const topId =
    raw.topId ??
    (outfitType === 'dress' ? 'none' : fallback.topId !== 'none' ? fallback.topId : 'top_tee_classic');
  const bottomId =
    raw.bottomId ??
    (outfitType === 'dress'
      ? 'none'
      : outfitType === 'shirt_skirt'
      ? 'bot_skirt_pleated'
      : 'bot_pants_jeans');
  const dressId =
    raw.dressId ??
    (outfitType === 'dress'
      ? fallback.dressId !== 'none'
        ? fallback.dressId
        : 'dress_sundress'
      : 'none');

  return {
    id: raw.id,
    name: raw.name || fallback.name,
    skinTone: raw.skinTone || fallback.skinTone,
    faceShape: raw.faceShape || fallback.faceShape,
    hairStyle: raw.hairStyle || fallback.hairStyle,
    hairColor: raw.hairColor || fallback.hairColor,
    eyeStyle: raw.eyeStyle || fallback.eyeStyle,
    eyeColor: raw.eyeColor || fallback.eyeColor,
    eyebrowStyle: raw.eyebrowStyle || fallback.eyebrowStyle,
    noseStyle: raw.noseStyle || fallback.noseStyle,
    mouthStyle: raw.mouthStyle || fallback.mouthStyle,
    expression: raw.expression || fallback.expression,
    freckles: raw.freckles || fallback.freckles,
    faceMark: raw.faceMark || fallback.faceMark,
    outfitType,
    topId,
    bottomId,
    dressId,
    topColor: raw.topColor || fallback.topColor,
    bottomColor: raw.bottomColor || fallback.bottomColor,
    shoesId: raw.shoesId || fallback.shoesId,
    shoesColor: raw.shoesColor || fallback.shoesColor,
    hat: raw.hat || fallback.hat,
    glasses:
      raw.glasses ??
      (legacyAcc === 'round_glasses' || legacyAcc === 'heart_glasses' ? legacyAcc : 'none'),
    earrings: raw.earrings || fallback.earrings,
    necklace: raw.necklace ?? (legacyAcc === 'scarf' ? 'scarf' : 'none'),
    bag: raw.bag || fallback.bag,
    accessory: legacyAcc,
  };
}

function pickRandom<T>(items: readonly T[], rng: () => number): T {
  return items[Math.floor(rng() * items.length)];
}

export function randomizeCharacterConfig(
  base: CharacterConfig,
  rng: () => number = Math.random
): CharacterConfig {
  const useDress = rng() < 0.35;
  const chosenDress = useDress ? pickRandom(DRESS_ITEMS, rng).id : 'none';
  const chosenTop = useDress ? 'none' : pickRandom(TOP_ITEMS, rng).id;
  const chosenBottom = useDress ? 'none' : pickRandom(BOTTOM_ITEMS, rng).id;

  const outfitType: CharacterConfig['outfitType'] = useDress
    ? 'dress'
    : chosenBottom.includes('skirt') || chosenBottom.includes('tulle')
    ? 'shirt_skirt'
    : 'shirt_pants';

  return {
    ...base,
    skinTone: pickRandom(SKIN_TONES, rng).hex,
    faceShape: pickRandom(FACE_SHAPES, rng).id,
    hairStyle: pickRandom(HAIR_STYLES, rng).id,
    hairColor: pickRandom(HAIR_COLORS, rng).hex,
    eyeStyle: pickRandom(EYE_STYLES, rng).id,
    eyeColor: pickRandom(EYE_COLORS, rng).hex,
    eyebrowStyle: pickRandom(EYEBROW_STYLES, rng).id,
    noseStyle: pickRandom(NOSE_STYLES, rng).id,
    mouthStyle: pickRandom(MOUTH_STYLES, rng).id,
    expression: pickRandom(EXPRESSION_OPTIONS, rng).id,
    freckles: pickRandom(FRECKLE_OPTIONS, rng).id,
    faceMark: rng() < 0.45 ? pickRandom(FACE_MARK_OPTIONS, rng).id : 'none',
    outfitType,
    topId: chosenTop,
    bottomId: chosenBottom,
    dressId: chosenDress,
    topColor: pickRandom(CLOTHING_COLORS, rng).hex,
    bottomColor: pickRandom(CLOTHING_COLORS, rng).hex,
    shoesId: pickRandom(SHOE_ITEMS, rng).id,
    shoesColor: pickRandom(CLOTHING_COLORS, rng).hex,
    hat: rng() < 0.65 ? pickRandom(HAT_ITEMS, rng).id : 'none',
    glasses: rng() < 0.35 ? pickRandom(GLASSES_ITEMS, rng).id : 'none',
    earrings: rng() < 0.35 ? pickRandom(EARRINGS_ITEMS, rng).id : 'none',
    necklace: rng() < 0.4 ? pickRandom(NECKLACE_ITEMS, rng).id : 'none',
    bag: rng() < 0.45 ? pickRandom(BAG_ITEMS, rng).id : 'none',
  };
}

export function createDefaultSaveData(): SaveData {
  const roomCustomizations: SaveData['roomCustomizations'] = {};
  for (const loc of TOWN_LOCATIONS) {
    for (const room of loc.rooms) {
      roomCustomizations[`${loc.id}:${room.id}`] = {
        wallpaperId: room.defaultWallpaper,
        floorId: room.defaultFloor,
      };
    }
  }

  return {
    version: SAVE_VERSION,
    characters: structuredClone(STARTER_CHARACTERS),
    characterInstances: structuredClone(INITIAL_CHARACTER_INSTANCES),
    worldObjects: structuredClone(INITIAL_WORLD_OBJECTS),
    inventory: [
      'strawberry',
      'apple',
      'flour',
      'egg',
      'milk',
      'chocolate',
      'toy_bear',
      'ball',
      'radio',
    ],
    roomCustomizations,
    unlockedLocations: ['home', 'bakery', 'park', 'market', 'school', 'beach'],
    photos: [],
    albums: structuredClone(DEFAULT_ALBUMS),
    families: structuredClone(DEFAULT_FAMILIES),
    relationships: structuredClone(DEFAULT_RELATIONSHIPS),
    friendGroups: structuredClone(DEFAULT_FRIEND_GROUPS),
    organizedEvents: [],
    stories: [],
    npcLivingEnabled: true,
    soundEnabled: true,
    activeLocationId: 'home',
    activeRoomId: 'sala',
    stickers: ['home'],
  };
}

export function normalizeSaveData(raw: unknown): SaveData {
  const defaults = createDefaultSaveData();
  if (!raw || typeof raw !== 'object') return defaults;
  const parsed = raw as Partial<SaveData>;
  const sourceVersion = typeof parsed.version === 'number' ? parsed.version : 1;

  const migratedChars =
    Array.isArray(parsed.characters) && parsed.characters.length >= 1
      ? parsed.characters
          .filter((c): c is CharacterConfig => Boolean(c && typeof c.id === 'string'))
          .map((c) => migrateCharacterConfig(c))
      : defaults.characters;

  const baseUnlocked =
    Array.isArray(parsed.unlockedLocations) && parsed.unlockedLocations.length > 0
      ? parsed.unlockedLocations
      : defaults.unlockedLocations;
  const requiredPlayable: LocationId[] = [
    'home',
    'bakery',
    'park',
    'market',
    'school',
    'beach',
  ];
  const mergedUnlocked = Array.from(new Set([...baseUnlocked, ...requiredPlayable]));

  let mergedWorldObjects: WorldObject[] =
    Array.isArray(parsed.worldObjects) && parsed.worldObjects.length > 0
      ? parsed.worldObjects.map((obj) => ({ ...obj }))
      : defaults.worldObjects;

  if (sourceVersion < SAVE_VERSION && Array.isArray(parsed.worldObjects)) {
    for (const loc of TOWN_LOCATIONS) {
      if (!loc.playable) continue;
      for (const room of loc.rooms) {
        const hasObjectsInRoom = mergedWorldObjects.some(
          (o) => o.locationId === loc.id && o.roomId === room.id
        );
        if (!hasObjectsInRoom) {
          const seeded = INITIAL_WORLD_OBJECTS.filter(
            (o) => o.locationId === loc.id && o.roomId === room.id
          ).map((o) => ({ ...o }));
          mergedWorldObjects = [...mergedWorldObjects, ...seeded];
        }
      }
    }
  }

  const normalizedAlbums =
    Array.isArray(parsed.albums) && parsed.albums.length > 0
      ? parsed.albums
      : defaults.albums;

  const normalizedPhotos = Array.isArray(parsed.photos)
    ? parsed.photos.map((p) => ({
        ...p,
        albumId: p.albumId || normalizedAlbums[0]?.id || DEFAULT_ALBUM_ID,
      }))
    : [];

  return {
    version: SAVE_VERSION,
    characters: migratedChars.length >= 1 ? migratedChars : defaults.characters,
    characterInstances:
      Array.isArray(parsed.characterInstances) && parsed.characterInstances.length >= 1
        ? parsed.characterInstances
        : defaults.characterInstances,
    worldObjects: mergedWorldObjects,
    inventory: Array.isArray(parsed.inventory) ? parsed.inventory : defaults.inventory,
    roomCustomizations:
      parsed.roomCustomizations && typeof parsed.roomCustomizations === 'object'
        ? { ...defaults.roomCustomizations, ...parsed.roomCustomizations }
        : defaults.roomCustomizations,
    unlockedLocations: mergedUnlocked,
    photos: normalizedPhotos,
    albums: normalizedAlbums,
    families: Array.isArray(parsed.families) ? parsed.families : defaults.families,
    relationships: Array.isArray(parsed.relationships)
      ? parsed.relationships
      : defaults.relationships,
    friendGroups: Array.isArray(parsed.friendGroups)
      ? parsed.friendGroups
      : defaults.friendGroups,
    organizedEvents: Array.isArray(parsed.organizedEvents) ? parsed.organizedEvents : [],
    stories: Array.isArray(parsed.stories) ? parsed.stories : [],
    npcLivingEnabled:
      typeof parsed.npcLivingEnabled === 'boolean' ? parsed.npcLivingEnabled : true,
    soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    activeLocationId: parsed.activeLocationId || 'home',
    activeRoomId: parsed.activeRoomId || 'sala',
    stickers: Array.isArray(parsed.stickers) ? parsed.stickers : ['home'],
  };
}
