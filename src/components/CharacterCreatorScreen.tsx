import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Footprints,
  Glasses,
  Palette,
  Plus,
  Scissors,
  Shirt,
  Shuffle,
  Smile,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import {
  ACCESSORIES_ASSET_DIRECTORY,
  BAG_ITEMS,
  EARRINGS_ITEMS,
  GLASSES_ITEMS,
  HAT_ITEMS,
  NECKLACE_ITEMS,
  buildAccessoryLayers,
} from '../assets/accessories/accessoryLayers';
import {
  buildEyeLayers,
  EYE_COLORS,
  EYE_STYLES,
} from '../assets/characters/eyes/eyeLayers';
import {
  buildFaceLayers,
  EYEBROW_STYLES,
  FACE_MARK_OPTIONS,
  FACE_SHAPES,
  FRECKLE_OPTIONS,
  getHeadShapes,
  NOSE_STYLES,
} from '../assets/characters/faces/faceLayers';
import {
  buildHairLayers,
  HAIR_COLORS,
  HAIR_STYLES,
} from '../assets/characters/hair/hairLayers';
import { buildMouthLayers, EXPRESSION_OPTIONS, MOUTH_STYLES } from '../assets/characters/mouths/mouthLayers';
import { BOTTOM_ITEMS, buildBottomLayers } from '../assets/clothing/bottoms/bottomLayers';
import { buildDressLayers, DRESS_ITEMS } from '../assets/clothing/dresses/dressLayers';
import { buildShoeLayers, SHOE_ITEMS } from '../assets/clothing/shoes/shoeLayers';
import { buildTopLayers, TOP_ITEMS } from '../assets/clothing/tops/topLayers';
import { CLOTHING_COLORS, SKIN_TONES } from '../data/starterCharacters';
import { getLocationById } from '../data/environments';
import { randomizeCharacterConfig } from '../logic/gameRules';
import {
  CharacterAnimationState,
  CharacterConfig,
  CharacterInstance,
  ClothingCategoryId,
  LocationId,
} from '../types/game';
import { soundEngine } from '../audio/soundEngine';
import { CharacterPreview, LayerThumbnailSvg } from './CharacterPreview';

interface CharacterCreatorScreenProps {
  characters: CharacterConfig[];
  characterInstances: CharacterInstance[];
  activeLocationId: LocationId;
  activeRoomId: string;
  initialSelectedId?: string;
  cameFromWorld: boolean;
  onUpdateCharacter: (updated: CharacterConfig) => void;
  onCreateCharacter: (created: CharacterConfig) => void;
  onDuplicateCharacter: (sourceId: string) => CharacterConfig | null;
  onDeleteCharacter: (characterId: string) => void;
  onBringToRoom: (characterId: string) => void;
  onBack: () => void;
  onConfirm: () => void;
}

type StudioCategory = 'aparencia' | 'cabelos' | 'roupas' | 'sapatos' | 'acessorios';

const STUDIO_CATEGORIES: { id: StudioCategory; label: string; icon: React.ReactNode; color: string }[] = [
  { id: 'aparencia', label: 'Aparência', icon: <Smile className="w-5 h-5" />, color: '#FF6B7A' },
  { id: 'cabelos', label: 'Cabelos', icon: <Scissors className="w-5 h-5" />, color: '#9E7BFF' },
  { id: 'roupas', label: 'Roupas', icon: <Shirt className="w-5 h-5" />, color: '#54B8FF' },
  { id: 'sapatos', label: 'Sapatos', icon: <Footprints className="w-5 h-5" />, color: '#FFB830' },
  { id: 'acessorios', label: 'Acessórios', icon: <Glasses className="w-5 h-5" />, color: '#4CD1A2' },
];

const CLOTHING_SUBCATEGORIES: { id: ClothingCategoryId; label: string }[] = [
  { id: 'camisetas', label: 'Camisetas' },
  { id: 'blusas', label: 'Blusas' },
  { id: 'vestidos', label: 'Vestidos' },
  { id: 'saias', label: 'Saias' },
  { id: 'calcas', label: 'Calças' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'pijamas', label: 'Pijamas' },
  { id: 'uniformes', label: 'Uniformes' },
  { id: 'festa', label: 'Roupas de Festa' },
  { id: 'praia', label: 'Roupas de Praia' },
];

const ANIM_OPTIONS: { id: CharacterAnimationState; label: string }[] = [
  { id: 'idle', label: 'Espera' },
  { id: 'blink', label: 'Piscar' },
  { id: 'walk', label: 'Caminhar' },
  { id: 'celebrate', label: 'Comemorar' },
  { id: 'surprised', label: 'Surpresa' },
];

export const CharacterCreatorScreen: React.FC<CharacterCreatorScreenProps> = ({
  characters,
  characterInstances,
  activeLocationId,
  activeRoomId,
  initialSelectedId,
  cameFromWorld,
  onUpdateCharacter,
  onCreateCharacter,
  onDuplicateCharacter,
  onDeleteCharacter,
  onBringToRoom,
  onBack,
  onConfirm,
}) => {
  const [selectedId, setSelectedId] = useState(
    () => initialSelectedId || characters[0]?.id || ''
  );
  const [category, setCategory] = useState<StudioCategory>('aparencia');
  const [clothingCat, setClothingCat] = useState<ClothingCategoryId>('camisetas');
  const [animState, setAnimState] = useState<CharacterAnimationState>('idle');
  const [confirmDeleteChar, setConfirmDeleteChar] = useState<CharacterConfig | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const selectedChar = characters.find((c) => c.id === selectedId) || characters[0];
  if (!selectedChar) return null;

  const activeLocation = getLocationById(activeLocationId);
  const activeRoom =
    activeLocation.rooms.find((r) => r.id === activeRoomId) || activeLocation.rooms[0];

  const isInCurrentRoom = characterInstances.some(
    (i) =>
      i.characterId === selectedChar.id &&
      i.locationId === activeLocationId &&
      i.roomId === activeRoomId
  );

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const updateChar = (patch: Partial<CharacterConfig>) => {
    soundEngine.playPop();
    onUpdateCharacter({ ...selectedChar, ...patch });
  };

  const handleSelectTop = (topId: CharacterConfig['topId']) => {
    const nextBottom =
      selectedChar.bottomId !== 'none' ? selectedChar.bottomId : 'bot_pants_jeans';
    const isSkirt = nextBottom.includes('skirt') || nextBottom.includes('tulle');
    updateChar({
      dressId: 'none',
      topId,
      bottomId: nextBottom,
      outfitType: isSkirt ? 'shirt_skirt' : 'shirt_pants',
    });
  };

  const handleSelectBottom = (bottomId: CharacterConfig['bottomId']) => {
    const nextTop =
      selectedChar.topId !== 'none' ? selectedChar.topId : 'top_tee_classic';
    const isSkirt = bottomId.includes('skirt') || bottomId.includes('tulle');
    updateChar({
      dressId: 'none',
      topId: nextTop,
      bottomId,
      outfitType: isSkirt ? 'shirt_skirt' : 'shirt_pants',
    });
  };

  const handleSelectDress = (dressId: CharacterConfig['dressId']) => {
    updateChar({
      dressId,
      topId: 'none',
      bottomId: 'none',
      outfitType: 'dress',
    });
  };

  const handleCreateNew = () => {
    soundEngine.playCookSuccess();
    const newId = `char_custom_${Date.now()}`;
    const base: CharacterConfig = {
      ...selectedChar,
      id: newId,
      name: `Amigo ${characters.length + 1}`,
    };
    const randomized = randomizeCharacterConfig(base);
    onCreateCharacter(randomized);
    setSelectedId(newId);
    flashStatus(`${randomized.name} criado!`);
  };

  const handleDuplicate = () => {
    soundEngine.playCookSuccess();
    const dup = onDuplicateCharacter(selectedChar.id);
    if (dup) {
      setSelectedId(dup.id);
      flashStatus(`${dup.name} duplicado!`);
    }
  };

  const handleRandomize = () => {
    soundEngine.playCookSuccess();
    const next = randomizeCharacterConfig(selectedChar);
    onUpdateCharacter(next);
    setAnimState('celebrate');
    setTimeout(() => setAnimState('idle'), 1100);
  };

  const handleConfirmDelete = () => {
    if (!confirmDeleteChar) return;
    if (characters.length <= 1) {
      setConfirmDeleteChar(null);
      flashStatus('Você precisa de pelo menos 1 personagem.');
      return;
    }
    const deletedId = confirmDeleteChar.id;
    const remaining = characters.filter((c) => c.id !== deletedId);
    onDeleteCharacter(deletedId);
    setConfirmDeleteChar(null);
    if (remaining[0]) {
      setSelectedId(remaining[0].id);
    }
    soundEngine.playDrop();
    flashStatus('Personagem removido.');
  };

  const filteredTops = TOP_ITEMS.filter((item) => item.category === clothingCat);
  const filteredBottoms = BOTTOM_ITEMS.filter((item) => item.category === clothingCat);
  const filteredDresses = DRESS_ITEMS.filter((item) => item.category === clothingCat);

  return (
    <div
      className="w-full h-full bg-[#FFF7EB] flex flex-col overflow-hidden"
      data-testid="character-creator-screen"
      data-assets-root={ACCESSORIES_ASSET_DIRECTORY}
    >
      {/* Top Studio Bar */}
      <header className="relative z-20 flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-[#FFFDF7] border-b-4 border-[#3B2E3E]/15 shrink-0">
        <button
          type="button"
          onClick={() => {
            soundEngine.playPop();
            onBack();
          }}
          aria-label="Voltar"
          className="toy-btn flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-2xl bg-white border-3 border-[#3B2E3E] font-bold text-sm text-[#3B2E3E] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>

        <h1 className="text-base sm:text-2xl font-display font-bold text-[#3B2E3E] truncate text-center">
          <span className="sm:hidden">Personagens</span>
          <span className="hidden sm:inline">Criador de Personagens</span>
        </h1>

        <button
          type="button"
          onClick={() => {
            soundEngine.playCookSuccess();
            onConfirm();
          }}
          className="toy-btn flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-2xl bg-[#4CD1A2] text-[#3B2E3E] border-3 border-[#3B2E3E] font-display font-bold text-sm sm:text-base cursor-pointer whitespace-nowrap shrink-0"
        >
          <Check className="w-5 h-5" />
          <span>Confirmar</span>
        </button>
      </header>

      {/* Saved Characters Bar (Select, New, Duplicate, Delete) */}
      <div className="flex items-center justify-between gap-2 px-3 sm:px-5 py-2 bg-[#FFF1DC] border-b-2 border-[#3B2E3E]/10 shrink-0 overflow-x-auto">
        <div className="flex items-center gap-2 overflow-x-auto py-0.5">
          {characters.map((char) => {
            const active = char.id === selectedChar.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setSelectedId(char.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#FF6B7A] text-white border-[#3B2E3E]'
                    : 'bg-white text-[#3B2E3E] border-[#3B2E3E]/25 hover:border-[#3B2E3E]'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-[#3B2E3E]/40 shrink-0"
                  style={{ backgroundColor: char.skinTone }}
                />
                <span>{char.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCreateNew}
            aria-label="Novo personagem"
            className="toy-btn flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-[#4CD1A2] text-[#3B2E3E] border-2 border-[#3B2E3E] font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Novo</span>
          </button>
          <button
            type="button"
            onClick={handleDuplicate}
            aria-label="Duplicar personagem"
            className="toy-btn flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-[#54B8FF] text-white border-2 border-[#3B2E3E] font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
          >
            <Copy className="w-4 h-4" />
            <span className="hidden sm:inline">Duplicar</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              setConfirmDeleteChar(selectedChar);
            }}
            aria-label={`Excluir ${selectedChar.name}`}
            disabled={characters.length <= 1}
            className={`toy-btn flex items-center gap-1 px-3 py-1.5 rounded-2xl border-2 border-[#3B2E3E] font-bold text-xs sm:text-sm whitespace-nowrap ${
              characters.length <= 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-60'
                : 'bg-[#FFE6EB] text-[#D63353] cursor-pointer'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Excluir</span>
          </button>
        </div>
      </div>

      {/* Main 3-Zone Studio: Left Category Panel + Center Character Spotlight + Right Visual Gallery */}
      <div className="flex-1 flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
        {/* Zone 1: Side Category Panel */}
        <aside
          aria-label="Categorias de personalização"
          className="lg:col-span-2 bg-[#FFFDF7] border-b-2 lg:border-b-0 lg:border-r-3 border-[#3B2E3E]/12 p-2 sm:p-3 flex lg:flex-col gap-1.5 sm:gap-2 overflow-x-auto lg:overflow-y-auto shrink-0"
        >
          {STUDIO_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setCategory(cat.id);
                }}
                className={`toy-btn flex items-center gap-2 px-3 sm:px-3.5 py-2.5 rounded-2xl border-3 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-white border-[#3B2E3E]'
                    : 'bg-white text-[#3B2E3E] border-[#3B2E3E]/20'
                }`}
                style={active ? { backgroundColor: cat.color } : undefined}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Zone 2: Center Spotlight Stage */}
        <section
          aria-label="Palco do personagem"
          className="lg:col-span-4 relative bg-gradient-to-b from-[#D7F1FF] via-[#FFF6E5] to-[#FFE7EE] px-3 py-2.5 sm:p-4 flex flex-col items-center justify-center gap-2 sm:gap-3 border-b-2 lg:border-b-0 lg:border-r-3 border-[#3B2E3E]/12 shrink-0"
        >
          {/* Decorative pastel halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-44 h-44 sm:w-64 sm:h-64 rounded-full bg-white/55"
          />

          {statusMessage && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-[#3B2E3E] text-white font-bold text-xs shadow-md whitespace-nowrap">
              {statusMessage}
            </div>
          )}

          {/* Large Real-Time Layered SVG Character */}
          <div className="relative z-10 flex items-center justify-center">
            <CharacterPreview
              character={selectedChar}
              size={128}
              animState={animState}
              className="sm:w-[196px] sm:h-[260px]"
            />
          </div>

          {/* Name Input + Randomize Button */}
          <div className="relative z-10 flex items-center gap-2 w-full max-w-xs justify-center">
            <input
              type="text"
              aria-label="Nome do personagem"
              value={selectedChar.name}
              maxLength={18}
              onChange={(e) => onUpdateCharacter({ ...selectedChar, name: e.target.value })}
              className="flex-1 min-w-0 text-center font-display font-bold text-sm sm:text-lg bg-white border-3 border-[#3B2E3E] rounded-2xl px-3 py-1 sm:py-1.5 text-[#3B2E3E]"
            />
            <button
              type="button"
              onClick={handleRandomize}
              aria-label="Personagem aleatório"
              title="Personagem aleatório"
              className="toy-btn flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl bg-[#FFB830] text-[#3B2E3E] border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer shrink-0"
            >
              <Shuffle className="w-4 h-4" />
              <span className="hidden sm:inline">Aleatório</span>
            </button>
          </div>

          {/* Animation Tester Strip */}
          <div className="relative z-10 flex items-center justify-start sm:justify-center gap-1.5 max-w-full overflow-x-auto py-0.5">
            {ANIM_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setAnimState(opt.id);
                }}
                className={`px-2.5 py-1 rounded-xl border-2 font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  animState === opt.id
                    ? 'bg-[#3B2E3E] text-white border-[#3B2E3E]'
                    : 'bg-white/90 text-[#3B2E3E] border-[#3B2E3E]/20 hover:border-[#3B2E3E]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Place Character directly into Active World Room */}
          {cameFromWorld && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playCookSuccess();
                onBringToRoom(selectedChar.id);
                flashStatus(
                  `${selectedChar.name} colocado em ${activeRoom?.name || activeLocation.name}!`
                );
              }}
              className={`relative z-10 toy-btn flex items-center gap-2 px-4 py-1.5 sm:py-2 rounded-2xl border-3 border-[#3B2E3E] font-bold text-xs sm:text-sm cursor-pointer ${
                isInCurrentRoom ? 'bg-[#4CD1A2] text-[#3B2E3E]' : 'bg-white text-[#3B2E3E]'
              }`}
            >
              {isInCurrentRoom ? (
                <>
                  <UserCheck className="w-4 h-4" />
                  <span>Em {activeRoom?.name || activeLocation.name}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#FF6B7A]" />
                  <span>Colocar em {activeRoom?.name || activeLocation.name}</span>
                </>
              )}
            </button>
          )}
        </section>

        {/* Zone 3: Visual Options Gallery */}
        <section
          aria-label="Galeria visual de opções"
          className="lg:col-span-6 flex-1 overflow-y-auto p-4 sm:p-5 space-y-6 bg-[#FFFDF7]"
        >
          {category === 'aparencia' && (
            <>
              {/* Tons de pele */}
              <div>
                <h2 className="font-display font-bold text-base mb-2.5">Tom de Pele</h2>
                <div className="flex flex-wrap gap-2.5">
                  {SKIN_TONES.map((tone) => (
                    <button
                      key={tone.id}
                      type="button"
                      aria-label={`Pele ${tone.name}`}
                      onClick={() => updateChar({ skinTone: tone.hex })}
                      className={`w-11 h-11 rounded-full border-3 cursor-pointer ${
                        selectedChar.skinTone === tone.hex
                          ? 'border-[#3B2E3E] scale-110 ring-2 ring-[#FF6B7A]'
                          : 'border-[#3B2E3E]/30'
                      }`}
                      style={{ backgroundColor: tone.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Formato do Rosto */}
              <div>
                <h2 className="font-display font-bold text-base mb-2.5">Formato do Rosto</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {FACE_SHAPES.map((fs) => (
                    <button
                      key={fs.id}
                      type="button"
                      onClick={() => updateChar({ faceShape: fs.id })}
                      className={`toy-btn flex flex-col items-center gap-1 p-2.5 rounded-2xl border-3 font-bold text-xs cursor-pointer ${
                        selectedChar.faceShape === fs.id
                          ? 'bg-[#FFE6EB] border-[#FF6B7A] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      <LayerThumbnailSvg
                        layers={[
                          {
                            id: `thumb_fs_${fs.id}`,
                            group: 'head',
                            zIndex: 1,
                            shapes: getHeadShapes(fs.id, selectedChar.skinTone),
                          },
                        ]}
                        viewBox="22 12 76 72"
                        size={44}
                      />
                      <span>{fs.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Olhos & Cor */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <h2 className="font-display font-bold text-base">Olhos</h2>
                  <div className="flex items-center gap-1.5">
                    {EYE_COLORS.map((ec) => (
                      <button
                        key={ec.id}
                        type="button"
                        aria-label={`Cor dos olhos ${ec.name}`}
                        onClick={() => updateChar({ eyeColor: ec.hex })}
                        className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                          selectedChar.eyeColor === ec.hex
                            ? 'border-[#3B2E3E] scale-110 ring-2 ring-[#54B8FF]'
                            : 'border-[#3B2E3E]/30'
                        }`}
                        style={{ backgroundColor: ec.hex }}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {EYE_STYLES.map((eye) => (
                    <button
                      key={eye.id}
                      type="button"
                      onClick={() => updateChar({ eyeStyle: eye.id })}
                      className={`toy-btn flex flex-col items-center gap-1 p-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                        selectedChar.eyeStyle === eye.id
                          ? 'bg-[#E5F6FF] border-[#54B8FF] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      <LayerThumbnailSvg
                        layers={buildEyeLayers({
                          eyeStyle: eye.id,
                          eyeColor: selectedChar.eyeColor,
                          expression: 'smile',
                        })}
                        viewBox="36 32 48 28"
                        size={40}
                      />
                      <span className="truncate max-w-full">{eye.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sobrancelhas & Nariz */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h2 className="font-display font-bold text-base mb-2">Sobrancelhas</h2>
                  <div className="grid grid-cols-3 gap-2">
                    {EYEBROW_STYLES.map((eb) => (
                      <button
                        key={eb.id}
                        type="button"
                        onClick={() => updateChar({ eyebrowStyle: eb.id })}
                        className={`px-2.5 py-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                          selectedChar.eyebrowStyle === eb.id
                            ? 'bg-[#FFB830] text-[#3B2E3E] border-[#3B2E3E]'
                            : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                        }`}
                      >
                        {eb.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display font-bold text-base mb-2">Nariz</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {NOSE_STYLES.map((ns) => (
                      <button
                        key={ns.id}
                        type="button"
                        onClick={() => updateChar({ noseStyle: ns.id })}
                        className={`px-2.5 py-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                          selectedChar.noseStyle === ns.id
                            ? 'bg-[#4CD1A2] text-[#3B2E3E] border-[#3B2E3E]'
                            : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                        }`}
                      >
                        {ns.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Boca & Expressão */}
              <div>
                <h2 className="font-display font-bold text-base mb-2.5">Boca</h2>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {MOUTH_STYLES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => updateChar({ mouthStyle: m.id })}
                      className={`toy-btn flex flex-col items-center gap-1 p-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                        selectedChar.mouthStyle === m.id
                          ? 'bg-[#FFE6EB] border-[#FF6B7A] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      <LayerThumbnailSvg
                        layers={buildMouthLayers({
                          mouthStyle: m.id,
                          expression: 'smile',
                        })}
                        viewBox="44 48 32 22"
                        size={36}
                      />
                      <span className="truncate max-w-full">{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display font-bold text-base mb-2.5">Expressão</h2>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {EXPRESSION_OPTIONS.map((exp) => (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => updateChar({ expression: exp.id })}
                      className={`px-3 py-2.5 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                        selectedChar.expression === exp.id
                          ? 'bg-[#FF6B7A] text-white border-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      {exp.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sardas & Marcas Decorativas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h2 className="font-display font-bold text-base mb-2">Sardas</h2>
                  <div className="grid grid-cols-3 gap-2">
                    {FRECKLE_OPTIONS.map((fr) => (
                      <button
                        key={fr.id}
                        type="button"
                        onClick={() => updateChar({ freckles: fr.id })}
                        className={`px-2.5 py-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                          selectedChar.freckles === fr.id
                            ? 'bg-[#FFB830] text-[#3B2E3E] border-[#3B2E3E]'
                            : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                        }`}
                      >
                        {fr.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display font-bold text-base mb-2">Marcas Decorativas</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {FACE_MARK_OPTIONS.map((fm) => (
                      <button
                        key={fm.id}
                        type="button"
                        onClick={() => updateChar({ faceMark: fm.id })}
                        className={`toy-btn flex flex-col items-center gap-1 p-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                          selectedChar.faceMark === fm.id
                            ? 'bg-[#F1EAFF] border-[#9E7BFF] text-[#3B2E3E]'
                            : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                        }`}
                      >
                        {fm.id !== 'none' && (
                          <LayerThumbnailSvg
                            layers={buildFaceLayers({
                              skinTone: selectedChar.skinTone,
                              faceShape: 'round',
                              eyebrowStyle: 'none',
                              hairColor: selectedChar.hairColor,
                              noseStyle: 'tiny_dot',
                              expression: 'smile',
                              freckles: 'none',
                              faceMark: fm.id,
                            })}
                            viewBox="24 20 72 60"
                            size={34}
                          />
                        )}
                        <span>{fm.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {category === 'cabelos' && (
            <>
              <div>
                <h2 className="font-display font-bold text-base mb-2.5">
                  Cor do Cabelo
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {HAIR_COLORS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      aria-label={`Cabelo ${col.name}`}
                      onClick={() => updateChar({ hairColor: col.hex })}
                      className={`w-10 h-10 rounded-full border-3 cursor-pointer ${
                        selectedChar.hairColor === col.hex
                          ? 'border-[#3B2E3E] scale-110 ring-2 ring-[#FFB830]'
                          : 'border-[#3B2E3E]/30'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display font-bold text-base mb-2.5">
                  Estilos de Penteado ({HAIR_STYLES.length})
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {HAIR_STYLES.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => updateChar({ hairStyle: style.id })}
                      className={`toy-btn flex flex-col items-center gap-1 p-2.5 rounded-2xl border-3 font-bold text-xs cursor-pointer ${
                        selectedChar.hairStyle === style.id
                          ? 'bg-[#F1EAFF] border-[#9E7BFF] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      <LayerThumbnailSvg
                        layers={[
                          ...buildHairLayers(style.id, selectedChar.hairColor).filter(
                            (l) => l.group === 'backHair'
                          ),
                          {
                            id: 'thumb_head_base',
                            group: 'head',
                            zIndex: 30,
                            shapes: getHeadShapes('round', selectedChar.skinTone),
                          },
                          ...buildHairLayers(style.id, selectedChar.hairColor).filter(
                            (l) => l.group === 'frontHair'
                          ),
                        ]}
                        viewBox="12 2 96 96"
                        size={54}
                      />
                      <span className="leading-tight text-center">{style.name}</span>
                      <span className="text-[10px] font-semibold text-[#6F5E73]">{style.tag}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {category === 'roupas' && (
            <>
              {/* 10 Clothing Category Filters */}
              <div>
                <h2 className="font-display font-bold text-base mb-2">Categorias de Roupas</h2>
                <div className="flex flex-wrap gap-1.5">
                  {CLOTHING_SUBCATEGORIES.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playPop();
                        setClothingCat(sub.id);
                      }}
                      className={`px-3 py-1.5 rounded-2xl border-2 font-bold text-xs cursor-pointer transition-colors ${
                        clothingCat === sub.id
                          ? 'bg-[#54B8FF] text-white border-[#3B2E3E]'
                          : 'bg-[#FFF1DC] text-[#3B2E3E] border-transparent hover:border-[#3B2E3E]/30'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Matching Items in Chosen Clothing Category */}
              <div className="space-y-4">
                {filteredTops.length > 0 && (
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#6F5E73] mb-2">
                      Peças de Cima
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {filteredTops.map((top) => (
                        <button
                          key={top.id}
                          type="button"
                          onClick={() => handleSelectTop(top.id)}
                          className={`toy-btn flex flex-col items-center gap-1 p-2.5 rounded-2xl border-3 font-bold text-xs cursor-pointer ${
                            selectedChar.topId === top.id && selectedChar.dressId === 'none'
                              ? 'bg-[#E5F6FF] border-[#54B8FF] text-[#3B2E3E]'
                              : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                          }`}
                        >
                          <LayerThumbnailSvg
                            layers={buildTopLayers(top.id, selectedChar.topColor)}
                            viewBox="24 68 72 44"
                            size={54}
                          />
                          <span>{top.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {filteredBottoms.length > 0 && (
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#6F5E73] mb-2">
                      Peças de Baixo
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {filteredBottoms.map((bot) => (
                        <button
                          key={bot.id}
                          type="button"
                          onClick={() => handleSelectBottom(bot.id)}
                          className={`toy-btn flex flex-col items-center gap-1 p-2.5 rounded-2xl border-3 font-bold text-xs cursor-pointer ${
                            selectedChar.bottomId === bot.id && selectedChar.dressId === 'none'
                              ? 'bg-[#E5F6FF] border-[#54B8FF] text-[#3B2E3E]'
                              : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                          }`}
                        >
                          <LayerThumbnailSvg
                            layers={buildBottomLayers(bot.id, selectedChar.bottomColor)}
                            viewBox="26 92 68 40"
                            size={54}
                          />
                          <span>{bot.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {filteredDresses.length > 0 && (
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#6F5E73] mb-2">
                      Peças Únicas / Vestidos
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {filteredDresses.map((dr) => (
                        <button
                          key={dr.id}
                          type="button"
                          onClick={() => handleSelectDress(dr.id)}
                          className={`toy-btn flex flex-col items-center gap-1 p-2.5 rounded-2xl border-3 font-bold text-xs cursor-pointer ${
                            selectedChar.dressId === dr.id
                              ? 'bg-[#FFE6EB] border-[#FF6B7A] text-[#3B2E3E]'
                              : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                          }`}
                        >
                          <LayerThumbnailSvg
                            layers={buildDressLayers(
                              dr.id,
                              selectedChar.topColor,
                              selectedChar.bottomColor
                            )}
                            viewBox="24 68 72 64"
                            size={56}
                          />
                          <span>{dr.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Independent Clothing Color Pickers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t-2 border-[#3B2E3E]/10">
                <div>
                  <div className="flex items-center gap-1.5 font-display font-bold text-sm mb-2">
                    <Palette className="w-4 h-4 text-[#FF6B7A]" />
                    <span>Cor Principal / Parte de Cima</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CLOTHING_COLORS.map((c) => (
                      <button
                        key={`top_col_${c.id}`}
                        type="button"
                        aria-label={`Cor superior ${c.name}`}
                        onClick={() => updateChar({ topColor: c.hex })}
                        className={`w-9 h-9 rounded-full border-3 cursor-pointer ${
                          selectedChar.topColor === c.hex
                            ? 'border-[#3B2E3E] scale-110'
                            : 'border-[#3B2E3E]/25'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 font-display font-bold text-sm mb-2">
                    <Palette className="w-4 h-4 text-[#54B8FF]" />
                    <span>Cor Secundária / Parte de Baixo</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CLOTHING_COLORS.map((c) => (
                      <button
                        key={`bot_col_${c.id}`}
                        type="button"
                        aria-label={`Cor inferior ${c.name}`}
                        onClick={() => updateChar({ bottomColor: c.hex })}
                        className={`w-9 h-9 rounded-full border-3 cursor-pointer ${
                          selectedChar.bottomColor === c.hex
                            ? 'border-[#3B2E3E] scale-110'
                            : 'border-[#3B2E3E]/25'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {category === 'sapatos' && (
            <>
              <div>
                <h2 className="font-display font-bold text-base mb-2.5">Modelos de Sapatos</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SHOE_ITEMS.map((shoe) => (
                    <button
                      key={shoe.id}
                      type="button"
                      onClick={() => updateChar({ shoesId: shoe.id })}
                      className={`toy-btn flex flex-col items-center gap-1.5 p-3 rounded-2xl border-3 font-bold text-sm cursor-pointer ${
                        selectedChar.shoesId === shoe.id
                          ? 'bg-[#FFF1CC] border-[#FFB830] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      <LayerThumbnailSvg
                        layers={buildShoeLayers(shoe.id, selectedChar.shoesColor)}
                        viewBox="32 118 56 32"
                        size={56}
                      />
                      <span>{shoe.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display font-bold text-base mb-2.5">Cor dos Sapatos</h2>
                <div className="flex flex-wrap gap-2.5">
                  {CLOTHING_COLORS.map((c) => (
                    <button
                      key={`shoe_col_${c.id}`}
                      type="button"
                      aria-label={`Sapato ${c.name}`}
                      onClick={() => updateChar({ shoesColor: c.hex })}
                      className={`w-10 h-10 rounded-full border-3 cursor-pointer ${
                        selectedChar.shoesColor === c.hex
                          ? 'border-[#3B2E3E] scale-110'
                          : 'border-[#3B2E3E]/25'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {category === 'acessorios' && (
            <>
              <div>
                <h2 className="font-display font-bold text-base mb-2">Chapéus e Laços</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {HAT_ITEMS.map((hat) => (
                    <button
                      key={hat.id}
                      type="button"
                      onClick={() => updateChar({ hat: hat.id })}
                      className={`toy-btn flex flex-col items-center gap-1 p-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                        selectedChar.hat === hat.id
                          ? 'bg-[#FFF1CC] border-[#FFB830] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      {hat.id !== 'none' && (
                        <LayerThumbnailSvg
                          layers={buildAccessoryLayers({
                            hat: hat.id,
                            glasses: 'none',
                            earrings: 'none',
                            necklace: 'none',
                            bag: 'none',
                          })}
                          viewBox="20 0 80 34"
                          size={44}
                        />
                      )}
                      <span>{hat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display font-bold text-base mb-2">Óculos</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {GLASSES_ITEMS.map((gl) => (
                    <button
                      key={gl.id}
                      type="button"
                      onClick={() => updateChar({ glasses: gl.id })}
                      className={`toy-btn flex flex-col items-center gap-1 p-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                        selectedChar.glasses === gl.id
                          ? 'bg-[#F1EAFF] border-[#9E7BFF] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      {gl.id !== 'none' && (
                        <LayerThumbnailSvg
                          layers={buildAccessoryLayers({
                            hat: 'none',
                            glasses: gl.id,
                            earrings: 'none',
                            necklace: 'none',
                            bag: 'none',
                          })}
                          viewBox="35 34 50 24"
                          size={44}
                        />
                      )}
                      <span>{gl.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h2 className="font-display font-bold text-base mb-2">Brincos</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {EARRINGS_ITEMS.map((er) => (
                      <button
                        key={er.id}
                        type="button"
                        onClick={() => updateChar({ earrings: er.id })}
                        className={`px-3 py-2.5 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                          selectedChar.earrings === er.id
                            ? 'bg-[#FFE6EB] border-[#FF6B7A] text-[#3B2E3E]'
                            : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                        }`}
                      >
                        {er.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display font-bold text-base mb-2">Colares</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {NECKLACE_ITEMS.map((nk) => (
                      <button
                        key={nk.id}
                        type="button"
                        onClick={() => updateChar({ necklace: nk.id })}
                        className={`px-3 py-2.5 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                          selectedChar.necklace === nk.id
                            ? 'bg-[#E5F6FF] border-[#54B8FF] text-[#3B2E3E]'
                            : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                        }`}
                      >
                        {nk.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-display font-bold text-base mb-2">Bolsas e Mochilas</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BAG_ITEMS.map((bag) => (
                    <button
                      key={bag.id}
                      type="button"
                      onClick={() => updateChar({ bag: bag.id })}
                      className={`toy-btn flex flex-col items-center gap-1 p-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                        selectedChar.bag === bag.id
                          ? 'bg-[#E3FBF1] border-[#4CD1A2] text-[#3B2E3E]'
                          : 'bg-white border-[#3B2E3E]/20 text-[#3B2E3E]'
                      }`}
                    >
                      {bag.id !== 'none' && (
                        <LayerThumbnailSvg
                          layers={buildAccessoryLayers({
                            hat: 'none',
                            glasses: 'none',
                            earrings: 'none',
                            necklace: 'none',
                            bag: bag.id,
                          })}
                          viewBox="12 72 96 50"
                          size={44}
                        />
                      )}
                      <span>{bag.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Delete Confirmation Dialog */}
      {confirmDeleteChar && (
        <div
          className="fixed inset-0 z-50 bg-[#3B2E3E]/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-char-title"
        >
          <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl space-y-4">
            <h2 id="delete-char-title" className="text-xl font-display font-bold text-[#3B2E3E]">
              Excluir {confirmDeleteChar.name}?
            </h2>
            <p className="text-sm font-semibold text-[#6F5E73]">
              Este personagem sairá da cidade e do inventário. Deseja continuar?
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDeleteChar(null)}
                className="toy-btn px-5 py-2.5 rounded-2xl bg-white border-3 border-[#3B2E3E] font-bold text-sm text-[#3B2E3E] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="toy-btn px-5 py-2.5 rounded-2xl bg-[#FF6B7A] text-white border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer"
              >
                Sim, Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
