import Phaser from 'phaser';
import { drawRoundedRect, makeCanvasTexture } from '../canvasHelpers';

export const NATURE_ASSET_DIRECTORY = '/assets/nature';

export function registerNatureTextures(scene: Phaser.Scene) {
  // Stylized Cartoon Tree
  makeCanvasTexture(scene, 'item_park_tree', 124, 152, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.15)';
    ctx.beginPath();
    ctx.ellipse(62, 144, 42, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 51, 78, 22, 64, 8);
    ctx.fill();
    ctx.stroke();

    const lobes = [
      { x: 42, y: 58, r: 28 },
      { x: 82, y: 58, r: 28 },
      { x: 62, y: 36, r: 32 },
    ];
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 5.6;
    for (const lobe of lobes) {
      ctx.beginPath();
      ctx.arc(lobe.x, lobe.y, lobe.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#5CC964';
    for (const lobe of lobes) {
      ctx.beginPath();
      ctx.arc(lobe.x, lobe.y, lobe.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Subtle sunlit highlight
    ctx.fillStyle = '#7DE084';
    ctx.beginPath();
    ctx.arc(56, 28, 14, 0, Math.PI * 2);
    ctx.fill();

    // Cute apples/blossoms on tree
    ctx.fillStyle = '#FF6B7A';
    ctx.beginPath();
    ctx.arc(44, 52, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(76, 46, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Flower Bed / Planter
  makeCanvasTexture(scene, 'item_flower_bed', 98, 66, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.12)';
    ctx.beginPath();
    ctx.ellipse(49, 60, 40, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#67C95B';
    ctx.beginPath();
    ctx.ellipse(49, 44, 38, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const flowers = [
      { x: 26, y: 28, color: '#FF6B7A' },
      { x: 49, y: 22, color: '#FFB830' },
      { x: 72, y: 30, color: '#9E7BFF' },
    ];
    for (const fl of flowers) {
      ctx.fillStyle = fl.color;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}
