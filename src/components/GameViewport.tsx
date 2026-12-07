import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import {
  ArrowDown,
  ArrowUp,
  Backpack,
  CalendarHeart,
  Camera,
  FlipHorizontal2,
  Heart,
  Map as MapIcon,
  MapPin,
  Palette,
  RotateCcw,
  RotateCw,
  Sparkles,
  Trash2,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CharacterConfig,
  CharacterInstance,
  CharacterReactionType,
  ContextualPrompt,
  ExpressionId,
  LocationId,
  PairActionId,
  PhotoAlbum,
  PlayerActionId,
  RoomCustomization,
  WorldObject,
} from '../types/game';
import { getLocationById, TOWN_LOCATIONS } from '../data/environments';
import { getCatalogItem } from '../data/catalogItems';
import {
  nudgeWorldObjectDepth,
  removeWorldObjectById,
  resetRoomObjects,
  rotateWorldObject,
  toggleFlipWorldObject,
} from '../logic/gameRules';
import {
  PAIR_ACTION_LIST,
  PLAYER_ACTION_LIST,
} from '../systems/CharacterReactionSystem';
import { WorldScene } from '../phaser/WorldScene';
import { InventoryDrawer } from './InventoryDrawer';
import { DecorationPanel } from './DecorationPanel';
import { PhotoModeOverlay } from './PhotoModeOverlay';
import { soundEngine } from '../audio/soundEngine';

interface GameViewportProps {
  characters: CharacterConfig[];
  characterInstances: CharacterInstance[];
  worldObjects: WorldObject[];
  roomCustomizations: Record<string, RoomCustomization>;
  activeLocationId: LocationId;
  activeRoomId: string;
  soundEnabled: boolean;
  npcLivingEnabled: boolean;
  albums: PhotoAlbum[];
  photoCount: number;
  onChangeRoom: (roomId: string) => void;
  onReturnToMap: () => void;
  onToggleSound: () => void;
  onToggleNpcLiving: () => void;
  onObjectsChanged: (objects: WorldObject[]) => void;
  onCharactersChanged: (instances: CharacterInstance[]) => void;
  onChangeCustomization: (locRoomKey: string, next: RoomCustomization) => void;
  onResetEnvironment: () => void;
  onBringCharacterToRoom: (characterId: string) => void;
  onSendCharacterTo: (
    characterId: string,
    targetLocationId: LocationId,
    targetRoomId: string,
    follow: boolean
  ) => void;
  onSetCharacterExpression: (charId: string, expression: ExpressionId) => void;
  onOpenCharacters: (focusCharId?: string) => void;
  onOpenFamilies: () => void;
  onOpenStoriesEvents: () => void;
  onOpenAlbum: () => void;
  onCreateAlbum: (name: string) => PhotoAlbum;
  onSavePhoto: (dataUrl: string, caption: string, albumId: string) => void;
  sceneRefOut: React.MutableRefObject<WorldScene | null>;
}

export const GameViewport: React.FC<GameViewportProps> = ({
  characters,
  characterInstances,
  worldObjects,
  roomCustomizations,
  activeLocationId,
  activeRoomId,
  soundEnabled,
  npcLivingEnabled,
  albums,
  photoCount,
  onChangeRoom,
  onReturnToMap,
  onToggleSound,
  onToggleNpcLiving,
  onObjectsChanged,
  onCharactersChanged,
  onChangeCustomization,
  onResetEnvironment,
  onBringCharacterToRoom,
  onSendCharacterTo,
  onSetCharacterExpression,
  onOpenCharacters,
  onOpenFamilies,
  onOpenStoriesEvents,
  onOpenAlbum,
  onCreateAlbum,
  onSavePhoto,
  sceneRefOut,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const phaserGameRef = useRef<Phaser.Game | null>(null);
  const sceneInstanceRef = useRef<WorldScene | null>(null);

  const [activeTool, setActiveTool] = useState<'none' | 'inventory' | 'decoration' | 'photo'>('none');
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [pairTargetId, setPairTargetId] = useState<string>('');
  const [showTravelPicker, setShowTravelPicker] = useState(false);
  const [confirmResetEnv, setConfirmResetEnv] = useState(false);
  const [prompt, setPrompt] = useState<ContextualPrompt | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const isDecorationMode = activeTool === 'decoration';

  const callbacksRef = useRef({
    onObjectsChanged,
    onCharactersChanged,
  });
  callbacksRef.current = { onObjectsChanged, onCharactersChanged };

  const locationDef = getLocationById(activeLocationId);
  const roomKey = `${activeLocationId}:${activeRoomId}`;
  const currentRoom = locationDef.rooms.find((r) => r.id === activeRoomId) || locationDef.rooms[0];
  const currentCustom = roomCustomizations[roomKey] || {
    wallpaperId: currentRoom?.defaultWallpaper || 'cream_stripes',
    floorId: currentRoom?.defaultFloor || 'warm_oak',
  };

  const charsInRoom = characterInstances
    .filter((i) => i.locationId === activeLocationId && i.roomId === activeRoomId)
    .map((inst) => characters.find((c) => c.id === inst.characterId))
    .filter((c): c is CharacterConfig => Boolean(c));

  const selectedCharacter =
    selectedCharacterId && charsInRoom.some((c) => c.id === selectedCharacterId)
      ? charsInRoom.find((c) => c.id === selectedCharacterId) || null
      : null;

  const peerCandidates = charsInRoom.filter((c) => c.id !== selectedCharacter?.id);
  const effectivePeer =
    peerCandidates.find((p) => p.id === pairTargetId) || peerCandidates[0] || null;

  const selectedObject =
    isDecorationMode && selectedObjectId
      ? worldObjects.find(
          (o) =>
            o.id === selectedObjectId &&
            o.locationId === activeLocationId &&
            o.roomId === activeRoomId
        ) || null
      : null;
  const selectedItem = selectedObject ? getCatalogItem(selectedObject.catalogId) : undefined;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  // Mount Phaser ONCE
  useEffect(() => {
    if (!mountRef.current || phaserGameRef.current) return;

    const worldScene = new WorldScene();
    worldScene.initBridge({
      onObjectsChanged: (objs) => callbacksRef.current.onObjectsChanged(objs),
      onCharactersChanged: (chars) => callbacksRef.current.onCharactersChanged(chars),
      onPromptChanged: (nextPrompt) => setPrompt(nextPrompt),
      onObjectSelected: (objId) => setSelectedObjectId(objId),
      onCharacterSelected: (charId) => setSelectedCharacterId(charId),
      onToast: (msg) => showToast(msg),
    });

    const game = new Phaser.Game({
      type: Phaser.CANVAS,
      parent: mountRef.current,
      width: 1180,
      height: 620,
      backgroundColor: '#FFFDF7',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [worldScene],
      render: {
        preserveDrawingBuffer: true,
        antialias: true,
      },
    });

    phaserGameRef.current = game;
    sceneInstanceRef.current = worldScene;
    sceneRefOut.current = worldScene;

    return () => {
      sceneRefOut.current = null;
      sceneInstanceRef.current = null;
      game.destroy(true);
      phaserGameRef.current = null;
    };
  }, [sceneRefOut]);

  const isPhotoModeRef = useRef(false);
  isPhotoModeRef.current = activeTool === 'photo';

  // Synchronize React state to Phaser without tearing down canvas
  useEffect(() => {
    const scene = sceneInstanceRef.current;
    if (!scene) return;

    const timer = setTimeout(() => {
      scene.syncExternalState({
        characters,
        characterInstances,
        worldObjects,
        roomCustomizations,
        activeLocationId,
        activeRoomId,
        isPhotoMode: isPhotoModeRef.current,
        isDecorationMode,
        selectedObjectId,
        selectedCharacterId,
        npcLivingEnabled,
      });
    }, 40);

    return () => clearTimeout(timer);
  }, [
    characters,
    characterInstances,
    worldObjects,
    roomCustomizations,
    activeLocationId,
    activeRoomId,
    isDecorationMode,
    selectedObjectId,
    selectedCharacterId,
    npcLivingEnabled,
  ]);

  // Clear selection & popovers when switching rooms
  useEffect(() => {
    setSelectedObjectId(null);
    setShowTravelPicker(false);
    setConfirmResetEnv(false);
  }, [activeLocationId, activeRoomId]);

  const handleSpawnItem = (catalogId: string) => {
    const item = getCatalogItem(catalogId);
    if (!item) return;
    const newId = `obj_spawn_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const newObj: WorldObject = {
      id: newId,
      catalogId,
      locationId: activeLocationId,
      roomId: activeRoomId,
      x: 470 + Math.round((Math.random() - 0.5) * 180),
      y: item.depthLayer === 'tall' ? 245 : 320 + Math.round((Math.random() - 0.5) * 90),
      isOn: catalogId === 'lamp' || catalogId === 'radio',
      isOpen: false,
      rotation: 0,
      flipX: false,
      zOffset: 0,
    };
    onObjectsChanged([...worldObjects, newObj]);
    if (isDecorationMode) {
      setSelectedObjectId(newId);
    }
    showToast(`${item.name} adicionado ao ambiente!`);
  };

  const handleRotateSelected = () => {
    if (!selectedObject) return;
    soundEngine.playPop();
    onObjectsChanged(rotateWorldObject(worldObjects, selectedObject.id, 90));
  };

  const handleFlipSelected = () => {
    if (!selectedObject) return;
    soundEngine.playPop();
    onObjectsChanged(toggleFlipWorldObject(worldObjects, selectedObject.id));
  };

  const handleNudgeDepth = (delta: number) => {
    if (!selectedObject) return;
    soundEngine.playPop();
    onObjectsChanged(nudgeWorldObjectDepth(worldObjects, selectedObject.id, delta));
  };

  const handleDeleteSelected = () => {
    if (!selectedObject) return;
    soundEngine.playSwitch();
    const label = selectedItem?.name || 'Objeto';
    onObjectsChanged(removeWorldObjectById(worldObjects, selectedObject.id));
    setSelectedObjectId(null);
    showToast(`${label} removido!`);
  };

  const handleResetRoom = () => {
    onObjectsChanged(resetRoomObjects(worldObjects, activeLocationId, activeRoomId));
    if (currentRoom) {
      onChangeCustomization(roomKey, {
        wallpaperId: currentRoom.defaultWallpaper,
        floorId: currentRoom.defaultFloor,
      });
    }
    setSelectedObjectId(null);
    showToast(`Cômodo ${currentRoom?.name || ''} restaurado!`);
  };

  const handleConfirmResetEnvironment = () => {
    soundEngine.playCookSuccess();
    onResetEnvironment();
    setSelectedObjectId(null);
    setConfirmResetEnv(false);
    showToast(`${locationDef.name}: ambiente inteiro reiniciado!`);
  };

  const handleSnapPhoto = (caption: string, albumId: string) => {
    const dataUrl = sceneInstanceRef.current?.captureCanvasSnapshot();
    if (dataUrl) {
      onSavePhoto(dataUrl, caption, albumId);
      showToast('Foto guardada no Álbum!');
    }
  };

  const handlePlayerAction = (actionId: PlayerActionId) => {
    if (!selectedCharacter) return;
    sceneInstanceRef.current?.executeCharacterAction(selectedCharacter.id, actionId);
  };

  const handlePairAction = (pairActionId: PairActionId) => {
    if (!selectedCharacter || !effectivePeer) return;
    sceneInstanceRef.current?.executePairInteraction(
      selectedCharacter.id,
      effectivePeer.id,
      pairActionId
    );
  };

  const handleTriggerPhotoPose = (charId: string, reaction: CharacterReactionType) => {
    sceneInstanceRef.current?.triggerReactionForCharacter(charId, reaction);
  };

  return (
    <div className="relative w-full h-full bg-[#FFF7EB] overflow-hidden flex flex-col">
      {/* Top Kid-Friendly Navigation Strip */}
      <header
        className={`relative z-30 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 px-2.5 sm:px-4 py-2 bg-[#FFFDF7] border-b-3 border-[#3B2E3E]/15 shrink-0 ${
          activeTool === 'photo' ? 'invisible pointer-events-none' : ''
        }`}
      >
        <div className="order-1 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              setActiveTool('none');
              setSelectedObjectId(null);
              onReturnToMap();
            }}
            aria-label="Voltar ao mapa"
            className="toy-btn flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#54B8FF] text-white border-3 border-[#3B2E3E] font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap min-h-[40px]"
          >
            <MapIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Mapa</span>
          </button>

          <span className="hidden lg:inline font-display font-bold text-lg text-[#3B2E3E] whitespace-nowrap">
            {locationDef.name}
          </span>
        </div>

        {/* Room Tabs */}
        <nav
          aria-label="Cômodos e áreas"
          className="order-3 sm:order-2 w-full sm:w-auto flex items-center gap-1.5 overflow-x-auto py-0.5 min-w-0"
        >
          {locationDef.rooms.map((room) => {
            const active = room.id === activeRoomId;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  onChangeRoom(room.id);
                }}
                className={`px-2.5 sm:px-3.5 py-1.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer border-2 transition-colors min-h-[38px] ${
                  active
                    ? 'bg-[#FF6B7A] text-white border-[#3B2E3E]'
                    : 'bg-[#FFF1DC] text-[#3B2E3E] border-transparent hover:border-[#3B2E3E]/30'
                }`}
              >
                {room.name}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: NPC Living + Families + Events + Reset Environment + Sound */}
        <div className="order-2 sm:order-3 flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onToggleNpcLiving();
              showToast(
                !npcLivingEnabled
                  ? 'NPCs reativos ligados! Eles respondem às suas interações.'
                  : 'NPCs em modo silencioso.'
              );
            }}
            aria-pressed={npcLivingEnabled}
            aria-label="Dar Vida aos NPCs"
            title="Quando ligado, outros personagens reagem às suas ações (sem agir sozinhos)"
            className={`toy-btn flex items-center gap-1 px-2.5 py-1.5 rounded-2xl border-3 border-[#3B2E3E] font-extrabold text-xs cursor-pointer whitespace-nowrap min-h-[40px] ${
              npcLivingEnabled
                ? 'bg-[#4CD1A2] text-[#3B2E3E]'
                : 'bg-white text-[#6F5E73]'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline">Dar Vida NPCs</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onOpenFamilies();
            }}
            aria-label="Famílias e Amigos"
            title="Famílias e Amigos"
            className="toy-btn w-10 h-10 md:w-auto md:px-3 rounded-2xl bg-[#FFE6EB] border-3 border-[#3B2E3E] flex items-center justify-center gap-1 text-xs font-extrabold text-[#3B2E3E] cursor-pointer shrink-0"
          >
            <Heart className="w-4 h-4 text-[#FF6B7A]" />
            <span className="hidden xl:inline">Famílias</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onOpenStoriesEvents();
            }}
            aria-label="Eventos e Histórias"
            title="Eventos e Histórias"
            className="toy-btn w-10 h-10 md:w-auto md:px-3 rounded-2xl bg-[#E7F6FF] border-3 border-[#3B2E3E] flex items-center justify-center gap-1 text-xs font-extrabold text-[#3B2E3E] cursor-pointer shrink-0"
          >
            <CalendarHeart className="w-4 h-4 text-[#54B8FF]" />
            <span className="hidden xl:inline">Eventos</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              setConfirmResetEnv((v) => !v);
            }}
            aria-label="Resetar Ambiente"
            title="Recomeçar este ambiente inteiro"
            className="toy-btn w-10 h-10 md:w-auto md:px-3 rounded-2xl bg-[#FFF1DC] border-3 border-[#3B2E3E] flex items-center justify-center gap-1 text-xs font-extrabold text-[#3B2E3E] cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4 text-[#FF6B7A]" />
            <span className="hidden lg:inline">Resetar</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Silenciar som' : 'Ativar som'}
            className="toy-btn w-10 h-10 rounded-2xl bg-white border-3 border-[#3B2E3E] flex items-center justify-center text-[#3B2E3E] shrink-0 cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#FF6B7A]" />
            )}
          </button>
        </div>
      </header>

      {/* Center Top-Down 2D Interactive Canvas */}
      <main className="relative flex-1 flex items-center justify-center overflow-hidden bg-[#FFF5DF]">
        <div
          ref={mountRef}
          data-testid="phaser-stage"
          className="w-full h-full flex items-center justify-center"
        />

        {/* Reset Whole Environment Confirmation Popover */}
        {confirmResetEnv && (
          <div
            role="dialog"
            aria-label="Confirmar reset do ambiente"
            className="animate-pop-in absolute top-3 right-3 z-40 bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl p-4 shadow-2xl max-w-xs"
          >
            <div className="font-display font-bold text-base text-[#3B2E3E]">
              Recomeçar {locationDef.name}?
            </div>
            <p className="text-xs font-semibold text-[#6F5E73] mt-1">
              Isso restaura os móveis, objetos e paredes de todos os cômodos deste local.
            </p>
            <div className="flex items-center justify-end gap-2 mt-3">
              <button
                type="button"
                onClick={() => setConfirmResetEnv(false)}
                className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#3B2E3E]/30 text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmResetEnvironment}
                className="toy-btn px-3.5 py-1.5 rounded-xl bg-[#FF6B7A] text-white border-2 border-[#3B2E3E] text-xs font-extrabold cursor-pointer"
              >
                Sim, Resetar Tudo
              </button>
            </div>
          </div>
        )}

        {/* Play Mode Contextual Object Interaction Button */}
        {!isDecorationMode && prompt && activeTool !== 'photo' && (
          <button
            type="button"
            onClick={() => sceneInstanceRef.current?.triggerActivePrompt()}
            className="toy-btn absolute top-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-5 py-2 rounded-full bg-[#FFFDF7] border-3 border-[#FF6B7A] text-[#3B2E3E] font-extrabold text-sm cursor-pointer shadow-lg whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-[#FF6B7A]" />
            <span>
              {prompt.label}: {prompt.actionLabel}
            </span>
          </button>
        )}

        {/* Separate Decoration Mode Floating Object Manipulation Bar */}
        {isDecorationMode && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 max-w-[96vw]">
            {selectedObject && selectedItem ? (
              <div
                className="animate-pop-in flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 rounded-2xl bg-[#FFFDF7] border-3 border-[#9E7BFF] shadow-xl"
                role="toolbar"
                aria-label="Ações do objeto selecionado"
              >
                <span className="text-xs sm:text-sm font-extrabold text-[#3B2E3E] px-2">
                  {selectedItem.name}
                </span>

                {selectedItem.rotatable !== false && (
                  <button
                    type="button"
                    onClick={handleRotateSelected}
                    aria-label="Girar objeto"
                    className="toy-btn inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F1EAFF] border-2 border-[#3B2E3E] text-xs font-bold text-[#3B2E3E] cursor-pointer min-h-[36px]"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-[#9E7BFF]" />
                    <span>Girar</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleFlipSelected}
                  aria-label="Espelhar objeto"
                  className="toy-btn inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#E7F6FF] border-2 border-[#3B2E3E] text-xs font-bold text-[#3B2E3E] cursor-pointer min-h-[36px]"
                >
                  <FlipHorizontal2 className="w-3.5 h-3.5 text-[#54B8FF]" />
                  <span>Espelhar</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNudgeDepth(15)}
                  aria-label="Trazer para frente"
                  className="toy-btn inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-white border-2 border-[#3B2E3E] text-xs font-bold text-[#3B2E3E] cursor-pointer min-h-[36px]"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Frente</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNudgeDepth(-15)}
                  aria-label="Enviar para trás"
                  className="toy-btn inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-white border-2 border-[#3B2E3E] text-xs font-bold text-[#3B2E3E] cursor-pointer min-h-[36px]"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Trás</span>
                </button>

                <button
                  type="button"
                  onClick={handleDeleteSelected}
                  aria-label="Remover objeto"
                  className="toy-btn inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FFE6EB] border-2 border-[#3B2E3E] text-xs font-extrabold text-[#B82438] cursor-pointer min-h-[36px]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Excluir</span>
                </button>
              </div>
            ) : (
              <div className="px-4 py-2 rounded-2xl bg-[#9E7BFF] border-3 border-[#3B2E3E] text-white font-extrabold text-xs sm:text-sm shadow-lg whitespace-nowrap">
                Modo Decoração — Toque ou arraste qualquer móvel e objeto
              </div>
            )}
          </div>
        )}

        {/* Player-Controlled Character Action Bar (zero autonomous AI — player commands everything!) */}
        {!isDecorationMode && activeTool === 'none' && selectedCharacter && (
          <div
            className="animate-pop-in absolute bottom-2.5 left-1/2 -translate-x-1/2 z-30 w-[96%] max-w-4xl bg-[#FFFDF7] border-3 border-[#3B2E3E] rounded-3xl px-3 py-2 shadow-xl"
            role="region"
            aria-label={`Controles de ${selectedCharacter.name}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-display font-bold text-sm sm:text-base text-[#3B2E3E] truncate">
                  {selectedCharacter.name}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playPop();
                    setShowTravelPicker((v) => !v);
                  }}
                  className="toy-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FFB830] border-2 border-[#3B2E3E] text-xs font-extrabold text-[#3B2E3E] cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Levar para...</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto">
                {effectivePeer ? (
                  <>
                    <span className="text-[11px] font-extrabold text-[#6F5E73] whitespace-nowrap">
                      Com:
                    </span>
                    <select
                      aria-label="Escolher outro personagem para interagir"
                      value={effectivePeer.id}
                      onChange={(e) => setPairTargetId(e.target.value)}
                      className="px-2 py-1 rounded-xl bg-[#FFE6EB] border-2 border-[#3B2E3E]/30 text-xs font-extrabold text-[#3B2E3E]"
                    >
                      {peerCandidates.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    {PAIR_ACTION_LIST.map((pa) => (
                      <button
                        key={pa.id}
                        type="button"
                        onClick={() => handlePairAction(pa.id)}
                        className="px-2.5 py-1 rounded-xl bg-[#FFE6EB] hover:bg-[#FFD0DB] border-2 border-[#3B2E3E] text-[11px] font-extrabold text-[#3B2E3E] whitespace-nowrap cursor-pointer"
                      >
                        {pa.label}
                      </button>
                    ))}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTool('inventory')}
                    className="px-2.5 py-1 rounded-xl bg-[#E7F6FF] border-2 border-[#3B2E3E]/40 text-xs font-extrabold text-[#3B2E3E] cursor-pointer whitespace-nowrap"
                  >
                    + Trazer outro personagem para interagir
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedCharacterId(null)}
                  aria-label="Desmarcar personagem"
                  className="w-7 h-7 rounded-full bg-white border-2 border-[#3B2E3E]/30 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Single-Player Action Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {PLAYER_ACTION_LIST.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => handlePlayerAction(act.id)}
                  className="px-2.5 py-1 rounded-xl bg-[#F4F0FF] hover:bg-[#E7DFFF] border-2 border-[#3B2E3E]/25 text-xs font-extrabold text-[#3B2E3E] whitespace-nowrap shrink-0 cursor-pointer min-h-[32px]"
                >
                  {act.label}
                </button>
              ))}
            </div>

            {/* Travel Destination Picker Popover */}
            {showTravelPicker && (
              <div className="mt-2 pt-2 border-t-2 border-[#3B2E3E]/10 max-h-40 overflow-y-auto">
                <div className="text-xs font-extrabold text-[#6F5E73] mb-1.5">
                  Escolha onde levar {selectedCharacter.name}:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {TOWN_LOCATIONS.filter((l) => l.playable).map((loc) => (
                    <div
                      key={loc.id}
                      className="p-2 rounded-2xl bg-[#FFF8EE] border-2 border-[#3B2E3E]/20"
                    >
                      <div className="text-xs font-extrabold text-[#3B2E3E] mb-1">
                        {loc.name}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {loc.rooms.map((rm) => (
                          <button
                            key={rm.id}
                            type="button"
                            onClick={() => {
                              soundEngine.playCookSuccess();
                              setShowTravelPicker(false);
                              onSendCharacterTo(selectedCharacter.id, loc.id, rm.id, true);
                              showToast(
                                `${selectedCharacter.name} foi para ${loc.name} (${rm.name})!`
                              );
                            }}
                            className="px-2 py-1 rounded-lg bg-white hover:bg-[#FFB830] border border-[#3B2E3E]/30 text-[11px] font-bold text-[#3B2E3E] cursor-pointer"
                          >
                            {rm.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Toast Feedback */}
        {toast && (
          <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-40 px-5 py-2 rounded-full bg-[#3B2E3E] text-white font-bold text-sm shadow-lg animate-pop-in whitespace-nowrap">
            {toast}
          </div>
        )}
      </main>

      {/* Bottom Kid-Friendly Exploration Dock */}
      <footer
        className={`relative z-30 flex items-center justify-center gap-1.5 sm:gap-4 px-2 sm:px-3 py-2 sm:py-2.5 bg-[#FFFDF7] border-t-3 border-[#3B2E3E]/15 shrink-0 ${
          activeTool === 'photo' ? 'invisible pointer-events-none' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playPop();
            setSelectedObjectId(null);
            setActiveTool((t) => (t === 'inventory' ? 'none' : 'inventory'));
          }}
          className={`toy-btn flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 flex-1 sm:flex-initial px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-2xl border-3 border-[#3B2E3E] font-bold text-[11px] sm:text-sm cursor-pointer whitespace-nowrap min-h-[44px] ${
            activeTool === 'inventory' ? 'bg-[#FFB830] text-[#3B2E3E]' : 'bg-white text-[#3B2E3E]'
          }`}
        >
          <Backpack className="w-5 h-5 text-[#FF6B7A] shrink-0" />
          <span>Inventário</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playPop();
            setActiveTool('none');
            setSelectedObjectId(null);
            onOpenCharacters(selectedCharacter?.id);
          }}
          className="toy-btn flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 flex-1 sm:flex-initial px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-2xl bg-white border-3 border-[#3B2E3E] font-bold text-[11px] sm:text-sm text-[#3B2E3E] cursor-pointer whitespace-nowrap min-h-[44px]"
        >
          <Users className="w-5 h-5 text-[#54B8FF] shrink-0" />
          <span>Personagens</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playPop();
            setSelectedObjectId(null);
            setActiveTool('photo');
            sceneInstanceRef.current?.setPhotoMode(true);
          }}
          className="toy-btn flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 flex-1 sm:flex-initial px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-2xl bg-white border-3 border-[#3B2E3E] font-bold text-[11px] sm:text-sm text-[#3B2E3E] cursor-pointer whitespace-nowrap min-h-[44px]"
        >
          <Camera className="w-5 h-5 text-[#9E7BFF] shrink-0" />
          <span>Foto</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playPop();
            setSelectedObjectId(null);
            setActiveTool((t) => (t === 'decoration' ? 'none' : 'decoration'));
          }}
          className={`toy-btn flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 flex-1 sm:flex-initial px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-2xl border-3 border-[#3B2E3E] font-bold text-[11px] sm:text-sm cursor-pointer whitespace-nowrap min-h-[44px] ${
            activeTool === 'decoration' ? 'bg-[#9E7BFF] text-white' : 'bg-white text-[#3B2E3E]'
          }`}
        >
          <Palette className="w-5 h-5 shrink-0" />
          <span>{activeTool === 'decoration' ? 'Sair Decoração' : 'Decoração'}</span>
        </button>
      </footer>

      {/* Active Tool Drawers */}
      {activeTool === 'inventory' && (
        <InventoryDrawer
          characters={characters}
          characterInstances={characterInstances}
          activeLocationId={activeLocationId}
          activeRoomId={activeRoomId}
          onSpawnItem={handleSpawnItem}
          onBringCharacterToRoom={(charId) => {
            onBringCharacterToRoom(charId);
            setSelectedCharacterId(charId);
            const char = characters.find((c) => c.id === charId);
            showToast(`${char?.name || 'Personagem'} chegou ao ambiente!`);
          }}
          onEditCharacter={(charId) => {
            setActiveTool('none');
            onOpenCharacters(charId);
          }}
          onClose={() => setActiveTool('none')}
        />
      )}

      {activeTool === 'decoration' && (
        <DecorationPanel
          currentCustomization={currentCustom}
          onChangeCustomization={(next) => onChangeCustomization(roomKey, next)}
          onSpawnFurniture={handleSpawnItem}
          onResetRoom={handleResetRoom}
          onResetEnvironment={handleConfirmResetEnvironment}
          onClose={() => {
            setActiveTool('none');
            setSelectedObjectId(null);
          }}
        />
      )}

      {activeTool === 'photo' && (
        <PhotoModeOverlay
          charactersInRoom={charsInRoom}
          albums={albums}
          photoCount={photoCount}
          onSetExpression={(charId, exp) => {
            onSetCharacterExpression(charId, exp);
            sceneInstanceRef.current?.setCharacterExpressionOverride(charId, exp);
          }}
          onTriggerPose={handleTriggerPhotoPose}
          onCreateAlbum={onCreateAlbum}
          onSnap={handleSnapPhoto}
          onOpenAlbum={() => {
            setActiveTool('none');
            sceneInstanceRef.current?.setPhotoMode(false);
            onOpenAlbum();
          }}
          onClose={() => {
            setActiveTool('none');
            sceneInstanceRef.current?.setPhotoMode(false);
          }}
        />
      )}
    </div>
  );
};
