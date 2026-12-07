import Phaser from 'phaser';
import {
  CharacterConfig,
  CharacterInstance,
  CharacterReactionType,
  ContextualPrompt,
  ExpressionId,
  LocationId,
  PairActionId,
  PlayerActionId,
  RoomCustomization,
  WorldObject,
} from '../types/game';
import { getCatalogItem } from '../data/catalogItems';
import { renderTopDownStage } from '../assets/rooms/roomStageRenderer';
import {
  findMatchingRecipe,
  getContextualPrompt,
  getObjectDepth,
} from '../logic/gameRules';
import { CharacterReactionSystem } from '../systems/CharacterReactionSystem';
import { soundEngine } from '../audio/soundEngine';
import {
  generateAllWorldTextures,
  generateCharacterTexture,
  getCharacterTextureKey,
  getTextureKeyForObject,
} from './textureGenerator';

export interface SceneBridgeCallbacks {
  onObjectsChanged: (objects: WorldObject[]) => void;
  onCharactersChanged: (instances: CharacterInstance[]) => void;
  onPromptChanged: (prompt: ContextualPrompt | null) => void;
  onObjectSelected?: (objectId: string | null) => void;
  onCharacterSelected?: (characterId: string | null) => void;
  onToast: (message: string) => void;
}

export class WorldScene extends Phaser.Scene {
  private callbacks!: SceneBridgeCallbacks;
  private characters: CharacterConfig[] = [];
  private characterInstances: CharacterInstance[] = [];
  private worldObjects: WorldObject[] = [];
  private roomCustomizations: Record<string, RoomCustomization> = {};
  private activeLocationId: LocationId = 'home';
  private activeRoomId = 'sala';
  private npcLivingEnabled = true;

  private roomBgGraphics!: Phaser.GameObjects.Graphics;
  private dimOverlay!: Phaser.GameObjects.Rectangle;
  private highlightRing!: Phaser.GameObjects.Ellipse;
  private charSelectionRing!: Phaser.GameObjects.Ellipse;
  private selectionOutline!: Phaser.GameObjects.Rectangle;
  private objectSprites = new Map<string, Phaser.GameObjects.Image>();
  private characterSprites = new Map<string, Phaser.GameObjects.Image>();
  private currentPrompt: ContextualPrompt | null = null;
  private isPhotoMode = false;
  private isDecorationMode = false;
  private selectedObjectId: string | null = null;
  private selectedCharacterId: string | null = null;
  private dragStartPos = { x: 0, y: 0 };
  private charReactionUntil = new Map<string, number>();
  private charWalkTweens = new Map<string, Phaser.Tweens.Tween>();
  private blinkTimer?: Phaser.Time.TimerEvent;
  private readonly offsetX = 90;
  private readonly offsetY = 12;

  constructor() {
    super('WorldScene');
  }

  public initBridge(callbacks: SceneBridgeCallbacks) {
    this.callbacks = callbacks;
  }

  public create() {
    generateAllWorldTextures(this);
    this.roomBgGraphics = this.add.graphics().setDepth(0);
    this.dimOverlay = this.add
      .rectangle(590, 310, 1180, 620, 0x1a1530, 0)
      .setDepth(900);

    // Highlight under nearby interactive object in Play Mode
    this.highlightRing = this.add
      .ellipse(0, 0, 118, 34, 0xffb830, 0.25)
      .setStrokeStyle(3, 0xff6b7a, 0.9)
      .setDepth(5)
      .setVisible(false);

    this.tweens.add({
      targets: this.highlightRing,
      scaleX: 1.08,
      scaleY: 1.08,
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Selection ring under active player-controlled character
    this.charSelectionRing = this.add
      .ellipse(0, 0, 74, 24, 0x54b8ff, 0.24)
      .setStrokeStyle(3.5, 0x54b8ff, 0.95)
      .setDepth(12)
      .setVisible(false);

    // Selection box for Decoration Mode
    this.selectionOutline = this.add
      .rectangle(0, 0, 100, 100, 0x9e7bff, 0.12)
      .setStrokeStyle(4, 0x9e7bff, 0.95)
      .setDepth(850)
      .setVisible(false);

    // Tap empty floor: in Decoration Mode clear selection; in Play Mode walk selected character to tapped spot
    this.input.on(
      'pointerdown',
      (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
        if (currentlyOver.length > 0) return;

        if (this.isDecorationMode && this.selectedObjectId) {
          this.selectObject(null);
          return;
        }

        if (!this.isDecorationMode && !this.isPhotoMode && this.selectedCharacterId) {
          const targetX = Phaser.Math.Clamp(pointer.x - this.offsetX, 40, 960);
          const targetY = Phaser.Math.Clamp(pointer.y - this.offsetY, 120, 520);
          this.walkCharacterTo(this.selectedCharacterId, targetX, targetY);
        }
      }
    );

    this.input.on('dragstart', (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.Image) => {
      this.dragStartPos = { x: gameObject.x, y: gameObject.y };
      gameObject.setScale(1.06);
      const charId = gameObject.getData('characterId') as string | undefined;
      const objectId = gameObject.getData('objectId') as string | undefined;
      if (charId) {
        this.selectCharacter(charId);
        this.stopCharacterMovement(charId);
        gameObject.setAngle(-4);
        const walkTween = this.tweens.add({
          targets: gameObject,
          angle: 4,
          duration: 165,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut',
        });
        this.charWalkTweens.set(charId, walkTween);
      } else if (objectId && this.isDecorationMode) {
        this.selectObject(objectId);
      }
      soundEngine.playPickup();
    });

    this.input.on(
      'drag',
      (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.Image, dragX: number, dragY: number) => {
        const clampedX = Phaser.Math.Clamp(dragX, 68, 1112);
        const minY = this.isDecorationMode ? 96 : 116;
        const clampedY = Phaser.Math.Clamp(dragY, minY, 552);
        gameObject.setPosition(clampedX, clampedY);

        const objectId = gameObject.getData('objectId') as string | undefined;
        const charId = gameObject.getData('characterId') as string | undefined;
        if (objectId) {
          const obj = this.worldObjects.find((o) => o.id === objectId);
          const item = obj ? getCatalogItem(obj.catalogId) : undefined;
          gameObject.setDepth(
            obj ? getObjectDepth({ ...obj, y: clampedY }, item) : Math.round(clampedY)
          );
          if (this.isDecorationMode && this.selectedObjectId === objectId) {
            this.updateSelectionOutline();
          }
        } else if (charId) {
          gameObject.setDepth(Math.round(clampedY + 18));
          if (this.selectedCharacterId === charId) {
            this.charSelectionRing.setPosition(clampedX, clampedY + 56).setVisible(true);
          }
        }
      }
    );

    this.input.on('dragend', (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.Image) => {
      gameObject.setScale(1);
      const movedDist = Math.hypot(
        gameObject.x - this.dragStartPos.x,
        gameObject.y - this.dragStartPos.y
      );
      const charId = gameObject.getData('characterId') as string | undefined;
      const objectId = gameObject.getData('objectId') as string | undefined;

      if (charId) {
        this.stopCharacterMovement(charId);
        gameObject.setAngle(0);
      }

      const worldX = gameObject.x - this.offsetX;
      const worldY = gameObject.y - this.offsetY;

      if (charId) {
        this.handleCharacterDrop(charId, worldX, worldY, movedDist < 10);
      } else if (objectId) {
        this.handleObjectDrop(objectId, worldX, worldY, movedDist < 10);
      }
    });

    if (this.blinkTimer) {
      this.blinkTimer.remove(false);
    }
    this.blinkTimer = this.time.addEvent({
      delay: 3200,
      loop: true,
      callback: () => this.triggerBlinkCycle(),
    });

    this.rebuildRoom();
  }

  public syncExternalState(params: {
    characters: CharacterConfig[];
    characterInstances: CharacterInstance[];
    worldObjects: WorldObject[];
    roomCustomizations: Record<string, RoomCustomization>;
    activeLocationId: LocationId;
    activeRoomId: string;
    isPhotoMode: boolean;
    isDecorationMode: boolean;
    selectedObjectId: string | null;
    selectedCharacterId?: string | null;
    npcLivingEnabled?: boolean;
  }) {
    const roomChanged =
      this.activeLocationId !== params.activeLocationId ||
      this.activeRoomId !== params.activeRoomId;
    const modeChanged = this.isDecorationMode !== params.isDecorationMode;

    this.characters = params.characters;
    this.characterInstances = params.characterInstances;
    this.worldObjects = params.worldObjects;
    this.roomCustomizations = params.roomCustomizations;
    this.activeLocationId = params.activeLocationId;
    this.activeRoomId = params.activeRoomId;
    this.isPhotoMode = params.isPhotoMode;
    this.isDecorationMode = params.isDecorationMode;
    this.selectedObjectId = params.isDecorationMode ? params.selectedObjectId : null;
    if (params.selectedCharacterId !== undefined) {
      this.selectedCharacterId = params.selectedCharacterId;
    }
    if (params.npcLivingEnabled !== undefined) {
      this.npcLivingEnabled = params.npcLivingEnabled;
    }

    if (this.scene.isActive()) {
      this.characters.forEach((char) => generateCharacterTexture(this, char));
      this.rebuildRoom(roomChanged || modeChanged);
    }
  }

  public updateCharacterConfig(char: CharacterConfig) {
    const idx = this.characters.findIndex((c) => c.id === char.id);
    if (idx >= 0) {
      this.characters[idx] = char;
    } else {
      this.characters.push(char);
    }
    if (this.scene.isActive()) {
      generateCharacterTexture(this, char);
      const sprite = this.characterSprites.get(char.id);
      if (sprite) {
        sprite.setTexture(getCharacterTextureKey(char.id, 'idle'));
      }
    }
  }

  public setCharacterExpressionOverride(charId: string, expression: ExpressionId) {
    const cfg = this.characters.find((c) => c.id === charId);
    if (!cfg) return;
    const updated = { ...cfg, expression };
    this.updateCharacterConfig(updated);
  }

  public setPhotoMode(enabled: boolean) {
    this.isPhotoMode = enabled;
    if (this.highlightRing) {
      this.highlightRing.setVisible(!enabled && !this.isDecorationMode && !!this.currentPrompt);
    }
    if (this.selectionOutline) {
      this.selectionOutline.setVisible(!enabled && this.isDecorationMode && !!this.selectedObjectId);
    }
    this.updateCharSelectionRing();
  }

  public setDecorationMode(enabled: boolean) {
    if (this.isDecorationMode === enabled) return;
    this.isDecorationMode = enabled;
    if (!enabled) {
      this.selectedObjectId = null;
      this.callbacks.onObjectSelected?.(null);
    }
    if (this.scene.isActive()) {
      this.rebuildRoom(false);
    }
  }

  public captureCanvasSnapshot(): string | null {
    const canvas = this.game.canvas;
    if (!canvas) return null;
    return canvas.toDataURL('image/jpeg', 0.86);
  }

  public triggerActivePrompt() {
    if (this.currentPrompt) {
      this.executeObjectInteraction(
        this.currentPrompt.objectId,
        this.selectedCharacterId || this.currentPrompt.characterId
      );
    }
  }

  public triggerReactionForCharacter(charId: string, reactionType: CharacterReactionType) {
    const desc = CharacterReactionSystem.getDescriptor(reactionType);
    this.playCharacterReaction(charId, desc.animState, desc.durationMs, desc.jumpPx);
    const inst = this.characterInstances.find((c) => c.characterId === charId);
    if (inst) {
      this.spawnParticles(
        inst.x + this.offsetX,
        inst.y + this.offsetY - 48,
        desc.particleKey,
        desc.particleCount
      );
    }
  }

  public executeCharacterAction(charId: string, actionId: PlayerActionId) {
    const idx = this.characterInstances.findIndex((c) => c.characterId === charId);
    if (idx < 0) return;
    const inst = this.characterInstances[idx];
    const charName = this.characters.find((c) => c.id === charId)?.name || 'Personagem';
    const objectsInRoom = this.worldObjects.filter(
      (o) => o.locationId === this.activeLocationId && o.roomId === this.activeRoomId
    );
    const sprite = this.characterSprites.get(charId);

    switch (actionId) {
      case 'walk':
        soundEngine.playPop();
        this.callbacks.onToast(`${charName}: toque em qualquer lugar do chão para caminhar!`);
        break;

      case 'sit': {
        const seat = this.findNearestObject(inst, objectsInRoom, ['sit']);
        if (seat) {
          this.walkAndExecute(charId, seat.x, seat.y, () => this.executeObjectInteraction(seat.id, charId));
        } else {
          this.characterInstances[idx] = { ...inst, pose: 'sitting' };
          soundEngine.playPop();
          this.playCharacterReaction(charId, 'wave', 700, 6);
          this.callbacks.onCharactersChanged([...this.characterInstances]);
          this.callbacks.onToast(`${charName} sentou!`);
        }
        break;
      }

      case 'lie':
      case 'sleep': {
        const bed = this.findNearestObject(inst, objectsInRoom, ['sleep']);
        if (bed) {
          this.walkAndExecute(charId, bed.x, bed.y, () => this.executeObjectInteraction(bed.id, charId));
        } else {
          this.characterInstances[idx] = { ...inst, pose: actionId === 'sleep' ? 'sleeping' : 'lying' };
          soundEngine.playPop();
          if (sprite) {
            sprite.setAngle(actionId === 'sleep' ? -10 : -6);
            this.time.delayedCall(900, () => sprite.scene && sprite.setAngle(0));
          }
          this.spawnParticles(inst.x + this.offsetX, inst.y + this.offsetY - 40, 'pt_sparkle', 5);
          this.callbacks.onCharactersChanged([...this.characterInstances]);
          this.callbacks.onToast(`${charName} ${actionId === 'sleep' ? 'tirou uma soneca!' : 'deitou para relaxar!'}`);
        }
        break;
      }

      case 'eat':
      case 'drink': {
        this.characterInstances[idx] = { ...inst, pose: actionId === 'eat' ? 'eating' : 'drinking' };
        soundEngine.playAnimalHappy();
        this.triggerReactionForCharacter(charId, 'eat_happy');
        this.callbacks.onCharactersChanged([...this.characterInstances]);
        this.callbacks.onToast(
          `${charName} ${actionId === 'eat' ? 'está comendo um lanche!' : 'bebeu algo refrescante!'}`
        );
        break;
      }

      case 'dance': {
        this.characterInstances[idx] = { ...inst, pose: 'dancing' };
        soundEngine.playMusicChime();
        this.triggerReactionForCharacter(charId, 'dance_music');
        if (this.npcLivingEnabled) {
          this.triggerNearbyNpcReaction(charId, 'dance_music');
        }
        this.callbacks.onCharactersChanged([...this.characterInstances]);
        this.callbacks.onToast(`${charName} começou a dançar!`);
        break;
      }

      case 'play': {
        const toyOrPlayground = this.findNearestObject(inst, objectsInRoom, [
          'slide',
          'swing',
          'sandbox_play',
          'beach_relax',
        ]);
        if (toyOrPlayground) {
          this.walkAndExecute(charId, toyOrPlayground.x, toyOrPlayground.y, () =>
            this.executeObjectInteraction(toyOrPlayground.id, charId)
          );
        } else {
          this.characterInstances[idx] = { ...inst, pose: 'playing' };
          soundEngine.playPop();
          this.triggerReactionForCharacter(charId, 'play_joy');
          this.callbacks.onCharactersChanged([...this.characterInstances]);
          this.callbacks.onToast(`${charName} está brincando!`);
        }
        break;
      }

      case 'pet': {
        const pet = this.findNearestObject(inst, objectsInRoom, ['pet_animal']);
        if (pet) {
          this.walkAndExecute(charId, pet.x - 42, pet.y, () => this.executeObjectInteraction(pet.id, charId));
        } else {
          this.callbacks.onToast('Nenhum bichinho nesta área ainda.');
        }
        break;
      }

      case 'pickup': {
        const holdable = objectsInRoom.find((o) => {
          const item = getCatalogItem(o.catalogId);
          return item?.canHold && Math.hypot(o.x - inst.x, o.y - inst.y) < 150;
        });
        if (holdable) {
          const item = getCatalogItem(holdable.catalogId);
          this.characterInstances[idx] = { ...inst, holdingCatalogId: holdable.catalogId };
          soundEngine.playPickup();
          this.triggerReactionForCharacter(charId, 'wave');
          this.callbacks.onCharactersChanged([...this.characterInstances]);
          this.callbacks.onToast(`${charName} pegou ${item?.name || 'um objeto'}!`);
        } else {
          this.callbacks.onToast('Chegue perto de um objeto ou comida para pegar!');
        }
        break;
      }

      case 'wave':
        soundEngine.playPop();
        this.triggerReactionForCharacter(charId, 'wave');
        if (this.npcLivingEnabled) {
          this.triggerNearbyNpcReaction(charId, 'wave');
        }
        this.callbacks.onToast(`${charName} acenou!`);
        break;

      case 'celebrate':
        soundEngine.playCookSuccess();
        this.triggerReactionForCharacter(charId, 'celebrate_party');
        if (this.npcLivingEnabled) {
          this.triggerNearbyNpcReaction(charId, 'celebrate_party');
        }
        this.callbacks.onToast(`${charName} está comemorando!`);
        break;
    }
  }

  public executePairInteraction(charAId: string, charBId: string, actionId: PairActionId) {
    if (charAId === charBId) return;
    const idxA = this.characterInstances.findIndex((c) => c.characterId === charAId);
    const idxB = this.characterInstances.findIndex((c) => c.characterId === charBId);
    if (idxA < 0 || idxB < 0) return;

    const instB = this.characterInstances[idxB];
    const nameA = this.characters.find((c) => c.id === charAId)?.name || 'Personagem';
    const nameB = this.characters.find((c) => c.id === charBId)?.name || 'Amigo';
    const targetX = Phaser.Math.Clamp(instB.x - 54, 48, 940);
    const targetY = instB.y;

    this.walkAndExecute(charAId, targetX, targetY, () => {
      const reaction = CharacterReactionSystem.resolvePairReaction(actionId);
      const desc = CharacterReactionSystem.getDescriptor(reaction);

      if (actionId === 'hug') {
        soundEngine.playAnimalHappy();
        this.playCharacterReaction(charAId, 'wave', 1200, 10);
        this.playCharacterReaction(charBId, 'celebrate', 1200, 10);
        this.spawnParticles(instB.x + this.offsetX - 24, instB.y + this.offsetY - 52, 'pt_heart', 10);
        this.callbacks.onToast(`${nameA} e ${nameB} deram um abraço!`);
      } else if (actionId === 'chat') {
        soundEngine.playPop();
        this.playCharacterReaction(charAId, 'wave', 1100, 6);
        this.playCharacterReaction(charBId, 'wave', 1100, 6);
        this.spawnParticles(instB.x + this.offsetX - 24, instB.y + this.offsetY - 56, 'pt_chat', 5);
        this.callbacks.onToast(`${nameA} e ${nameB} estão conversando!`);
      } else if (actionId === 'gift') {
        const instA = this.characterInstances[idxA];
        const giftId = instA.holdingCatalogId || 'gift_box';
        this.characterInstances[idxA] = { ...instA, holdingCatalogId: null };
        this.characterInstances[idxB] = { ...this.characterInstances[idxB], holdingCatalogId: giftId };
        soundEngine.playCookSuccess();
        this.playCharacterReaction(charAId, 'wave', 1100, 8);
        this.playCharacterReaction(charBId, 'celebrate', 1300, 18);
        this.spawnParticles(instB.x + this.offsetX, instB.y + this.offsetY - 54, 'pt_heart', 9);
        this.callbacks.onCharactersChanged([...this.characterInstances]);
        this.callbacks.onToast(`${nameA} entregou um presente para ${nameB}!`);
      } else if (actionId === 'play_together') {
        soundEngine.playCookSuccess();
        this.playCharacterReaction(charAId, 'celebrate', 1200, 18);
        this.playCharacterReaction(charBId, 'celebrate', 1200, 18);
        this.spawnParticles(instB.x + this.offsetX - 20, instB.y + this.offsetY - 48, 'pt_sparkle', 10);
        this.callbacks.onToast(`${nameA} e ${nameB} estão brincando juntos!`);
      } else if (actionId === 'dance_together') {
        soundEngine.playMusicChime();
        this.playCharacterReaction(charAId, 'dance', 1600, 14);
        this.playCharacterReaction(charBId, 'dance', 1600, 14);
        this.spawnParticles(instB.x + this.offsetX - 20, instB.y + this.offsetY - 54, 'pt_note', 8);
        this.callbacks.onToast(`${nameA} e ${nameB} estão dançando juntos!`);
      } else if (actionId === 'sit_together') {
        const objectsInRoom = this.worldObjects.filter(
          (o) => o.locationId === this.activeLocationId && o.roomId === this.activeRoomId
        );
        const seat = this.findNearestObject(instB, objectsInRoom, ['sit']);
        const sx = seat ? seat.x : instB.x;
        const sy = seat ? seat.y - 6 : instB.y;
        this.characterInstances[idxA] = { ...this.characterInstances[idxA], x: sx - 28, y: sy, pose: 'sitting' };
        this.characterInstances[idxB] = { ...this.characterInstances[idxB], x: sx + 28, y: sy, pose: 'sitting' };
        this.characterSprites.get(charAId)?.setPosition(sx - 28 + this.offsetX, sy + this.offsetY);
        this.characterSprites.get(charBId)?.setPosition(sx + 28 + this.offsetX, sy + this.offsetY);
        soundEngine.playPop();
        this.spawnParticles(sx + this.offsetX, sy + this.offsetY - 42, desc.particleKey, 6);
        this.callbacks.onCharactersChanged([...this.characterInstances]);
        this.callbacks.onToast(`${nameA} e ${nameB} sentaram juntos!`);
      }
    });
  }

  private walkAndExecute(charId: string, targetX: number, targetY: number, onArrive: () => void) {
    this.walkCharacterTo(charId, targetX, targetY, onArrive);
  }

  private walkCharacterTo(
    charId: string,
    targetX: number,
    targetY: number,
    onArrive?: () => void
  ) {
    const idx = this.characterInstances.findIndex((c) => c.characterId === charId);
    const sprite = this.characterSprites.get(charId);
    if (idx < 0 || !sprite || !sprite.scene) return;

    this.stopCharacterMovement(charId);
    const sx = targetX + this.offsetX;
    const sy = targetY + this.offsetY;
    const dist = Math.hypot(sx - sprite.x, sy - sprite.y);
    const duration = Math.max(160, Math.min(780, dist * 1.4));

    soundEngine.playPop();
    sprite.setAngle(-4);
    const bob = this.tweens.add({
      targets: sprite,
      angle: 4,
      duration: 140,
      yoyo: true,
      repeat: -1,
    });
    this.charWalkTweens.set(charId, bob);

    this.tweens.add({
      targets: sprite,
      x: sx,
      y: sy,
      duration,
      ease: 'Sine.easeInOut',
      onUpdate: () => {
        if (!sprite.scene) return;
        sprite.setDepth(Math.round(sprite.y + 18));
        if (this.selectedCharacterId === charId) {
          this.charSelectionRing.setPosition(sprite.x, sprite.y + 56).setVisible(true);
        }
      },
      onComplete: () => {
        this.stopCharacterMovement(charId);
        if (sprite.scene) {
          sprite.setAngle(0);
          sprite.setDepth(Math.round(sy + 18));
        }
        const curIdx = this.characterInstances.findIndex((c) => c.characterId === charId);
        if (curIdx >= 0) {
          this.characterInstances[curIdx] = {
            ...this.characterInstances[curIdx],
            x: targetX,
            y: targetY,
            pose: 'idle',
          };
          this.callbacks.onCharactersChanged([...this.characterInstances]);
          this.refreshContextualPrompt();
        }
        onArrive?.();
      },
    });
  }

  private stopCharacterMovement(charId: string) {
    this.charWalkTweens.get(charId)?.stop();
    this.charWalkTweens.delete(charId);
    const sprite = this.characterSprites.get(charId);
    if (sprite) {
      this.tweens.killTweensOf(sprite);
      sprite.setScale(1);
    }
  }

  private findNearestObject(
    charInst: CharacterInstance,
    objectsInRoom: WorldObject[],
    interactions: string[]
  ): WorldObject | undefined {
    let best: WorldObject | undefined;
    let bestDist = Infinity;
    for (const obj of objectsInRoom) {
      const item = getCatalogItem(obj.catalogId);
      if (!item || !interactions.includes(item.interaction)) continue;
      const d = Math.hypot(obj.x - charInst.x, obj.y - charInst.y);
      if (d < bestDist) {
        bestDist = d;
        best = obj;
      }
    }
    return best;
  }

  private triggerNearbyNpcReaction(actorId: string, reactionType: CharacterReactionType) {
    const desc = CharacterReactionSystem.getDescriptor(reactionType);
    const others = this.characterInstances.filter(
      (c) =>
        c.locationId === this.activeLocationId &&
        c.roomId === this.activeRoomId &&
        c.characterId !== actorId
    );
    for (const npc of others) {
      this.playCharacterReaction(npc.characterId, desc.animState, desc.durationMs, desc.jumpPx * 0.7);
    }
  }

  private selectObject(objectId: string | null) {
    this.selectedObjectId = objectId;
    this.updateSelectionOutline();
    this.callbacks.onObjectSelected?.(objectId);
  }

  private selectCharacter(characterId: string | null) {
    this.selectedCharacterId = characterId;
    this.updateCharSelectionRing();
    this.callbacks.onCharacterSelected?.(characterId);
  }

  private updateCharSelectionRing() {
    if (!this.charSelectionRing) return;
    if (this.isDecorationMode || this.isPhotoMode || !this.selectedCharacterId) {
      this.charSelectionRing.setVisible(false);
      return;
    }
    const sprite = this.characterSprites.get(this.selectedCharacterId);
    if (!sprite || !sprite.scene) {
      this.charSelectionRing.setVisible(false);
      return;
    }
    this.charSelectionRing
      .setPosition(sprite.x, sprite.y + 56)
      .setDepth(Math.max(8, sprite.depth - 1))
      .setVisible(true);
  }

  private updateSelectionOutline() {
    if (!this.selectionOutline) return;
    if (!this.isDecorationMode || this.isPhotoMode || !this.selectedObjectId) {
      this.selectionOutline.setVisible(false);
      return;
    }
    const sprite = this.objectSprites.get(this.selectedObjectId);
    const obj = this.worldObjects.find((o) => o.id === this.selectedObjectId);
    if (!sprite || !obj) {
      this.selectionOutline.setVisible(false);
      return;
    }
    const w = Math.max(46, sprite.width + 12);
    const h = Math.max(46, sprite.height + 12);
    this.selectionOutline
      .setPosition(sprite.x, sprite.y)
      .setSize(w, h)
      .setAngle(obj.rotation || 0)
      .setVisible(true);
  }

  private triggerBlinkCycle() {
    if (!this.scene.isActive()) return;
    const now = Date.now();
    this.characterSprites.forEach((sprite, charId) => {
      if (!sprite.scene) return;
      const busyUntil = this.charReactionUntil.get(charId) || 0;
      if (busyUntil > now) return;
      const blinkKey = getCharacterTextureKey(charId, 'blink');
      if (this.textures.exists(blinkKey)) {
        sprite.setTexture(blinkKey);
        this.time.delayedCall(150, () => {
          const currentSprite = this.characterSprites.get(charId);
          if (
            currentSprite &&
            currentSprite.scene &&
            (this.charReactionUntil.get(charId) || 0) <= Date.now()
          ) {
            const idleKey = getCharacterTextureKey(charId, 'idle');
            if (this.textures.exists(idleKey)) {
              currentSprite.setTexture(idleKey);
            }
          }
        });
      }
    });
  }

  private playCharacterReaction(
    charId: string,
    reaction: 'celebrate' | 'surprised' | 'wave' | 'dance' | 'idle' | 'blink' | 'walk',
    durationMs = 960,
    jumpPx = 16
  ) {
    const sprite = this.characterSprites.get(charId);
    if (!sprite || !sprite.scene) return;
    const texKey = getCharacterTextureKey(charId, reaction);
    if (this.textures.exists(texKey)) {
      sprite.setTexture(texKey);
    }
    this.charReactionUntil.set(charId, Date.now() + durationMs);

    const baseY = sprite.y;
    this.tweens.add({
      targets: sprite,
      y: baseY - jumpPx,
      scaleX: reaction === 'surprised' ? 1.06 : 1.04,
      angle: reaction === 'dance' ? -6 : 0,
      duration: 160,
      yoyo: true,
      repeat: reaction === 'dance' ? 3 : 0,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        if (sprite.scene) {
          sprite.setScale(1, sprite.scaleY);
          sprite.setAngle(0);
        }
      },
    });

    this.time.delayedCall(durationMs, () => {
      const currentSprite = this.characterSprites.get(charId);
      if (
        currentSprite &&
        currentSprite.scene &&
        (this.charReactionUntil.get(charId) || 0) <= Date.now() + 20
      ) {
        const idleKey = getCharacterTextureKey(charId, 'idle');
        if (this.textures.exists(idleKey)) {
          currentSprite.setTexture(idleKey);
        }
      }
    });
  }

  private rebuildRoom(animateCamera = false) {
    if (!this.roomBgGraphics) return;

    this.charWalkTweens.forEach((tw) => tw.stop());
    this.charWalkTweens.clear();
    this.objectSprites.forEach((s) => s.destroy());
    this.objectSprites.clear();
    this.characterSprites.forEach((s) => s.destroy());
    this.characterSprites.clear();

    this.drawRoomStage();

    const objectsInRoom = this.worldObjects.filter(
      (o) => o.locationId === this.activeLocationId && o.roomId === this.activeRoomId
    );
    const charsInRoom = this.characterInstances.filter(
      (c) => c.locationId === this.activeLocationId && c.roomId === this.activeRoomId
    );

    // Spawn top-down objects with strict vertical Y-sorting
    for (const obj of objectsInRoom) {
      const item = getCatalogItem(obj.catalogId);
      if (!item) continue;
      const texKey = getTextureKeyForObject(obj.catalogId, {
        isOpen: obj.isOpen,
        isOn: obj.isOn,
      });
      const sx = obj.x + this.offsetX;
      const sy = obj.y + this.offsetY;
      const canDrag = this.isDecorationMode || item.draggable;

      const sprite = this.add
        .image(sx, sy, texKey)
        .setDepth(getObjectDepth({ ...obj, y: sy }, item))
        .setAngle(obj.rotation || 0)
        .setFlipX(Boolean(obj.flipX))
        .setInteractive({ useHandCursor: true, draggable: canDrag });

      sprite.setData('objectId', obj.id);

      if (!canDrag) {
        sprite.on('pointerdown', () => {
          if (this.isDecorationMode) {
            this.selectObject(obj.id);
          } else {
            this.executeObjectInteraction(obj.id, this.selectedCharacterId || undefined);
          }
        });
      }

      this.objectSprites.set(obj.id, sprite);
    }

    // Spawn characters with vertical Y-sorting
    for (const charInst of charsInRoom) {
      const charCfg = this.characters.find((c) => c.id === charInst.characterId);
      if (!charCfg) continue;
      const texKey = `char_${charCfg.id}`;
      if (!this.textures.exists(texKey)) {
        generateCharacterTexture(this, charCfg);
      }
      const sx = charInst.x + this.offsetX;
      const sy = charInst.y + this.offsetY;
      const isSeatedOrSleeping =
        charInst.pose === 'sitting' || charInst.pose === 'sleeping' || charInst.pose === 'lying';
      const sprite = this.add
        .image(sx, sy, texKey)
        .setDepth(Math.round(sy + (isSeatedOrSleeping ? 26 : 18)))
        .setInteractive({ useHandCursor: true, draggable: true });

      sprite.setData('characterId', charInst.characterId);

      // Gentle idle visual breathing only (zero autonomous decision-making)
      this.tweens.add({
        targets: sprite,
        scaleY: 1.022,
        duration: 1500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      this.characterSprites.set(charInst.characterId, sprite);
    }

    this.updateLighting();
    this.refreshContextualPrompt();
    this.updateSelectionOutline();
    this.updateCharSelectionRing();

    if (animateCamera) {
      this.cameras.main.fadeIn(200, 255, 253, 247);
    }
  }

  private drawRoomStage() {
    renderTopDownStage(this.roomBgGraphics, {
      activeLocationId: this.activeLocationId,
      activeRoomId: this.activeRoomId,
      roomCustomizations: this.roomCustomizations,
    });
  }

  private handleCharacterDrop(charId: string, x: number, y: number, wasClick: boolean) {
    const idx = this.characterInstances.findIndex((c) => c.characterId === charId);
    if (idx < 0) return;

    this.characterInstances[idx] = {
      ...this.characterInstances[idx],
      x,
      y,
      pose: 'idle',
    };
    this.selectCharacter(charId);

    if (wasClick) {
      soundEngine.playPop();
      this.callbacks.onCharactersChanged([...this.characterInstances]);
      this.refreshContextualPrompt();
      return;
    }

    soundEngine.playDrop();
    const objectsInRoom = this.worldObjects.filter(
      (o) => o.locationId === this.activeLocationId && o.roomId === this.activeRoomId
    );

    // Check drop on interactive object
    for (const obj of objectsInRoom) {
      const item = getCatalogItem(obj.catalogId);
      if (!item) continue;
      if (
        ['sit', 'sleep', 'slide', 'swing', 'sandbox_play', 'gift_open', 'party_celebrate'].includes(
          item.interaction
        ) &&
        Math.hypot(x - obj.x, y - obj.y) < 76
      ) {
        this.executeObjectInteraction(obj.id, charId);
        return;
      }
    }

    // Friendly wave when dropped beside another character (NPC greeting response if enabled)
    if (this.npcLivingEnabled) {
      const nearbyPeer = this.characterInstances.find(
        (c) =>
          c.characterId !== charId &&
          c.locationId === this.activeLocationId &&
          c.roomId === this.activeRoomId &&
          Math.hypot(c.x - x, c.y - y) < 88
      );
      if (nearbyPeer) {
        this.triggerReactionForCharacter(charId, 'wave');
        this.triggerReactionForCharacter(nearbyPeer.characterId, 'wave');
      }
    }

    this.callbacks.onCharactersChanged([...this.characterInstances]);
    this.refreshContextualPrompt();
  }

  private handleObjectDrop(objectId: string, x: number, y: number, wasClick: boolean) {
    const objIdx = this.worldObjects.findIndex((o) => o.id === objectId);
    if (objIdx < 0) return;
    const obj = this.worldObjects[objIdx];
    const item = getCatalogItem(obj.catalogId);
    if (!item) return;

    if (this.isDecorationMode) {
      if (wasClick) {
        soundEngine.playPop();
        this.selectObject(objectId);
        return;
      }
      const updated = { ...obj, x, y };
      this.worldObjects[objIdx] = updated;
      const sprite = this.objectSprites.get(objectId);
      if (sprite) {
        sprite.setDepth(getObjectDepth({ ...updated, y: y + this.offsetY }, item));
      }
      soundEngine.playDrop();
      this.selectObject(objectId);
      this.callbacks.onObjectsChanged([...this.worldObjects]);
      return;
    }

    if (wasClick) {
      if (item.interaction !== 'pickup') {
        this.executeObjectInteraction(objectId, this.selectedCharacterId || undefined);
      } else {
        const sprite = this.objectSprites.get(objectId);
        if (sprite) {
          this.tweens.add({
            targets: sprite,
            y: sprite.y - 12,
            duration: 120,
            yoyo: true,
          });
        }
        soundEngine.playPop();
      }
      return;
    }

    // Gift drop onto character -> smile_gift reaction!
    if (obj.catalogId === 'gift_box') {
      const recipient = this.characterInstances.find(
        (c) =>
          c.locationId === this.activeLocationId &&
          c.roomId === this.activeRoomId &&
          Math.hypot(c.x - x, c.y - y) < 80
      );
      if (recipient) {
        this.executeObjectInteraction(objectId, recipient.characterId);
      }
    }

    // Ingredient onto stove or bakery oven
    if (item.category === 'ingredient') {
      const cookStation = this.worldObjects.find(
        (o) =>
          o.locationId === this.activeLocationId &&
          o.roomId === this.activeRoomId &&
          (o.catalogId === 'stove' || o.catalogId === 'bakery_oven') &&
          Math.hypot(o.x - x, o.y - y) < 88
      );
      if (cookStation) {
        this.addIngredientToCookStation(cookStation.id, obj.id, obj.catalogId);
        return;
      }
    }

    // Food or ingredient onto characters, animals, or surfaces
    if (item.category === 'food' || item.category === 'ingredient') {
      const hungryChar = this.characterInstances.find(
        (c) =>
          c.locationId === this.activeLocationId &&
          c.roomId === this.activeRoomId &&
          Math.hypot(c.x - x, c.y - y) < 75
      );
      if (hungryChar) {
        this.triggerReactionForCharacter(hungryChar.characterId, 'eat_happy');
        soundEngine.playAnimalHappy();
        this.callbacks.onToast(`${item.name} estava delicioso!`);
        const nextX = hungryChar.x + 36;
        const nextY = hungryChar.y + 10;
        const updated = { ...obj, x: nextX, y: nextY };
        this.worldObjects[objIdx] = updated;
        this.objectSprites
          .get(objectId)
          ?.setPosition(nextX + this.offsetX, nextY + this.offsetY)
          .setDepth(getObjectDepth({ ...updated, y: nextY + this.offsetY }, item));
        this.callbacks.onObjectsChanged([...this.worldObjects]);
        return;
      }

      const animal = this.worldObjects.find(
        (o) =>
          o.id !== objectId &&
          o.locationId === this.activeLocationId &&
          o.roomId === this.activeRoomId &&
          getCatalogItem(o.catalogId)?.category === 'animal' &&
          Math.hypot(o.x - x, o.y - y) < 72
      );
      if (animal) {
        this.spawnParticles(animal.x + this.offsetX, animal.y + this.offsetY - 30, 'pt_heart', 7);
        soundEngine.playAnimalHappy();
        this.callbacks.onToast('O bichinho adorou o petisco!');
      }

      const surface = this.worldObjects.find(
        (o) =>
          o.id !== objectId &&
          o.locationId === this.activeLocationId &&
          o.roomId === this.activeRoomId &&
          [
            'table_round',
            'picnic_table',
            'party_table',
            'vitrine',
            'bakery_counter',
            'checkout_counter',
            'shopping_cart',
            'shopping_basket',
          ].includes(o.catalogId) &&
          Math.hypot(o.x - x, o.y - y) < 74
      );
      if (surface) {
        const snapY = surface.y - 32;
        const updated = { ...obj, x, y: snapY };
        this.worldObjects[objIdx] = updated;
        this.objectSprites
          .get(objectId)
          ?.setPosition(x + this.offsetX, snapY + this.offsetY)
          .setDepth(getObjectDepth({ ...updated, y: snapY + this.offsetY }, item) + 14);
        soundEngine.playPop();
        this.spawnParticles(x + this.offsetX, snapY + this.offsetY - 12, 'pt_sparkle', 5);
        this.callbacks.onToast(`${item.name} colocado com carinho!`);
        this.callbacks.onObjectsChanged([...this.worldObjects]);
        this.refreshContextualPrompt();
        return;
      }
    }

    const updated = { ...obj, x, y };
    this.worldObjects[objIdx] = updated;
    this.objectSprites
      .get(objectId)
      ?.setDepth(getObjectDepth({ ...updated, y: y + this.offsetY }, item));
    soundEngine.playDrop();
    this.callbacks.onObjectsChanged([...this.worldObjects]);
    this.refreshContextualPrompt();
  }

  private addIngredientToCookStation(
    stationId: string,
    ingredientObjId: string,
    ingredientCatalogId: string
  ) {
    const stationIdx = this.worldObjects.findIndex((o) => o.id === stationId);
    if (stationIdx < 0) return;

    const station = this.worldObjects[stationIdx];
    const currentSlots = [...(station.cookingSlots || []), ingredientCatalogId];
    soundEngine.playPop();
    this.spawnParticles(station.x + this.offsetX, station.y + this.offsetY - 24, 'pt_sparkle', 6);

    this.worldObjects = this.worldObjects.filter((o) => o.id !== ingredientObjId);
    this.objectSprites.get(ingredientObjId)?.destroy();
    this.objectSprites.delete(ingredientObjId);

    const newStationIdx = this.worldObjects.findIndex((o) => o.id === stationId);
    if (currentSlots.length >= 2) {
      const recipe = findMatchingRecipe(currentSlots);
      const resultCatalogId = recipe ? recipe.resultCatalogId : 'pancakes';
      const dishItem = getCatalogItem(resultCatalogId);
      const newDish: WorldObject = {
        id: `obj_cooked_${Date.now()}`,
        catalogId: resultCatalogId,
        locationId: this.activeLocationId,
        roomId: this.activeRoomId,
        x: Math.min(890, station.x + 95),
        y: station.y + 42,
      };
      this.worldObjects[newStationIdx] = { ...station, cookingSlots: [], isOn: false };
      this.worldObjects.push(newDish);
      soundEngine.playCookSuccess();
      this.spawnParticles(
        newDish.x + this.offsetX,
        newDish.y + this.offsetY - 20,
        'pt_sparkle',
        14
      );
      this.callbacks.onToast(`Receita pronta: ${dishItem?.name || 'Prato Especial'}!`);
      this.callbacks.onObjectsChanged([...this.worldObjects]);
      this.rebuildRoom();
    } else {
      this.worldObjects[newStationIdx] = { ...station, cookingSlots: currentSlots, isOn: true };
      const ingName = getCatalogItem(ingredientCatalogId)?.name || 'Ingrediente';
      this.callbacks.onToast(`${ingName} no forno! Adicione mais 1 ingrediente.`);
      this.callbacks.onObjectsChanged([...this.worldObjects]);
    }
  }

  private executeObjectInteraction(objectId: string, preferredCharId?: string) {
    const idx = this.worldObjects.findIndex((o) => o.id === objectId);
    if (idx < 0) return;
    const obj = this.worldObjects[idx];
    const item = getCatalogItem(obj.catalogId);
    if (!item) return;
    const sprite = this.objectSprites.get(objectId);

    const charsInRoom = this.characterInstances.filter(
      (c) => c.locationId === this.activeLocationId && c.roomId === this.activeRoomId
    );
    const actor = charsInRoom.find((c) => c.characterId === preferredCharId) || charsInRoom[0];

    switch (item.interaction) {
      case 'toggle_light': {
        const nextOn = !obj.isOn;
        this.worldObjects[idx] = { ...obj, isOn: nextOn };
        sprite?.setTexture(getTextureKeyForObject(obj.catalogId, { isOn: nextOn }));
        soundEngine.playSwitch();
        this.updateLighting();
        if (actor && !nextOn) {
          this.triggerReactionForCharacter(actor.characterId, 'surprise');
        }
        break;
      }

      case 'gift_open': {
        const nextOpen = !obj.isOpen;
        this.worldObjects[idx] = { ...obj, isOpen: nextOpen };
        sprite?.setTexture(getTextureKeyForObject(obj.catalogId, { isOpen: nextOpen }));
        soundEngine.playCookSuccess();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 26, 'pt_heart', 9);
        if (actor) {
          const charName = this.characters.find((c) => c.id === actor.characterId)?.name || 'Lulu';
          this.triggerReactionForCharacter(actor.characterId, 'smile_gift');
          this.callbacks.onToast(`${charName} adorou o presente!`);
        } else {
          this.callbacks.onToast('Presente aberto!');
        }
        break;
      }

      case 'party_celebrate': {
        soundEngine.playCookSuccess();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 30, 'pt_sparkle', 12);
        if (actor) {
          this.triggerReactionForCharacter(actor.characterId, 'celebrate_party');
        }
        if (this.npcLivingEnabled) {
          charsInRoom.forEach((c) => {
            if (c.characterId !== actor?.characterId) {
              this.triggerReactionForCharacter(c.characterId, 'celebrate_party');
            }
          });
        }
        this.callbacks.onToast(`Viva! Hora de festejar com ${item.name}!`);
        break;
      }

      case 'school_study': {
        soundEngine.playPop();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 20, 'pt_sparkle', 7);
        if (actor) {
          this.triggerReactionForCharacter(actor.characterId, 'wave');
        }
        this.callbacks.onToast('Lousa pronta para desenhar e aprender!');
        break;
      }

      case 'beach_relax': {
        soundEngine.playPop();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 24, 'pt_sparkle', 6);
        if (actor) {
          this.triggerReactionForCharacter(actor.characterId, 'play_joy');
        }
        this.callbacks.onToast('Dia ensolarado perfeito na praia!');
        break;
      }

      case 'open_door':
      case 'open_drawer':
      case 'display_case': {
        const nextOpen = !obj.isOpen;
        this.worldObjects[idx] = { ...obj, isOpen: nextOpen };
        sprite?.setTexture(getTextureKeyForObject(obj.catalogId, { isOpen: nextOpen }));
        soundEngine.playDoor();
        if (sprite) {
          this.tweens.add({ targets: sprite, scaleX: 1.05, duration: 110, yoyo: true });
        }
        if (nextOpen && (obj.catalogId === 'fridge' || obj.catalogId === 'market_fridge')) {
          const snacks =
            obj.catalogId === 'market_fridge'
              ? ['milk', 'juice_box', 'cheese', 'egg']
              : ['strawberry', 'milk', 'egg', 'cheese', 'apple'];
          const pick = snacks[Math.floor(Math.random() * snacks.length)];
          const snackObj: WorldObject = {
            id: `obj_fridge_${Date.now()}`,
            catalogId: pick,
            locationId: this.activeLocationId,
            roomId: this.activeRoomId,
            x: obj.x + 76,
            y: obj.y + 45,
          };
          this.worldObjects.push(snackObj);
          this.callbacks.onToast(`Pegou ${getCatalogItem(pick)?.name} da geladeira!`);
          this.callbacks.onObjectsChanged([...this.worldObjects]);
          this.rebuildRoom();
          return;
        }
        break;
      }

      case 'cash_register': {
        const nextOpen = !obj.isOpen;
        this.worldObjects[idx] = { ...obj, isOpen: nextOpen };
        sprite?.setTexture(getTextureKeyForObject(obj.catalogId, { isOpen: nextOpen }));
        soundEngine.playCookSuccess();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 26, 'pt_sparkle', 9);
        if (actor) {
          this.triggerReactionForCharacter(actor.characterId, 'celebrate_party');
        }
        this.callbacks.onToast(nextOpen ? 'Compra registrada! Plim!' : 'Gaveta fechada.');
        break;
      }

      case 'sandbox_play': {
        soundEngine.playPop();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 18, 'pt_sparkle', 9);
        if (actor) {
          const charIdx = this.characterInstances.findIndex(
            (c) => c.characterId === actor.characterId
          );
          const charSprite = this.characterSprites.get(actor.characterId);
          if (charIdx >= 0 && charSprite) {
            this.characterInstances[charIdx] = {
              ...this.characterInstances[charIdx],
              x: obj.x - 16,
              y: obj.y - 12,
              pose: 'playing',
            };
            charSprite.setPosition(obj.x - 16 + this.offsetX, obj.y - 12 + this.offsetY);
            charSprite.setDepth(Math.round(obj.y - 12 + this.offsetY + 12));
            this.triggerReactionForCharacter(actor.characterId, 'play_joy');
            this.callbacks.onCharactersChanged([...this.characterInstances]);
          }
        }
        this.callbacks.onToast('Castelinho de areia pronto!');
        break;
      }

      case 'shopping_cart': {
        soundEngine.playPop();
        if (sprite) {
          this.tweens.add({ targets: sprite, x: sprite.x + 12, duration: 160, yoyo: true });
        }
        this.callbacks.onToast('Carrinho pronto! Arraste frutas e alimentos para cá.');
        break;
      }

      case 'water_fixture': {
        const nextOn = !obj.isOn;
        this.worldObjects[idx] = { ...obj, isOn: nextOn };
        sprite?.setTexture(getTextureKeyForObject(obj.catalogId, { isOn: nextOn }));
        soundEngine.playWater();
        if (nextOn) {
          this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 20, 'pt_bubble', 10);
        }
        break;
      }

      case 'music_player': {
        const nextOn = !obj.isOn;
        this.worldObjects[idx] = { ...obj, isOn: nextOn };
        soundEngine.playMusicChime();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 28, 'pt_note', 9);
        if (nextOn) {
          if (actor) {
            this.triggerReactionForCharacter(actor.characterId, 'dance_music');
          }
          if (this.npcLivingEnabled) {
            charsInRoom.forEach((c) => {
              if (c.characterId !== actor?.characterId) {
                this.triggerReactionForCharacter(c.characterId, 'dance_music');
              }
            });
          }
        }
        this.callbacks.onToast(nextOn ? 'Música tocando! Todos podem dançar!' : 'Vitrola pausada.');
        break;
      }

      case 'pet_animal': {
        soundEngine.playAnimalHappy();
        this.spawnParticles(obj.x + this.offsetX, obj.y + this.offsetY - 34, 'pt_heart', 8);
        if (sprite) {
          this.tweens.add({
            targets: sprite,
            y: obj.y + this.offsetY - 22,
            duration: 140,
            yoyo: true,
          });
        }
        if (actor) {
          this.triggerReactionForCharacter(actor.characterId, 'pet_animal');
        }
        this.worldObjects[idx] = { ...obj, affection: (obj.affection || 0) + 1 };
        this.callbacks.onToast(`${item.name} ficou muito feliz!`);
        break;
      }

      case 'sit':
      case 'sleep': {
        if (!actor) break;
        const charIdx = this.characterInstances.findIndex(
          (c) => c.characterId === actor.characterId
        );
        const charSprite = this.characterSprites.get(actor.characterId);
        if (charIdx >= 0 && charSprite) {
          const targetY = item.interaction === 'sleep' ? obj.y - 10 : obj.y - 6;
          this.characterInstances[charIdx] = {
            ...this.characterInstances[charIdx],
            x: obj.x,
            y: targetY,
            pose: item.interaction === 'sleep' ? 'sleeping' : 'sitting',
          };
          this.tweens.add({
            targets: charSprite,
            x: obj.x + this.offsetX,
            y: targetY + this.offsetY,
            duration: 180,
            ease: 'Quad.easeOut',
          });
          charSprite.setDepth(Math.round(targetY + this.offsetY + 26));
          soundEngine.playPop();
          this.spawnParticles(
            obj.x + this.offsetX,
            targetY + this.offsetY - 40,
            item.interaction === 'sleep' ? 'pt_sparkle' : 'pt_heart',
            5
          );
          this.callbacks.onCharactersChanged([...this.characterInstances]);
        }
        break;
      }

      case 'slide': {
        if (!actor) break;
        const charIdx = this.characterInstances.findIndex(
          (c) => c.characterId === actor.characterId
        );
        const charSprite = this.characterSprites.get(actor.characterId);
        if (charIdx >= 0 && charSprite) {
          soundEngine.playCookSuccess();
          charSprite.setPosition(obj.x + this.offsetX - 45, obj.y + this.offsetY - 52);
          this.tweens.add({
            targets: charSprite,
            x: obj.x + this.offsetX + 68,
            y: obj.y + this.offsetY + 48,
            duration: 520,
            ease: 'Quad.easeIn',
            onComplete: () => {
              this.spawnParticles(
                obj.x + this.offsetX + 68,
                obj.y + this.offsetY + 20,
                'pt_sparkle',
                8
              );
              this.characterInstances[charIdx] = {
                ...this.characterInstances[charIdx],
                x: obj.x + 68,
                y: obj.y + 48,
                pose: 'happy',
              };
              this.triggerReactionForCharacter(actor.characterId, 'play_joy');
              this.callbacks.onCharactersChanged([...this.characterInstances]);
            },
          });
        }
        break;
      }

      case 'swing': {
        if (!actor) break;
        const charIdx = this.characterInstances.findIndex(
          (c) => c.characterId === actor.characterId
        );
        const charSprite = this.characterSprites.get(actor.characterId);
        if (charIdx >= 0 && charSprite) {
          soundEngine.playPop();
          charSprite.setPosition(obj.x + this.offsetX, obj.y + this.offsetY + 10);
          this.tweens.add({
            targets: charSprite,
            x: obj.x + this.offsetX + 28,
            y: obj.y + this.offsetY - 8,
            duration: 240,
            yoyo: true,
            repeat: 2,
            ease: 'Sine.easeInOut',
          });
          this.characterInstances[charIdx] = {
            ...this.characterInstances[charIdx],
            x: obj.x,
            y: obj.y + 10,
            pose: 'swinging',
          };
          this.callbacks.onCharactersChanged([...this.characterInstances]);
        }
        break;
      }

      case 'cook_station': {
        this.callbacks.onToast('Arraste 2 ingredientes (ex: Farinha + Morango) até aqui!');
        soundEngine.playPop();
        break;
      }
    }

    this.callbacks.onObjectsChanged([...this.worldObjects]);
    this.refreshContextualPrompt();
  }

  private updateLighting() {
    const lamps = this.worldObjects.filter(
      (o) =>
        o.locationId === this.activeLocationId &&
        o.roomId === this.activeRoomId &&
        o.catalogId === 'lamp'
    );
    const anyLampOff = lamps.length > 0 && lamps.every((l) => !l.isOn);
    this.tweens.add({
      targets: this.dimOverlay,
      fillAlpha: anyLampOff ? 0.34 : 0,
      duration: 240,
    });
  }

  private refreshContextualPrompt() {
    if (this.isDecorationMode) {
      this.currentPrompt = null;
      this.callbacks.onPromptChanged(null);
      this.highlightRing.setVisible(false);
      return;
    }

    const charsInRoom = this.characterInstances.filter(
      (c) => c.locationId === this.activeLocationId && c.roomId === this.activeRoomId
    );
    const objectsInRoom = this.worldObjects.filter(
      (o) => o.locationId === this.activeLocationId && o.roomId === this.activeRoomId
    );

    const prompt = getContextualPrompt(charsInRoom, objectsInRoom);
    this.currentPrompt = prompt;
    this.callbacks.onPromptChanged(prompt);

    if (prompt && !this.isPhotoMode) {
      const obj = objectsInRoom.find((o) => o.id === prompt.objectId);
      if (obj) {
        this.highlightRing.setPosition(obj.x + this.offsetX, obj.y + this.offsetY + 26);
        this.highlightRing.setVisible(true);
        return;
      }
    }
    this.highlightRing.setVisible(false);
  }

  private spawnParticles(x: number, y: number, textureKey: string, count: number) {
    for (let i = 0; i < count; i++) {
      const p = this.add
        .image(x + (Math.random() - 0.5) * 26, y + (Math.random() - 0.5) * 16, textureKey)
        .setDepth(960)
        .setScale(0.75 + Math.random() * 0.45);
      this.tweens.add({
        targets: p,
        x: p.x + (Math.random() - 0.5) * 70,
        y: p.y - 34 - Math.random() * 34,
        alpha: 0,
        scale: 0.3,
        duration: 580 + Math.random() * 250,
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }
}
