import Phaser from 'phaser';
import { drawRoundedRect, makeCanvasTexture } from '../canvasHelpers';

export const EVENTS_ASSET_DIRECTORY = '/assets/events';

export function registerEventAndPart5Textures(scene: Phaser.Scene) {
  // Music note & chat bubble particles for player-triggered reactions
  makeCanvasTexture(scene, 'pt_note', 22, 22, (ctx) => {
    ctx.fillStyle = '#9E7BFF';
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(8, 16, 4.5, 3.2, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(11.5, 15);
    ctx.lineTo(11.5, 4);
    ctx.lineTo(18, 6);
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#FF6B7A';
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'pt_chat', 24, 22, (ctx) => {
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 2, 2, 20, 14, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#54B8FF';
    ctx.beginPath();
    ctx.arc(8, 9, 1.8, 0, Math.PI * 2);
    ctx.arc(12, 9, 1.8, 0, Math.PI * 2);
    ctx.arc(16, 9, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Birthday Cake with candles
  makeCanvasTexture(scene, 'item_birthday_cake', 70, 66, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(35, 60, 28, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;

    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.ellipse(35, 52, 28, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FF85B3';
    drawRoundedRect(ctx, 13, 28, 44, 24, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 15, 26, 40, 10, 5);
    ctx.fill();
    ctx.stroke();

    // Candles
    [25, 35, 45].forEach((cx, i) => {
      ctx.fillStyle = i === 1 ? '#54B8FF' : '#FFB830';
      drawRoundedRect(ctx, cx - 2.5, 13, 5, 14, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(cx, 10, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // Balloons Cluster
  makeCanvasTexture(scene, 'item_balloons', 72, 88, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, 34);
    ctx.lineTo(36, 78);
    ctx.moveTo(48, 34);
    ctx.lineTo(36, 78);
    ctx.moveTo(36, 26);
    ctx.lineTo(36, 78);
    ctx.stroke();

    const balloons = [
      { cx: 22, cy: 26, color: '#FF6B7A' },
      { cx: 49, cy: 28, color: '#54B8FF' },
      { cx: 36, cy: 19, color: '#FFB830' },
    ];
    for (const b of balloons) {
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(b.cx, b.cy, 13, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(b.cx - 4, b.cy - 5, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Gift Box (Closed & Open)
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_gift_box_${state}`, 58, 58, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
      ctx.beginPath();
      ctx.ellipse(29, 51, 20, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.4;

      ctx.fillStyle = '#9E7BFF';
      drawRoundedRect(ctx, 11, 22, 36, 28, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFD447';
      ctx.fillRect(26, 22, 6, 28);

      if (state === 'open') {
        ctx.fillStyle = '#FF6B7A';
        ctx.beginPath();
        ctx.arc(29, 17, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#B79BFF';
        drawRoundedRect(ctx, 6, 10, 40, 10, 4);
        ctx.save();
        ctx.translate(26, 15);
        ctx.rotate(-0.22);
        ctx.restore();
      } else {
        ctx.fillStyle = '#B79BFF';
        drawRoundedRect(ctx, 9, 15, 40, 11, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFD447';
        ctx.beginPath();
        ctx.ellipse(23, 12, 6, 4, -0.3, 0, Math.PI * 2);
        ctx.ellipse(35, 12, 6, 4, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    });
  });

  // Party Banner
  makeCanvasTexture(scene, 'item_party_banner', 168, 56, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(8, 12);
    ctx.quadraticCurveTo(84, 24, 160, 12);
    ctx.stroke();

    const flagColors = ['#FF6B7A', '#FFB830', '#4CD1A2', '#54B8FF', '#9E7BFF'];
    for (let i = 0; i < 6; i++) {
      const x = 18 + i * 24;
      ctx.fillStyle = flagColors[i % flagColors.length];
      ctx.beginPath();
      ctx.moveTo(x, 16);
      ctx.lineTo(x + 20, 16);
      ctx.lineTo(x + 10, 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  });

  // Party Table
  makeCanvasTexture(scene, 'item_party_table', 164, 96, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(82, 88, 72, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 14, 22, 136, 62, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF9EAA';
    drawRoundedRect(ctx, 10, 16, 144, 26, 12);
    ctx.fill();
    ctx.stroke();
    // Confetti dots
    ['#FFD447', '#54B8FF', '#4CD1A2'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(38 + i * 42, 60, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // Sleep Bag
  makeCanvasTexture(scene, 'item_sleep_bag', 118, 74, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.12)';
    ctx.beginPath();
    ctx.ellipse(59, 66, 52, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#6D8CFF';
    drawRoundedRect(ctx, 10, 12, 98, 50, 22);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE4EC';
    drawRoundedRect(ctx, 14, 18, 28, 38, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD447';
    ctx.beginPath();
    ctx.arc(72, 37, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Dormitory Bunk Bed (Top-Down)
  makeCanvasTexture(scene, 'item_bunk_bed', 174, 122, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.15)';
    ctx.beginPath();
    ctx.ellipse(87, 112, 76, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#C98A5B';
    drawRoundedRect(ctx, 14, 14, 146, 94, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 22, 22, 130, 78, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#54B8FF';
    drawRoundedRect(ctx, 56, 22, 96, 78, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE4BA';
    drawRoundedRect(ctx, 26, 30, 26, 62, 8);
    ctx.fill();
    ctx.stroke();
    // Ladder rungs on side
    ctx.fillStyle = '#FFB830';
    drawRoundedRect(ctx, 124, 96, 24, 18, 4);
    ctx.fill();
    ctx.stroke();
  });

  // School Desk
  makeCanvasTexture(scene, 'item_school_desk', 102, 86, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(51, 78, 40, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#E3A869';
    drawRoundedRect(ctx, 14, 14, 74, 42, 10);
    ctx.fill();
    ctx.stroke();
    // Notebook on desk
    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 32, 22, 26, 22, 4);
    ctx.fill();
    ctx.stroke();
    // Chair behind/under
    ctx.fillStyle = '#54B8FF';
    drawRoundedRect(ctx, 30, 56, 42, 20, 8);
    ctx.fill();
    ctx.stroke();
  });

  // Chalkboard
  makeCanvasTexture(scene, 'item_chalkboard', 164, 80, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#C98A5B';
    drawRoundedRect(ctx, 10, 10, 144, 60, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3A7D5C';
    drawRoundedRect(ctx, 18, 16, 128, 46, 6);
    ctx.fill();
    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 30, 26, 42, 5, 2);
    ctx.fill();
    drawRoundedRect(ctx, 30, 38, 68, 5, 2);
    ctx.fill();
    ctx.fillStyle = '#FFD447';
    ctx.beginPath();
    ctx.arc(124, 38, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  // School Backpack Prop
  makeCanvasTexture(scene, 'item_backpack_prop', 52, 56, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 10, 14, 32, 34, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFB830';
    drawRoundedRect(ctx, 15, 30, 22, 14, 5);
    ctx.fill();
    ctx.stroke();
  });

  // Beach Umbrella (Top-Down)
  makeCanvasTexture(scene, 'item_beach_umbrella', 136, 122, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(68, 72, 54, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    const colors = ['#FF6B7A', '#FFFDF7', '#54B8FF', '#FFFDF7', '#FFB830', '#FFFDF7'];
    for (let i = 0; i < 6; i++) {
      const a0 = (i * Math.PI) / 3;
      const a1 = ((i + 1) * Math.PI) / 3;
      ctx.fillStyle = colors[i];
      ctx.beginPath();
      ctx.moveTo(68, 58);
      ctx.arc(68, 58, 50, a0, a1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#FFD447';
    ctx.beginPath();
    ctx.arc(68, 58, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Sandcastle
  makeCanvasTexture(scene, 'item_sandcastle', 102, 80, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.13)';
    ctx.beginPath();
    ctx.ellipse(51, 70, 42, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.5;
    ctx.fillStyle = '#F7CA63';
    drawRoundedRect(ctx, 18, 32, 66, 36, 8);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 38, 18, 26, 46, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B7A';
    ctx.beginPath();
    ctx.moveTo(51, 4);
    ctx.lineTo(66, 10);
    ctx.lineTo(51, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Surfboard
  makeCanvasTexture(scene, 'item_surfboard', 60, 112, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#3EC6FF';
    ctx.beginPath();
    ctx.ellipse(30, 56, 18, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFB830';
    drawRoundedRect(ctx, 25, 16, 10, 80, 4);
    ctx.fill();
  });
}
