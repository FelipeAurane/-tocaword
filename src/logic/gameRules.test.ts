import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDefaultSaveData,
  filterAssets,
  findMatchingRecipe,
  getActionVerb,
  getContextualPrompt,
  getObjectDepth,
  migrateCharacterConfig,
  normalizeSaveData,
  nudgeWorldObjectDepth,
  randomizeCharacterConfig,
  removeWorldObjectById,
  resetLocationEnvironment,
  resetRoomObjects,
  rotateWorldObject,
  SAVE_VERSION,
  toggleFlipWorldObject,
  validateExternalAssetPack,
} from './gameRules';
import { CORE_ASSET_LIBRARY, SAMPLE_KENNEY_CC0_PACK } from '../data/assetLibrary';
import { TOWN_LOCATIONS } from '../data/environments';
import { getCatalogItem } from '../data/catalogItems';
import { assembleCharacterLayers } from '../assets/characters/characterRenderer';
import { HAIR_STYLES } from '../assets/characters/hair/hairLayers';
import { TOP_ITEMS } from '../assets/clothing/tops/topLayers';
import { BOTTOM_ITEMS } from '../assets/clothing/bottoms/bottomLayers';
import { DRESS_ITEMS } from '../assets/clothing/dresses/dressLayers';
import { SHOE_ITEMS } from '../assets/clothing/shoes/shoeLayers';
import { STARTER_CHARACTERS } from '../data/starterCharacters';
import { CharacterAnimationState, WorldObject } from '../types/game';

test('findMatchingRecipe matches ingredients in either order including apple pie', () => {
  const cakeForward = findMatchingRecipe(['flour', 'strawberry']);
  const cakeReverse = findMatchingRecipe(['strawberry', 'flour']);
  assert.ok(cakeForward);
  assert.ok(cakeReverse);
  assert.equal(cakeForward.resultCatalogId, 'strawberry_cake');
  assert.equal(cakeReverse.resultCatalogId, 'strawberry_cake');

  const applePie = findMatchingRecipe(['apple', 'flour']);
  assert.ok(applePie);
  assert.equal(applePie.resultCatalogId, 'apple_pie');

  const noMatch = findMatchingRecipe(['flour', 'flour']);
  assert.equal(noMatch, null);
});

test('getContextualPrompt returns nearest interactive object and Part 3 action verbs', () => {
  const prompt = getContextualPrompt(
    [
      {
        characterId: 'char_lulu',
        locationId: 'home',
        roomId: 'sala',
        x: 410,
        y: 395,
        pose: 'idle',
        holdingCatalogId: null,
      },
    ],
    [
      { id: 'obj_1', catalogId: 'sofa', locationId: 'home', roomId: 'sala', x: 430, y: 390, occupiedBy: null },
      { id: 'obj_2', catalogId: 'lamp', locationId: 'home', roomId: 'sala', x: 700, y: 390, isOn: true },
    ]
  );

  assert.ok(prompt);
  assert.equal(prompt.objectId, 'obj_1');
  assert.equal(prompt.actionLabel, 'Sentar');

  const dummyObj: WorldObject = {
    id: 'o',
    catalogId: 'cash_register',
    locationId: 'market',
    roomId: 'caixa_mercado',
    x: 400,
    y: 400,
    isOpen: false,
  };
  assert.equal(getActionVerb('cash_register', dummyObj), 'Registrar Compra');
  assert.equal(getActionVerb('cash_register', { ...dummyObj, isOpen: true }), 'Fechar Gaveta');
  assert.equal(getActionVerb('sandbox_play', dummyObj), 'Brincar na Areia');
  assert.equal(getActionVerb('shopping_cart', dummyObj), 'Usar Carrinho');
  assert.equal(getActionVerb('gift_open', dummyObj), 'Abrir Presente!');
  assert.equal(getActionVerb('party_celebrate', dummyObj), 'Festejar!');
  assert.equal(getActionVerb('school_study', dummyObj), 'Escrever na Lousa');
  assert.equal(getActionVerb('beach_relax', dummyObj), 'Relaxar na Praia');
});

test('filterAssets filters by category and search query accurately including scenario folders', () => {
  const foodAssets = filterAssets(CORE_ASSET_LIBRARY, 'Food', 'morango');
  assert.ok(foodAssets.length >= 2);
  assert.ok(foodAssets.every((a) => a.category === 'Food'));

  const natureAssets = filterAssets(CORE_ASSET_LIBRARY, 'Nature');
  assert.ok(natureAssets.length >= 2);

  const interactiveAssets = filterAssets(CORE_ASSET_LIBRARY, 'Interactive');
  assert.ok(interactiveAssets.length >= 5);

  const allMatchingKenney = filterAssets(CORE_ASSET_LIBRARY, 'All', 'kenney');
  assert.ok(allMatchingKenney.length >= 1);
});

test('validateExternalAssetPack accepts valid Kenney CC0 pack and rejects invalid data', () => {
  assert.equal(validateExternalAssetPack(SAMPLE_KENNEY_CC0_PACK), true);
  assert.equal(validateExternalAssetPack({ bad: true }), false);
});

test('all 6 playable locations (including Dormitorio, Escola, Praia) and 21 rooms have valid initial objects and customizations', () => {
  const defaults = createDefaultSaveData();
  const playable = TOWN_LOCATIONS.filter((l) => l.playable);
  assert.deepEqual(
    playable.map((l) => l.id),
    ['home', 'bakery', 'park', 'market', 'school', 'beach']
  );

  const totalRooms = playable.reduce((sum, l) => sum + l.rooms.length, 0);
  assert.equal(totalRooms, 21);

  for (const loc of playable) {
    assert.ok(defaults.unlockedLocations.includes(loc.id));
    for (const room of loc.rooms) {
      assert.ok(defaults.roomCustomizations[`${loc.id}:${room.id}`]);
      const objs = defaults.worldObjects.filter(
        (o) => o.locationId === loc.id && o.roomId === room.id
      );
      assert.ok(objs.length >= 4, `Expected initial objects in ${loc.id}:${room.id}`);
    }
  }
});

test('normalizeSaveData preserves existing save fields and migrates v2 saves to v3 with new rooms seeded', () => {
  const defaults = createDefaultSaveData();
  assert.equal(defaults.characters.length, 5);
  assert.ok(defaults.worldObjects.length > 70);

  const migrated = migrateCharacterConfig({
    id: 'custom_v1',
    name: 'Clara',
    skinTone: '#F7C9A6',
    hairStyle: 'pigtails',
    hairColor: '#5B3A29',
    eyeStyle: 'round_sparkle',
    expression: 'smile',
    outfitType: 'dress',
    topColor: '#FF6B7A',
    bottomColor: '#FFF5DF',
    shoesColor: '#FFB830',
    hat: 'bow',
    accessory: 'round_glasses',
    bag: 'tote_bag',
  });

  assert.equal(migrated.name, 'Clara');
  assert.equal(migrated.dressId, 'dress_sundress');
  assert.equal(migrated.glasses, 'round_glasses');
  assert.equal(migrated.faceShape, 'round');

  const customSalaObj: WorldObject = {
    id: 'custom_sofa_user',
    catalogId: 'sofa',
    locationId: 'home',
    roomId: 'sala',
    x: 612,
    y: 444,
    rotation: 90,
  };

  const restored = normalizeSaveData({
    version: 2,
    soundEnabled: false,
    activeLocationId: 'bakery',
    activeRoomId: 'balcao',
    unlockedLocations: ['home', 'bakery', 'park'],
    characters: [migrated],
    worldObjects: [customSalaObj],
    photos: [
      {
        id: 'p1',
        locationId: 'home',
        roomId: 'sala',
        dataUrl: 'data:image/png;base64,abc',
        caption: 'Foto da Lulu',
        createdAt: 123,
      },
    ],
  });

  assert.equal(restored.version, SAVE_VERSION);
  assert.equal(restored.soundEnabled, false);
  assert.equal(restored.activeLocationId, 'bakery');
  assert.equal(restored.photos.length, 1);
  assert.ok(restored.photos[0].albumId);
  assert.equal(restored.characters.length, 1);
  assert.ok(restored.unlockedLocations.includes('market'));
  assert.ok(restored.unlockedLocations.includes('school'));
  assert.ok(restored.unlockedLocations.includes('beach'));
  assert.equal(restored.npcLivingEnabled, true);
  // Preserves custom v2 sala object
  assert.ok(restored.worldObjects.some((o) => o.id === 'custom_sofa_user' && o.x === 612));
  // Seeds newly added rooms like dormitorio, school, beach
  assert.ok(restored.worldObjects.some((o) => o.locationId === 'home' && o.roomId === 'dormitorio'));
  assert.ok(restored.worldObjects.some((o) => o.locationId === 'school' && o.roomId === 'sala_aula'));
  assert.ok(restored.worldObjects.some((o) => o.locationId === 'beach' && o.roomId === 'areia_mar'));
});

test('object manipulation helpers rotate, flip, adjust depth, remove, reset room, and reset entire location', () => {
  const objs: WorldObject[] = [
    { id: 'a', catalogId: 'sofa', locationId: 'home', roomId: 'sala', x: 300, y: 400 },
    { id: 'c', catalogId: 'gift_box', locationId: 'home', roomId: 'cozinha', x: 250, y: 310 },
    { id: 'b', catalogId: 'sandbox', locationId: 'park', roomId: 'parquinho', x: 450, y: 400 },
  ];

  const rotated = rotateWorldObject(objs, 'a', 90);
  assert.equal(rotated[0].rotation, 90);
  const rotated360 = rotateWorldObject(rotated, 'a', 270);
  assert.equal(rotated360[0].rotation, 0);

  const flipped = toggleFlipWorldObject(objs, 'a');
  assert.equal(flipped[0].flipX, true);
  assert.equal(toggleFlipWorldObject(flipped, 'a')[0].flipX, false);

  const nudged = nudgeWorldObjectDepth(objs, 'a', 20);
  assert.equal(nudged[0].zOffset, 20);
  assert.equal(getObjectDepth(nudged[0], getCatalogItem('sofa')), 420);
  assert.equal(getObjectDepth(objs[2], getCatalogItem('sandbox')), 365);

  const shelfDepth = getObjectDepth(
    { id: 's1', catalogId: 'market_shelf', locationId: 'market', roomId: 'corredor_frutas', x: 310, y: 345 },
    getCatalogItem('market_shelf')
  );
  const appleOnShelfDepth = getObjectDepth(
    { id: 'a1', catalogId: 'apple', locationId: 'market', roomId: 'corredor_frutas', x: 270, y: 318 },
    getCatalogItem('apple')
  );
  assert.ok(appleOnShelfDepth > shelfDepth, 'Prop on shelf must render above shelf');

  const removed = removeWorldObjectById(objs, 'a');
  assert.equal(removed.length, 2);
  assert.equal(removed[1].id, 'b');

  const reset = resetRoomObjects(removed, 'home', 'sala');
  assert.ok(reset.some((o) => o.locationId === 'home' && o.roomId === 'sala'));
  assert.ok(reset.some((o) => o.id === 'b'));

  const defaults = createDefaultSaveData();
  const customEnv = {
    ...defaults.roomCustomizations,
    'home:sala': { wallpaperId: 'starlight_purple', floorId: 'checker_tile' },
  };
  const resetEnv = resetLocationEnvironment(removed, customEnv, 'home');
  assert.ok(!resetEnv.worldObjects.some((o) => o.id === 'c'));
  assert.ok(resetEnv.worldObjects.some((o) => o.id === 'b'));
  assert.ok(resetEnv.worldObjects.some((o) => o.locationId === 'home' && o.roomId === 'dormitorio'));
  assert.equal(resetEnv.roomCustomizations['home:sala'].wallpaperId, 'cream_stripes');
});

test('assembleCharacterLayers produces valid ordered z-index layers across all hairstyles, clothes, shoes, and animations', () => {
  assert.ok(HAIR_STYLES.length >= 15);
  const base = STARTER_CHARACTERS[0];

  const animStates: CharacterAnimationState[] = ['idle', 'blink', 'walk', 'celebrate', 'surprised', 'wave', 'dance'];
  for (const hair of HAIR_STYLES) {
    for (const anim of animStates) {
      const layers = assembleCharacterLayers({ ...base, hairStyle: hair.id }, anim);
      assert.ok(layers.length >= 6);
      for (let i = 1; i < layers.length; i++) {
        assert.ok(layers[i].zIndex >= layers[i - 1].zIndex, `zIndex order broken on ${hair.id}`);
      }
      const totalShapes = layers.reduce((acc, l) => acc + l.shapes.length, 0);
      assert.ok(totalShapes > 10);
    }
  }

  for (const top of TOP_ITEMS) {
    for (const bottom of BOTTOM_ITEMS) {
      const layers = assembleCharacterLayers({
        ...base,
        dressId: 'none',
        topId: top.id,
        bottomId: bottom.id,
      });
      assert.ok(layers.some((l) => l.group === 'top'));
      assert.ok(layers.some((l) => l.group === 'bottom'));
      assert.equal(layers.some((l) => l.group === 'dress'), false);
    }
  }

  for (const dress of DRESS_ITEMS) {
    const layers = assembleCharacterLayers({ ...base, dressId: dress.id });
    assert.ok(layers.some((l) => l.group === 'dress'));
    assert.equal(layers.some((l) => l.group === 'top'), false);
    assert.equal(layers.some((l) => l.group === 'bottom'), false);
  }

  for (const shoe of SHOE_ITEMS) {
    const layers = assembleCharacterLayers({ ...base, shoesId: shoe.id });
    assert.ok(layers.some((l) => l.group === 'shoes' && l.shapes.length > 0));
  }
});

test('randomizeCharacterConfig builds a complete modular character config', () => {
  const randomChar = randomizeCharacterConfig(STARTER_CHARACTERS[0]);
  assert.equal(randomChar.id, STARTER_CHARACTERS[0].id);
  assert.equal(randomChar.name, STARTER_CHARACTERS[0].name);
  assert.ok(HAIR_STYLES.some((h) => h.id === randomChar.hairStyle));
  assert.ok(SHOE_ITEMS.some((s) => s.id === randomChar.shoesId));
  const layers = assembleCharacterLayers(randomChar);
  assert.ok(layers.length >= 6);
});
