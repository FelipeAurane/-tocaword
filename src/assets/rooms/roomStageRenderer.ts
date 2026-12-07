import Phaser from 'phaser';
import { FLOOR_OPTIONS, WALLPAPER_OPTIONS } from '../../data/catalogItems';
import { getLocationById } from '../../data/environments';
import { LocationId, RoomCustomization } from '../../types/game';
import { isOutdoorZone } from '../environments/environmentThemes';

export const ROOMS_ASSET_DIRECTORY = '/assets/rooms';

/**
 * Top-Down 2D Individual Environment Map Renderer.
 * Renders overhead room blueprints (perimeter walls, doorway thresholds, top-down rugs/paths,
 * lakes, ocean shoreline, schoolyard courts, bakery patios, and market aisles) across 1180x620.
 */
export function renderTopDownStage(
  g: Phaser.GameObjects.Graphics,
  params: {
    activeLocationId: LocationId;
    activeRoomId: string;
    roomCustomizations: Record<string, RoomCustomization>;
  }
) {
  g.clear();

  const { activeLocationId, activeRoomId, roomCustomizations } = params;
  const key = `${activeLocationId}:${activeRoomId}`;
  const custom = roomCustomizations[key];
  const loc = getLocationById(activeLocationId);
  const roomDef = loc.rooms.find((r) => r.id === activeRoomId) || loc.rooms[0];

  const wallId = custom?.wallpaperId || roomDef?.defaultWallpaper || 'cream_stripes';
  const floorId = custom?.floorId || roomDef?.defaultFloor || 'warm_oak';

  const wallOpt = WALLPAPER_OPTIONS.find((w) => w.id === wallId) || WALLPAPER_OPTIONS[0];
  const floorOpt = FLOOR_OPTIONS.find((f) => f.id === floorId) || FLOOR_OPTIONS[0];

  const isOutdoor = isOutdoorZone(activeLocationId, activeRoomId);
  const wallColorNum = Phaser.Display.Color.HexStringToColor(wallOpt.wallColor).color;
  const stripeColorNum = Phaser.Display.Color.HexStringToColor(wallOpt.stripeColor).color;
  const floorColorNum = Phaser.Display.Color.HexStringToColor(floorOpt.floorColor).color;
  const boardColorNum = Phaser.Display.Color.HexStringToColor(floorOpt.boardColor).color;

  // Full Top-Down Floor Canvas
  g.fillStyle(floorColorNum, 1);
  g.fillRect(0, 0, 1180, 620);

  if (isOutdoor) {
    renderOutdoorTopDownMap(g, {
      activeLocationId,
      activeRoomId,
      floorId,
      floorColorNum,
      boardColorNum,
    });
    return;
  }

  // Indoor Top-Down Floor Pattern across entire playable blueprint
  g.fillStyle(boardColorNum, 0.52);
  if (floorId === 'checkered_bakery' || floorId === 'soft_tile') {
    for (let row = 0; row < 12; row++) {
      for (let col = 0; col < 20; col++) {
        if ((row + col) % 2 === 0) {
          g.fillRect(col * 60, row * 54, 60, 54);
        }
      }
    }
  } else if (floorId === 'cozy_carpet') {
    for (let x = 84; x < 1100; x += 48) {
      g.fillRect(x, 60, 2, 500);
    }
    for (let y = 70; y < 560; y += 48) {
      g.fillRect(60, y, 1060, 2);
    }
  } else {
    // Top-down wood planks
    for (let y = 56; y < 570; y += 42) {
      g.fillRect(52, y, 1076, 3);
    }
    for (let x = 140; x < 1080; x += 150) {
      for (let row = 0; row < 12; row++) {
        const offset = (row % 2) * 75;
        g.fillRect(x + offset, 56 + row * 42, 3, 42);
      }
    }
  }

  // Room-specific top-down floor zones & rugs
  if (activeRoomId === 'sala' || activeRoomId === 'quarto' || activeRoomId === 'quarto_principal' || activeRoomId === 'dormitorio') {
    const rugFill =
      activeRoomId === 'quarto'
        ? 0xf3e8ff
        : activeRoomId === 'quarto_principal'
        ? 0xffe6d6
        : activeRoomId === 'dormitorio'
        ? 0xdff1ff
        : 0xfff3de;
    const rugBorder =
      activeRoomId === 'quarto'
        ? 0x9e7bff
        : activeRoomId === 'dormitorio'
        ? 0x54b8ff
        : 0xff8a95;
    g.fillStyle(rugFill, 0.92);
    g.fillRoundedRect(290, 225, 600, 250, 36);
    g.lineStyle(5, rugBorder, 0.5);
    g.strokeRoundedRect(290, 225, 600, 250, 36);
    g.lineStyle(2, 0xffffff, 0.7);
    g.strokeRoundedRect(306, 241, 568, 218, 28);
  } else if (activeRoomId === 'cozinha' || activeRoomId === 'forno_padaria') {
    // Top-down kitchen work mat
    g.fillStyle(0xffffff, 0.55);
    g.fillRoundedRect(130, 125, 580, 155, 22);
    g.lineStyle(3, 0x4cd1a2, 0.45);
    g.strokeRoundedRect(130, 125, 580, 155, 22);
  } else if (activeRoomId === 'banheiro') {
    g.fillStyle(0xc5f0ff, 0.75);
    g.fillRoundedRect(220, 220, 380, 165, 28);
    g.lineStyle(4, 0x54b8ff, 0.5);
    g.strokeRoundedRect(220, 220, 380, 165, 28);
  } else if (activeLocationId === 'market') {
    // Top-down supermarket walkway arrows & aisle lanes
    g.fillStyle(0xffffff, 0.58);
    g.fillRoundedRect(120, 295, 940, 130, 24);
    g.fillStyle(0x76c958, 0.22);
    g.fillRoundedRect(120, 110, 940, 155, 24);
  } else if (activeLocationId === 'school' && activeRoomId === 'sala_aula') {
    // Classroom activity mat + front teaching zone
    g.fillStyle(0xffe8a3, 0.5);
    g.fillRoundedRect(260, 115, 660, 110, 22);
    g.fillStyle(0xd8f3ff, 0.72);
    g.fillRoundedRect(240, 250, 700, 230, 28);
    g.lineStyle(4, 0x54b8ff, 0.45);
    g.strokeRoundedRect(240, 250, 700, 230, 28);
  } else if (activeLocationId === 'beach' && activeRoomId === 'quiosque_praia') {
    // Beachfront wooden deck planks border
    g.fillStyle(0xffe8a3, 0.65);
    g.fillRect(0, 515, 1180, 105);
  }

  // Top-Down Perimeter Walls (Overhead architectural frame with doorway thresholds)
  const wallThick = 50;
  // Soft inner drop shadow cast by top-down walls
  g.fillStyle(0x3b2e3e, 0.1);
  g.fillRect(wallThick, wallThick, 1180 - wallThick * 2, 14);
  g.fillRect(wallThick, wallThick, 12, 620 - wallThick * 2);

  // Outer Wall Ring painted in chosen wallpaper tint
  g.fillStyle(wallColorNum, 1);
  g.fillRect(0, 0, 1180, wallThick); // North
  g.fillRect(0, 620 - wallThick, 1180, wallThick); // South
  g.fillRect(0, 0, wallThick, 620); // West
  g.fillRect(1180 - wallThick, 0, wallThick, 620); // East

  // Subtle decorative wallpaper stripes along North & South top-down wall thickness
  g.fillStyle(stripeColorNum, 0.85);
  for (let x = 24; x < 1156; x += 56) {
    g.fillRect(x, 8, 28, wallThick - 16);
    g.fillRect(x, 620 - wallThick + 8, 28, wallThick - 16);
  }

  // Crisp top-down architectural outline
  g.lineStyle(4, 0x3b2e3e, 0.78);
  g.strokeRect(wallThick, wallThick, 1180 - wallThick * 2, 620 - wallThick * 2);
  g.strokeRect(4, 4, 1172, 612);

  // Top-down window sills on North wall
  g.fillStyle(0xbce8ff, 1);
  g.fillRoundedRect(475, 12, 230, 26, 8);
  g.lineStyle(3, 0x3b2e3e, 0.8);
  g.strokeRoundedRect(475, 12, 230, 26, 8);
  g.lineBetween(590, 12, 590, 38);

  // Top-down doorway opening threshold on South wall
  g.fillStyle(boardColorNum, 1);
  g.fillRect(515, 620 - wallThick - 2, 150, wallThick + 4);
  g.fillStyle(0xd98a54, 1);
  g.fillRoundedRect(515, 620 - wallThick - 4, 150, 10, 4);
}

function renderOutdoorTopDownMap(
  g: Phaser.GameObjects.Graphics,
  params: {
    activeLocationId: LocationId;
    activeRoomId: string;
    floorId: string;
    floorColorNum: number;
    boardColorNum: number;
  }
) {
  const { activeLocationId, activeRoomId, floorColorNum, boardColorNum } = params;

  if (activeLocationId === 'beach' && activeRoomId === 'areia_mar') {
    // Top-Down Golden Sand + Animated-Look Sea Shoreline at bottom
    g.fillStyle(floorColorNum, 1);
    g.fillRect(0, 0, 1180, 620);

    // Subtle sand ripples
    g.fillStyle(boardColorNum, 0.55);
    g.fillEllipse(260, 175, 220, 46);
    g.fillEllipse(840, 195, 260, 52);
    g.fillEllipse(540, 310, 310, 60);

    // Shallow turquoise tide + deep ocean wave band at bottom
    const waveY = (x: number, base: number, amp = 14) =>
      base + Math.sin((x / 1180) * Math.PI * 3.2) * amp;

    g.fillStyle(0x9eeeff, 0.92);
    g.beginPath();
    g.moveTo(0, waveY(0, 462));
    for (let x = 40; x <= 1180; x += 40) {
      g.lineTo(x, waveY(x, 462));
    }
    g.lineTo(1180, 620);
    g.lineTo(0, 620);
    g.closePath();
    g.fillPath();

    // Crisp white seafoam strip
    g.lineStyle(6, 0xffffff, 0.9);
    g.beginPath();
    g.moveTo(0, waveY(0, 465));
    for (let x = 40; x <= 1180; x += 40) {
      g.lineTo(x, waveY(x, 465));
    }
    g.strokePath();

    g.fillStyle(0x3ec6ff, 1);
    g.beginPath();
    g.moveTo(0, waveY(0, 512, 12));
    for (let x = 40; x <= 1180; x += 40) {
      g.lineTo(x, waveY(x, 512, 12));
    }
    g.lineTo(1180, 620);
    g.lineTo(0, 620);
    g.closePath();
    g.fillPath();

    // Cute seashells on sand
    g.fillStyle(0xffb6c9, 0.95);
    g.fillCircle(170, 420, 7);
    g.fillStyle(0xfffdf7, 0.95);
    g.fillCircle(960, 415, 8);
    return;
  }

  if (activeRoomId === 'fachada_padaria') {
    // Top-Down Bakery Forecourt: cobblestone plaza + striped canopy seen from directly above
    g.fillStyle(0x8fd674, 1);
    g.fillRect(0, 0, 1180, 620);
    // Cobblestone patio
    g.fillStyle(0xf5eadb, 1);
    g.fillRoundedRect(140, 95, 900, 470, 32);
    g.lineStyle(3, 0xd8c3a5, 0.75);
    g.strokeRoundedRect(140, 95, 900, 470, 32);
    for (let y = 150; y < 560; y += 54) {
      g.lineBetween(140, y, 1040, y);
    }
    // Top-down Bakery Roof / Awning edge along North
    g.fillStyle(0xfff3e2, 1);
    g.fillRect(220, 0, 740, 108);
    const stripes = [0xff6b7a, 0xfffdf7];
    for (let i = 0; i < 13; i++) {
      g.fillStyle(stripes[i % 2], 1);
      g.fillRoundedRect(204 + i * 59, 88, 59, 34, 8);
    }
    g.lineStyle(3, 0x3b2e3e, 0.8);
    g.strokeRoundedRect(204, 88, 767, 34, 8);
    return;
  }

  // Park, Garden & Schoolyard Top-Down Green Map
  g.fillStyle(floorColorNum, 1);
  g.fillRect(0, 0, 1180, 620);

  // Soft grass texture patches
  g.fillStyle(boardColorNum, 0.45);
  g.fillCircle(190, 160, 78);
  g.fillCircle(980, 480, 92);
  g.fillCircle(230, 500, 68);

  // Winding Top-Down Garden/Park Walkway
  g.fillStyle(0xf6e5c3, 0.94);
  g.fillRoundedRect(120, 265, 940, 95, 42);
  g.lineStyle(3, 0xd9b98c, 0.8);
  g.strokeRoundedRect(120, 265, 940, 95, 42);

  if (activeRoomId === 'patio_escola') {
    // Top-down schoolyard play court markings
    g.fillStyle(0xffd599, 0.78);
    g.fillRoundedRect(240, 165, 700, 310, 28);
    g.lineStyle(4, 0xffffff, 0.92);
    g.strokeRoundedRect(268, 188, 644, 264, 18);
    g.strokeCircle(590, 320, 56);
    g.lineBetween(590, 188, 590, 452);
  } else if (activeRoomId === 'lago_animais') {
    // Top-down Park Pond in center-left
    g.fillStyle(0x6fd3ff, 0.95);
    g.fillEllipse(515, 385, 390, 180);
    g.lineStyle(5, 0xffffff, 0.75);
    g.strokeEllipse(515, 385, 390, 180);
    g.lineStyle(3, 0x54b8ff, 0.45);
    g.strokeEllipse(515, 385, 320, 130);
  }

  // Top-Down Hedge / Fence Perimeter Framing
  const hedgeColor = 0x58ba54;
  g.fillStyle(hedgeColor, 1);
  for (let x = 28; x < 1180; x += 64) {
    g.fillCircle(x, 20, 32);
    g.fillCircle(x, 600, 32);
  }
  for (let y = 28; y < 620; y += 64) {
    g.fillCircle(20, y, 32);
    g.fillCircle(1160, y, 32);
  }
}

// Keep alias export for backwards compatibility
export const renderRoomStage25D = renderTopDownStage;
