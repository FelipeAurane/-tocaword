export type AppScreen = 'title' | 'map' | 'world' | 'creator';

export type LocationId =
  | 'home'
  | 'bakery'
  | 'park'
  | 'school'
  | 'market'
  | 'hospital'
  | 'salon'
  | 'icecream'
  | 'beach'
  | 'petshop';

export type FaceShapeId = 'round' | 'oval' | 'chubby' | 'heart';

export type HairStyleId =
  | 'short_crop'
  | 'short_fluffy'
  | 'spiky'
  | 'bob_bangs'
  | 'long_straight'
  | 'long_wavy'
  | 'curly_puff'
  | 'curly_bob'
  | 'wavy_shoulder'
  | 'braids'
  | 'crown_braid'
  | 'bun_top'
  | 'space_buns'
  | 'pigtails'
  | 'ponytail'
  | 'bangs_side';

export type EyeStyleId = 'round_sparkle' | 'happy_arc' | 'almond' | 'starry' | 'big_doe' | 'wink';

export type EyebrowStyleId = 'soft_arc' | 'thick_cute' | 'raised' | 'straight' | 'none';

export type NoseStyleId = 'button' | 'round' | 'tiny_dot' | 'upturned';

export type MouthStyleId = 'smile' | 'grin' | 'open_happy' | 'cat_smile' | 'o_mouth' | 'gentle';

export type ExpressionId = 'smile' | 'laugh' | 'surprised' | 'sleepy' | 'love' | 'shy';

export type FrecklesId = 'none' | 'light' | 'dense';

export type FaceMarkId =
  | 'none'
  | 'blush_hearts'
  | 'star_sticker'
  | 'bandaid'
  | 'rainbow_cheek'
  | 'sparkle_dots';

export type OutfitType = 'dress' | 'shirt_pants' | 'shirt_skirt';

export type ClothingCategoryId =
  | 'camisetas'
  | 'blusas'
  | 'vestidos'
  | 'saias'
  | 'calcas'
  | 'shorts'
  | 'pijamas'
  | 'uniformes'
  | 'festa'
  | 'praia';

export type TopId =
  | 'none'
  | 'top_tee_classic'
  | 'top_tee_star'
  | 'top_tee_striped'
  | 'top_blouse_puff'
  | 'top_blouse_collar'
  | 'top_pajama_cloud'
  | 'top_uniform_school'
  | 'top_party_sparkle'
  | 'top_beach_rashguard';

export type BottomId =
  | 'none'
  | 'bot_pants_jeans'
  | 'bot_pants_jogger'
  | 'bot_skirt_pleated'
  | 'bot_skirt_tutu'
  | 'bot_shorts_denim'
  | 'bot_shorts_sport'
  | 'bot_pajama_pants'
  | 'bot_uniform_skirt'
  | 'bot_party_tulle'
  | 'bot_beach_trunks';

export type DressId =
  | 'none'
  | 'dress_sundress'
  | 'dress_overalls'
  | 'dress_party_gown'
  | 'dress_uniform_jumper'
  | 'dress_pajama_onesie'
  | 'dress_beach_swimsuit';

export type ShoesId =
  | 'shoes_sneakers'
  | 'shoes_sandals'
  | 'shoes_boots'
  | 'shoes_mary_janes'
  | 'shoes_slippers';

export type HatId =
  | 'none'
  | 'sun_hat'
  | 'beret'
  | 'cap'
  | 'bow'
  | 'double_bows'
  | 'chef_hat'
  | 'crown'
  | 'bunny_headband';

export type GlassesId = 'none' | 'round_glasses' | 'heart_glasses' | 'star_glasses' | 'sunglasses';

export type EarringsId = 'none' | 'pearl_studs' | 'star_drops' | 'heart_hoops';

export type NecklaceId = 'none' | 'pearl_necklace' | 'heart_pendant' | 'scarf' | 'rainbow_choker';

export type BagId =
  | 'none'
  | 'star_backpack'
  | 'bear_satchel'
  | 'tote_bag'
  | 'wing_backpack'
  | 'heart_purse';

export type AccessoryId = 'none' | 'round_glasses' | 'heart_glasses' | 'scarf' | 'flower_pin';

export type CharacterAnimationState =
  | 'idle'
  | 'blink'
  | 'walk'
  | 'celebrate'
  | 'surprised'
  | 'wave'
  | 'dance';

export interface CharacterConfig {
  id: string;
  name: string;
  skinTone: string;
  faceShape: FaceShapeId;
  hairStyle: HairStyleId;
  hairColor: string;
  eyeStyle: EyeStyleId;
  eyeColor: string;
  eyebrowStyle: EyebrowStyleId;
  noseStyle: NoseStyleId;
  mouthStyle: MouthStyleId;
  expression: ExpressionId;
  freckles: FrecklesId;
  faceMark: FaceMarkId;
  outfitType: OutfitType;
  topId: TopId;
  bottomId: BottomId;
  dressId: DressId;
  topColor: string;
  bottomColor: string;
  shoesId: ShoesId;
  shoesColor: string;
  hat: HatId;
  glasses: GlassesId;
  earrings: EarringsId;
  necklace: NecklaceId;
  bag: BagId;
  accessory: AccessoryId;
}

export type CharacterPose =
  | 'idle'
  | 'sitting'
  | 'lying'
  | 'sleeping'
  | 'happy'
  | 'eating'
  | 'drinking'
  | 'dancing'
  | 'playing'
  | 'sliding'
  | 'swinging';

export interface CharacterInstance {
  characterId: string;
  locationId: LocationId;
  roomId: string;
  x: number;
  y: number;
  pose: CharacterPose;
  holdingCatalogId: string | null;
}

export type InteractionType =
  | 'pickup'
  | 'sit'
  | 'sleep'
  | 'toggle_light'
  | 'open_door'
  | 'open_drawer'
  | 'cook_station'
  | 'water_fixture'
  | 'slide'
  | 'swing'
  | 'pet_animal'
  | 'music_player'
  | 'display_case'
  | 'cash_register'
  | 'sandbox_play'
  | 'shopping_cart'
  | 'gift_open'
  | 'party_celebrate'
  | 'school_study'
  | 'beach_relax';

export type ObjectCategory =
  | 'furniture'
  | 'food'
  | 'ingredient'
  | 'animal'
  | 'toy'
  | 'decoration'
  | 'nature'
  | 'interactive'
  | 'prop';

export type DepthLayer = 'floor' | 'furniture' | 'prop' | 'tall';

export interface CatalogItem {
  id: string;
  name: string;
  category: ObjectCategory;
  interaction: InteractionType;
  width: number;
  height: number;
  depthLayer?: DepthLayer;
  rotatable?: boolean;
  possibleActions?: string[];
  draggable: boolean;
  canHold: boolean;
  assetId: string;
  colorPrimary: string;
  colorSecondary?: string;
  description: string;
}

export interface WorldObject {
  id: string;
  catalogId: string;
  locationId: LocationId;
  roomId: string;
  x: number;
  y: number;
  rotation?: number;
  flipX?: boolean;
  zOffset?: number;
  isOpen?: boolean;
  isOn?: boolean;
  occupiedBy?: string | null;
  cookingSlots?: string[];
  affection?: number;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: [string, string];
  resultCatalogId: string;
}

export interface RoomDefinition {
  id: string;
  name: string;
  defaultWallpaper: string;
  defaultFloor: string;
  accentColor: string;
}

export interface LocationDefinition {
  id: LocationId;
  name: string;
  subtitle: string;
  playable: boolean;
  mapX: number;
  mapY: number;
  themeColor: string;
  rooms: RoomDefinition[];
}

export interface RoomCustomization {
  wallpaperId: string;
  floorId: string;
}

export interface PhotoAlbum {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

export interface PhotoMemory {
  id: string;
  albumId: string;
  locationId: LocationId;
  roomId: string;
  dataUrl: string;
  caption: string;
  createdAt: number;
}

export type RelationType =
  | 'Mae'
  | 'Pai'
  | 'Irma'
  | 'Irmao'
  | 'Avo'
  | 'Ava'
  | 'Primo'
  | 'Tio'
  | 'Cuidador'
  | 'MelhorAmigo'
  | 'Amigo'
  | 'Colega';

export interface CharacterRelationship {
  id: string;
  charA: string;
  charB: string;
  label: RelationType;
}

export interface FamilyGroup {
  id: string;
  name: string;
  memberIds: string[];
  residenceLocationId: LocationId;
  residenceRoomId: string;
  color: string;
}

export interface FriendGroup {
  id: string;
  name: string;
  memberIds: string[];
  color: string;
}

export type EventType =
  | 'birthday'
  | 'party'
  | 'picnic'
  | 'pajama_party'
  | 'outing'
  | 'family_reunion'
  | 'beach_day'
  | 'friends_visit';

export interface OrganizedEvent {
  id: string;
  type: EventType;
  title: string;
  locationId: LocationId;
  roomId: string;
  guestIds: string[];
  createdAt: number;
}

export interface StoryScene {
  id: string;
  title: string;
  locationId: LocationId;
  roomId: string;
  characterIds: string[];
  situationNote: string;
  createdAt: number;
}

export type CharacterReactionType =
  | 'smile_gift'
  | 'celebrate_party'
  | 'surprise'
  | 'wave'
  | 'eat_happy'
  | 'pet_animal'
  | 'dance_music'
  | 'hug_friend'
  | 'chat_friend'
  | 'play_joy';

export type PlayerActionId =
  | 'walk'
  | 'sit'
  | 'lie'
  | 'sleep'
  | 'eat'
  | 'drink'
  | 'dance'
  | 'play'
  | 'pet'
  | 'pickup'
  | 'deliver'
  | 'wave'
  | 'celebrate';

export type PairActionId =
  | 'hug'
  | 'chat'
  | 'gift'
  | 'play_together'
  | 'dance_together'
  | 'sit_together';

export type AssetCategory =
  | 'Characters'
  | 'Animals'
  | 'Clothing'
  | 'Furniture'
  | 'Food'
  | 'Decorations'
  | 'Nature'
  | 'Interactive'
  | 'Props'
  | 'Buildings'
  | 'Environments'
  | 'Rooms'
  | 'Animations'
  | 'Interface'
  | 'Sounds';

export type AssetOrigin =
  | 'Original SVG/Canvas'
  | 'Kenney CC0'
  | 'OpenGameArt CC0'
  | 'Lucide UI'
  | 'Web Audio Synth';

export type AssetLicense = 'Original' | 'CC0' | 'ISC';

export interface AssetMetadata {
  id: string;
  name: string;
  category: AssetCategory;
  size: string;
  origin: AssetOrigin;
  license: AssetLicense;
  sourceUrl?: string;
  packId?: string;
}

export interface ExternalAssetPack {
  packId: string;
  packName: string;
  origin: AssetOrigin;
  license: AssetLicense;
  assets: AssetMetadata[];
}

export interface SaveData {
  version: number;
  characters: CharacterConfig[];
  characterInstances: CharacterInstance[];
  worldObjects: WorldObject[];
  inventory: string[];
  roomCustomizations: Record<string, RoomCustomization>;
  unlockedLocations: LocationId[];
  photos: PhotoMemory[];
  albums: PhotoAlbum[];
  families: FamilyGroup[];
  relationships: CharacterRelationship[];
  friendGroups: FriendGroup[];
  organizedEvents: OrganizedEvent[];
  stories: StoryScene[];
  npcLivingEnabled: boolean;
  soundEnabled: boolean;
  activeLocationId: LocationId;
  activeRoomId: string;
  stickers: LocationId[];
}

export interface ContextualPrompt {
  objectId: string;
  catalogId: string;
  label: string;
  actionLabel: string;
  characterId: string;
  interaction: InteractionType;
}
