import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppScreen,
  CharacterConfig,
  EventType,
  ExpressionId,
  ExternalAssetPack,
  LocationId,
  PhotoAlbum,
  RelationType,
  RoomCustomization,
  SaveData,
  StoryScene,
} from './types/game';
import { getLocationById } from './data/environments';
import { resetLocationEnvironment } from './logic/gameRules';
import {
  loadImportedAssetPacks,
  loadSaveData,
  persistImportedAssetPacks,
  persistSaveData,
} from './logic/storage';
import { FamilySystem } from './systems/FamilySystem';
import { RelationshipSystem } from './systems/RelationshipSystem';
import { EventSystem } from './systems/EventSystem';
import { StorySystem } from './systems/StorySystem';
import { AlbumSystem } from './systems/AlbumSystem';
import { PhotoSystem } from './systems/PhotoSystem';
import { soundEngine } from './audio/soundEngine';
import { TitleScreen } from './components/TitleScreen';
import { TownMap } from './components/TownMap';
import { GameViewport } from './components/GameViewport';
import { CharacterCreatorScreen } from './components/CharacterCreatorScreen';
import { PhotoAlbumModal } from './components/PhotoModeOverlay';
import { AssetLibraryModal } from './components/AssetLibraryModal';
import { FamilyManagerModal } from './components/FamilyManagerModal';
import { StoryEventModal } from './components/StoryEventModal';
import { WorldScene } from './phaser/WorldScene';

export default function App() {
  const [saveData, setSaveData] = useState<SaveData>(() => loadSaveData());
  const [importedPacks, setImportedPacks] = useState<ExternalAssetPack[]>(() =>
    loadImportedAssetPacks()
  );

  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'map';
      }
    }
    return 'title';
  });

  const [creatorReturnScreen, setCreatorReturnScreen] = useState<'map' | 'world'>('map');
  const [creatorInitialCharId, setCreatorInitialCharId] = useState<string | undefined>(undefined);
  const [showAlbum, setShowAlbum] = useState(false);
  const [showAssets, setShowAssets] = useState(false);
  const [showFamilies, setShowFamilies] = useState(false);
  const [showStoriesEvents, setShowStoriesEvents] = useState(false);
  const phaserSceneRef = useRef<WorldScene | null>(null);

  // Sync audio & body data-state
  useEffect(() => {
    soundEngine.enabled = saveData.soundEnabled;
  }, [saveData.soundEnabled]);

  useEffect(() => {
    document.body.dataset.state =
      screen === 'title' ? 'title' : screen === 'creator' ? 'creator' : 'playing';
  }, [screen]);

  // Auto-save whenever saveData changes
  useEffect(() => {
    persistSaveData(saveData);
  }, [saveData]);

  const handleStartFromTitle = useCallback(() => {
    soundEngine.playCookSuccess();
    setScreen('map');
  }, []);

  const handleToggleSound = () => {
    setSaveData((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleToggleNpcLiving = () => {
    setSaveData((prev) => ({ ...prev, npcLivingEnabled: !prev.npcLivingEnabled }));
  };

  const handleEnterLocation = (locationId: LocationId) => {
    const loc = getLocationById(locationId);
    const defaultRoom = loc.rooms[0]?.id || 'sala';
    setSaveData((prev) => ({
      ...prev,
      activeLocationId: locationId,
      activeRoomId: defaultRoom,
      unlockedLocations: prev.unlockedLocations.includes(locationId)
        ? prev.unlockedLocations
        : [...prev.unlockedLocations, locationId],
    }));
    setScreen('world');
  };

  const handleCollectSticker = (locationId: LocationId) => {
    setSaveData((prev) => ({
      ...prev,
      stickers: prev.stickers.includes(locationId)
        ? prev.stickers
        : [...prev.stickers, locationId],
    }));
  };

  const handleOpenCreator = (from: 'map' | 'world', focusCharId?: string) => {
    setCreatorReturnScreen(from);
    setCreatorInitialCharId(focusCharId);
    setScreen('creator');
  };

  const handleUpdateCharacter = (updated: CharacterConfig) => {
    setSaveData((prev) => ({
      ...prev,
      characters: prev.characters.map((c) => (c.id === updated.id ? updated : c)),
    }));
    phaserSceneRef.current?.updateCharacterConfig(updated);
  };

  const handleSetCharacterExpression = (charId: string, expression: ExpressionId) => {
    setSaveData((prev) => ({
      ...prev,
      characters: prev.characters.map((c) =>
        c.id === charId ? { ...c, expression } : c
      ),
    }));
  };

  const handleCreateCharacter = (created: CharacterConfig) => {
    setSaveData((prev) => ({
      ...prev,
      characters: [...prev.characters, created],
      characterInstances: [
        ...prev.characterInstances,
        {
          characterId: created.id,
          locationId: prev.activeLocationId,
          roomId: prev.activeRoomId,
          x: 490,
          y: 340,
          pose: 'idle',
          holdingCatalogId: null,
        },
      ],
    }));
  };

  const handleDuplicateCharacter = (sourceId: string): CharacterConfig | null => {
    const source = saveData.characters.find((c) => c.id === sourceId);
    if (!source) return null;
    const copy: CharacterConfig = {
      ...source,
      id: `char_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name: `${source.name} 2`,
    };
    setSaveData((prev) => ({
      ...prev,
      characters: [...prev.characters, copy],
      characterInstances: [
        ...prev.characterInstances,
        {
          characterId: copy.id,
          locationId: prev.activeLocationId,
          roomId: prev.activeRoomId,
          x: 520,
          y: 345,
          pose: 'idle',
          holdingCatalogId: null,
        },
      ],
    }));
    return copy;
  };

  const handleDeleteCharacter = (characterId: string) => {
    setSaveData((prev) => {
      if (prev.characters.length <= 1) return prev;
      return {
        ...prev,
        characters: prev.characters.filter((c) => c.id !== characterId),
        characterInstances: prev.characterInstances.filter((i) => i.characterId !== characterId),
        families: prev.families.map((f) => ({
          ...f,
          memberIds: f.memberIds.filter((id) => id !== characterId),
        })),
        friendGroups: prev.friendGroups.map((g) => ({
          ...g,
          memberIds: g.memberIds.filter((id) => id !== characterId),
        })),
        relationships: prev.relationships.filter(
          (r) => r.charA !== characterId && r.charB !== characterId
        ),
      };
    });
  };

  const moveCharactersToScene = (
    prev: SaveData,
    charIds: string[],
    locationId: LocationId,
    roomId: string
  ): SaveData['characterInstances'] => {
    const updated = [...prev.characterInstances];
    charIds.forEach((charId, idx) => {
      const targetX = 280 + ((idx * 130) % 480);
      const targetY = 300 + Math.floor(idx / 4) * 70;
      const existingIdx = updated.findIndex((i) => i.characterId === charId);
      if (existingIdx >= 0) {
        updated[existingIdx] = {
          ...updated[existingIdx],
          locationId,
          roomId,
          x: targetX,
          y: targetY,
          pose: 'idle',
        };
      } else {
        updated.push({
          characterId: charId,
          locationId,
          roomId,
          x: targetX,
          y: targetY,
          pose: 'idle',
          holdingCatalogId: null,
        });
      }
    });
    return updated;
  };

  const handleBringToRoom = (characterId: string) => {
    setSaveData((prev) => ({
      ...prev,
      characterInstances: moveCharactersToScene(
        prev,
        [characterId],
        prev.activeLocationId,
        prev.activeRoomId
      ),
    }));
  };

  const handleSendCharacterTo = (
    characterId: string,
    targetLocationId: LocationId,
    targetRoomId: string,
    follow: boolean
  ) => {
    setSaveData((prev) => ({
      ...prev,
      characterInstances: moveCharactersToScene(
        prev,
        [characterId],
        targetLocationId,
        targetRoomId
      ),
      activeLocationId: follow ? targetLocationId : prev.activeLocationId,
      activeRoomId: follow ? targetRoomId : prev.activeRoomId,
    }));
    if (follow) {
      setScreen('world');
    }
  };

  const handleResetEnvironment = () => {
    setSaveData((prev) => {
      const reset = resetLocationEnvironment(
        prev.worldObjects,
        prev.roomCustomizations,
        prev.activeLocationId
      );
      return {
        ...prev,
        worldObjects: reset.worldObjects,
        roomCustomizations: reset.roomCustomizations,
      };
    });
  };

  const handleCreateAlbum = (name: string): PhotoAlbum => {
    const result = AlbumSystem.createAlbum(saveData.albums, name);
    setSaveData((prev) => ({
      ...prev,
      albums: AlbumSystem.createAlbum(prev.albums, name).albums.map((a, idx, arr) =>
        idx === arr.length - 1 ? result.created : a
      ),
    }));
    return result.created;
  };

  const handleSavePhoto = (dataUrl: string, caption: string, albumId: string) => {
    setSaveData((prev) => ({
      ...prev,
      photos: PhotoSystem.createPhoto(prev.photos, {
        albumId,
        locationId: prev.activeLocationId,
        roomId: prev.activeRoomId,
        dataUrl,
        caption,
      }).photos,
    }));
  };

  const handleOrganizeEvent = (params: {
    type: EventType;
    title: string;
    locationId: LocationId;
    roomId: string;
    guestIds: string[];
  }) => {
    const spawned = EventSystem.buildEventObjects({
      type: params.type,
      locationId: params.locationId,
      roomId: params.roomId,
    });
    setSaveData((prev) => ({
      ...prev,
      organizedEvents: EventSystem.organizeEvent(prev.organizedEvents, params).events,
      worldObjects: [...prev.worldObjects, ...spawned],
      characterInstances: moveCharactersToScene(
        prev,
        params.guestIds,
        params.locationId,
        params.roomId
      ),
      activeLocationId: params.locationId,
      activeRoomId: params.roomId,
    }));
    setShowStoriesEvents(false);
    setScreen('world');
  };

  const handleCreateStory = (params: {
    title: string;
    locationId: LocationId;
    roomId: string;
    characterIds: string[];
    situationNote: string;
  }) => {
    setSaveData((prev) => ({
      ...prev,
      stories: StorySystem.createStory(prev.stories, params).stories,
    }));
  };

  const handlePlayStory = (story: StoryScene) => {
    setSaveData((prev) => ({
      ...prev,
      characterInstances: moveCharactersToScene(
        prev,
        story.characterIds,
        story.locationId,
        story.roomId
      ),
      activeLocationId: story.locationId,
      activeRoomId: story.roomId,
    }));
    setShowStoriesEvents(false);
    setScreen('world');
  };

  const handleImportPack = (pack: ExternalAssetPack) => {
    setImportedPacks((prev) => {
      if (prev.some((p) => p.packId === pack.packId)) return prev;
      const next = [...prev, pack];
      persistImportedAssetPacks(next);
      return next;
    });
  };

  return (
    <div className="w-full h-full overflow-hidden">
      {screen === 'title' && (
        <TitleScreen
          characters={saveData.characters}
          soundEnabled={saveData.soundEnabled}
          onToggleSound={handleToggleSound}
          onStart={handleStartFromTitle}
        />
      )}

      {screen === 'map' && (
        <TownMap
          unlockedLocations={saveData.unlockedLocations}
          stickers={saveData.stickers}
          soundEnabled={saveData.soundEnabled}
          photoCount={saveData.photos.length}
          onToggleSound={handleToggleSound}
          onEnterLocation={handleEnterLocation}
          onCollectSticker={handleCollectSticker}
          onOpenCharacterCreator={() => handleOpenCreator('map')}
          onOpenFamilies={() => setShowFamilies(true)}
          onOpenStoriesEvents={() => setShowStoriesEvents(true)}
          onOpenAlbum={() => setShowAlbum(true)}
          onOpenAssetLibrary={() => setShowAssets(true)}
        />
      )}

      {screen === 'world' && (
        <GameViewport
          characters={saveData.characters}
          characterInstances={saveData.characterInstances}
          worldObjects={saveData.worldObjects}
          roomCustomizations={saveData.roomCustomizations}
          activeLocationId={saveData.activeLocationId}
          activeRoomId={saveData.activeRoomId}
          soundEnabled={saveData.soundEnabled}
          npcLivingEnabled={saveData.npcLivingEnabled}
          albums={saveData.albums}
          photoCount={saveData.photos.length}
          onChangeRoom={(roomId) =>
            setSaveData((prev) => ({ ...prev, activeRoomId: roomId }))
          }
          onReturnToMap={() => setScreen('map')}
          onToggleSound={handleToggleSound}
          onToggleNpcLiving={handleToggleNpcLiving}
          onObjectsChanged={(worldObjects) =>
            setSaveData((prev) => ({ ...prev, worldObjects }))
          }
          onCharactersChanged={(characterInstances) =>
            setSaveData((prev) => ({ ...prev, characterInstances }))
          }
          onChangeCustomization={(key: string, next: RoomCustomization) =>
            setSaveData((prev) => ({
              ...prev,
              roomCustomizations: { ...prev.roomCustomizations, [key]: next },
            }))
          }
          onResetEnvironment={handleResetEnvironment}
          onBringCharacterToRoom={handleBringToRoom}
          onSendCharacterTo={handleSendCharacterTo}
          onSetCharacterExpression={handleSetCharacterExpression}
          onOpenCharacters={(focusCharId) => handleOpenCreator('world', focusCharId)}
          onOpenFamilies={() => setShowFamilies(true)}
          onOpenStoriesEvents={() => setShowStoriesEvents(true)}
          onOpenAlbum={() => setShowAlbum(true)}
          onCreateAlbum={handleCreateAlbum}
          onSavePhoto={handleSavePhoto}
          sceneRefOut={phaserSceneRef}
        />
      )}

      {screen === 'creator' && (
        <CharacterCreatorScreen
          characters={saveData.characters}
          characterInstances={saveData.characterInstances}
          activeLocationId={saveData.activeLocationId}
          activeRoomId={saveData.activeRoomId}
          initialSelectedId={creatorInitialCharId}
          cameFromWorld={creatorReturnScreen === 'world'}
          onUpdateCharacter={handleUpdateCharacter}
          onCreateCharacter={handleCreateCharacter}
          onDuplicateCharacter={handleDuplicateCharacter}
          onDeleteCharacter={handleDeleteCharacter}
          onBringToRoom={handleBringToRoom}
          onBack={() => setScreen(creatorReturnScreen)}
          onConfirm={() => setScreen(creatorReturnScreen)}
        />
      )}

      {showFamilies && (
        <FamilyManagerModal
          characters={saveData.characters}
          families={saveData.families}
          friendGroups={saveData.friendGroups}
          relationships={saveData.relationships}
          onCreateFamily={(params) =>
            setSaveData((prev) => ({
              ...prev,
              families: FamilySystem.createFamily(prev.families, params),
            }))
          }
          onRenameFamily={(familyId, name) =>
            setSaveData((prev) => ({
              ...prev,
              families: FamilySystem.renameFamily(prev.families, familyId, name),
            }))
          }
          onSetFamilyResidence={(familyId, locId, roomId) =>
            setSaveData((prev) => ({
              ...prev,
              families: FamilySystem.setFamilyResidence(
                prev.families,
                familyId,
                locId,
                roomId
              ),
            }))
          }
          onToggleFamilyMember={(familyId, charId) =>
            setSaveData((prev) => ({
              ...prev,
              families: FamilySystem.toggleFamilyMember(prev.families, familyId, charId),
            }))
          }
          onDeleteFamily={(familyId) =>
            setSaveData((prev) => ({
              ...prev,
              families: FamilySystem.deleteFamily(prev.families, familyId),
            }))
          }
          onCreateFriendGroup={(name, memberIds) =>
            setSaveData((prev) => ({
              ...prev,
              friendGroups: FamilySystem.createFriendGroup(prev.friendGroups, {
                name,
                memberIds,
              }),
            }))
          }
          onToggleFriendMember={(groupId, charId) =>
            setSaveData((prev) => ({
              ...prev,
              friendGroups: FamilySystem.toggleFriendMember(
                prev.friendGroups,
                groupId,
                charId
              ),
            }))
          }
          onDeleteFriendGroup={(groupId) =>
            setSaveData((prev) => ({
              ...prev,
              friendGroups: FamilySystem.deleteFriendGroup(prev.friendGroups, groupId),
            }))
          }
          onSetRelationship={(charA, charB, label: RelationType) =>
            setSaveData((prev) => ({
              ...prev,
              relationships: RelationshipSystem.setRelationship(
                prev.relationships,
                charA,
                charB,
                label
              ),
            }))
          }
          onRemoveRelationship={(relId) =>
            setSaveData((prev) => ({
              ...prev,
              relationships: RelationshipSystem.removeRelationship(
                prev.relationships,
                relId
              ),
            }))
          }
          onBringGroupToScene={(memberIds, targetLocId, targetRoomId) => {
            setSaveData((prev) => {
              const loc = targetLocId || prev.activeLocationId;
              const rm = targetRoomId || prev.activeRoomId;
              return {
                ...prev,
                characterInstances: moveCharactersToScene(prev, memberIds, loc, rm),
                activeLocationId: loc,
                activeRoomId: rm,
              };
            });
            setShowFamilies(false);
            setScreen('world');
          }}
          onClose={() => setShowFamilies(false)}
        />
      )}

      {showStoriesEvents && (
        <StoryEventModal
          characters={saveData.characters}
          events={saveData.organizedEvents}
          stories={saveData.stories}
          activeLocationId={saveData.activeLocationId}
          activeRoomId={saveData.activeRoomId}
          onOrganizeEvent={handleOrganizeEvent}
          onDeleteEvent={(id) =>
            setSaveData((prev) => ({
              ...prev,
              organizedEvents: EventSystem.deleteEvent(prev.organizedEvents, id),
            }))
          }
          onCreateStory={handleCreateStory}
          onPlayStory={handlePlayStory}
          onDeleteStory={(id) =>
            setSaveData((prev) => ({
              ...prev,
              stories: StorySystem.deleteStory(prev.stories, id),
            }))
          }
          onJumpToMoment={(locId, roomId) => {
            setSaveData((prev) => ({
              ...prev,
              activeLocationId: locId,
              activeRoomId: roomId,
            }));
            setShowStoriesEvents(false);
            setScreen('world');
          }}
          onClose={() => setShowStoriesEvents(false)}
        />
      )}

      {showAlbum && (
        <PhotoAlbumModal
          photos={saveData.photos}
          albums={saveData.albums}
          onCreateAlbum={handleCreateAlbum}
          onRenameAlbum={(albumId, nextName) =>
            setSaveData((prev) => ({
              ...prev,
              albums: AlbumSystem.renameAlbum(prev.albums, albumId, nextName),
            }))
          }
          onDeleteAlbum={(albumId) =>
            setSaveData((prev) => {
              const res = AlbumSystem.deleteAlbum(prev.albums, prev.photos, albumId);
              return { ...prev, albums: res.albums, photos: res.photos };
            })
          }
          onDeletePhoto={(id) =>
            setSaveData((prev) => ({
              ...prev,
              photos: PhotoSystem.deletePhoto(prev.photos, id),
            }))
          }
          onClose={() => setShowAlbum(false)}
        />
      )}

      {showAssets && (
        <AssetLibraryModal
          importedPacks={importedPacks}
          onImportPack={handleImportPack}
          onClose={() => setShowAssets(false)}
        />
      )}
    </div>
  );
}
