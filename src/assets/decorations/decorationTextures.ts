import Phaser from 'phaser';
import { drawRoundedRect, makeCanvasTexture } from '../canvasHelpers';

export const DECORATIONS_ASSET_DIRECTORY = '/assets/decorations';

export function registerDecorationTextures(scene: Phaser.Scene) {
  // Lamp (on/off)
  (['on', 'off'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_lamp_${state}`, 62, 96, (ctx) => {
      if (state === 'on') {
        const grad = ctx.createRadialGradient(31, 34, 4, 31, 34, 28);
        grad.addColorStop(0, 'rgba(255, 224, 102, 0.72)');
        grad.addColorStop(1, 'rgba(255, 224, 102, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(31, 34, 28, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
      ctx.beginPath();
      ctx.ellipse(31, 88, 18, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.6;
      ctx.fillStyle = '#C98A5B';
      drawRoundedRect(ctx, 27, 46, 8, 36, 4);
      ctx.fill();
      ctx.stroke();
      drawRoundedRect(ctx, 18, 80, 26, 8, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = state === 'on' ? '#FFD447' : '#D4C8BA';
      ctx.beginPath();
      ctx.moveTo(18, 16);
      ctx.lineTo(44, 16);
      ctx.lineTo(52, 46);
      ctx.lineTo(10, 46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
  });

  // Radio
  makeCanvasTexture(scene, 'item_radio', 74, 62, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#FFB830';
    drawRoundedRect(ctx, 10, 16, 54, 36, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B2E3E';
    ctx.beginPath();
    ctx.arc(26, 34, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 41, 26, 16, 16, 4);
    ctx.fill();
  });

  // Monstera Plant
  makeCanvasTexture(scene, 'item_plant', 68, 92, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(34, 86, 22, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    const leaves = [
      { x: 22, y: 28, rx: 12, ry: 18, rot: -0.5 },
      { x: 46, y: 28, rx: 12, ry: 18, rot: 0.5 },
      { x: 34, y: 20, rx: 12, ry: 18, rot: 0 },
    ];
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 5;
    for (const leaf of leaves) {
      ctx.beginPath();
      ctx.ellipse(leaf.x, leaf.y, leaf.rx, leaf.ry, leaf.rot, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#4CD1A2';
    for (const leaf of leaves) {
      ctx.beginPath();
      ctx.ellipse(leaf.x, leaf.y, leaf.rx, leaf.ry, leaf.rot, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.lineWidth = 2.5;
    ctx.fillStyle = '#E38B59';
    drawRoundedRect(ctx, 18, 48, 32, 36, 8);
    ctx.fill();
    ctx.stroke();
  });

  // Bakery Chalkboard Menu Sign
  makeCanvasTexture(scene, 'item_bakery_sign', 76, 98, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(38, 91, 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 14, 12, 48, 76, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B4252';
    drawRoundedRect(ctx, 19, 18, 38, 50, 5);
    ctx.fill();
    // Cute croissant chalk doodle
    ctx.fillStyle = '#FFD447';
    ctx.beginPath();
    ctx.ellipse(38, 36, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF8AA1';
    drawRoundedRect(ctx, 26, 48, 24, 5, 2);
    ctx.fill();
  });
}
