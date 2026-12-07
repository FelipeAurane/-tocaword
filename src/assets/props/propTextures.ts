import Phaser from 'phaser';
import { drawRoundedRect, makeCanvasTexture } from '../canvasHelpers';

export const PROPS_ASSET_DIRECTORY = '/assets/props';

export function registerPropAndAnimalTextures(scene: Phaser.Scene) {
  // Particle textures
  makeCanvasTexture(scene, 'pt_sparkle', 20, 20, (ctx) => {
    ctx.fillStyle = '#FFD447';
    ctx.beginPath();
    ctx.moveTo(10, 1);
    ctx.lineTo(13, 7);
    ctx.lineTo(19, 10);
    ctx.lineTo(13, 13);
    ctx.lineTo(10, 19);
    ctx.lineTo(7, 13);
    ctx.lineTo(1, 10);
    ctx.lineTo(7, 7);
    ctx.closePath();
    ctx.fill();
  });

  makeCanvasTexture(scene, 'pt_heart', 20, 20, (ctx) => {
    ctx.fillStyle = '#FF6B7A';
    ctx.beginPath();
    ctx.arc(6.5, 7, 4.5, 0, Math.PI * 2);
    ctx.arc(13.5, 7, 4.5, 0, Math.PI * 2);
    ctx.moveTo(2, 8.5);
    ctx.lineTo(10, 18);
    ctx.lineTo(18, 8.5);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'pt_bubble', 18, 18, (ctx) => {
    ctx.fillStyle = 'rgba(130, 220, 255, 0.72)';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(9, 9, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Toys & Props
  makeCanvasTexture(scene, 'item_toy_bear', 56, 60, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#C98A5B';
    ctx.beginPath();
    ctx.arc(16, 14, 7, 0, Math.PI * 2);
    ctx.arc(40, 14, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(28, 22, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 15, 32, 26, 22, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE3C6';
    ctx.beginPath();
    ctx.ellipse(28, 26, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_ball', 48, 48, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#54B8FF';
    ctx.beginPath();
    ctx.arc(24, 24, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFB830';
    ctx.beginPath();
    ctx.arc(24, 24, 18, -0.4, 0.9);
    ctx.lineTo(24, 24);
    ctx.closePath();
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_utensil_rack', 96, 46, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 8, 8, 80, 8, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD447';
    drawRoundedRect(ctx, 22, 16, 8, 22, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#54B8FF';
    drawRoundedRect(ctx, 44, 16, 8, 22, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 66, 16, 8, 22, 4);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_mixing_bowl', 54, 42, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF8AA1';
    ctx.beginPath();
    ctx.arc(27, 18, 18, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF4E6';
    ctx.beginPath();
    ctx.ellipse(27, 17, 16, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_sand_bucket', 48, 48, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 12, 16, 24, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#54B8FF';
    drawRoundedRect(ctx, 30, 8, 7, 26, 3);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_picnic_basket', 62, 50, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#D99B58';
    drawRoundedRect(ctx, 10, 18, 42, 24, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 12, 16, 38, 8, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(31, 16, 12, Math.PI, 0);
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_grocery_bag', 52, 58, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#E8AF7B';
    drawRoundedRect(ctx, 12, 18, 28, 34, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4CD1A2';
    ctx.beginPath();
    ctx.arc(20, 14, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF8A3D';
    drawRoundedRect(ctx, 27, 8, 7, 12, 3);
    ctx.fill();
  });

  // Animals
  makeCanvasTexture(scene, 'item_cat_mochi', 70, 66, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#FFE5D0';
    ctx.beginPath();
    ctx.moveTo(16, 22);
    ctx.lineTo(20, 6);
    ctx.lineTo(30, 16);
    ctx.moveTo(54, 22);
    ctx.lineTo(50, 6);
    ctx.lineTo(40, 16);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 14, 18, 42, 38, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2B2435';
    ctx.beginPath();
    ctx.arc(27, 30, 3, 0, Math.PI * 2);
    ctx.arc(43, 30, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF7E8B';
    ctx.beginPath();
    ctx.arc(35, 35, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_dog_pipoca', 76, 70, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#C98A5B';
    ctx.beginPath();
    ctx.ellipse(16, 24, 7, 13, 0.3, 0, Math.PI * 2);
    ctx.ellipse(60, 24, 7, 13, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E9B472';
    drawRoundedRect(ctx, 16, 16, 44, 42, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2B2435';
    ctx.beginPath();
    ctx.arc(29, 30, 3, 0, Math.PI * 2);
    ctx.arc(47, 30, 3, 0, Math.PI * 2);
    ctx.arc(38, 36, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_duck_lago', 60, 56, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#FFD94D';
    ctx.beginPath();
    ctx.ellipse(30, 36, 20, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(24, 20, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF8A3D';
    drawRoundedRect(ctx, 4, 18, 12, 7, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2B2435';
    ctx.beginPath();
    ctx.arc(21, 18, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_bunny_pompom', 62, 68, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(23, 16, 6, 14, -0.1, 0, Math.PI * 2);
    ctx.ellipse(39, 16, 6, 14, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 14, 22, 34, 38, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2B2435';
    ctx.beginPath();
    ctx.arc(24, 36, 2.8, 0, Math.PI * 2);
    ctx.arc(38, 36, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF8AA1';
    ctx.beginPath();
    ctx.arc(31, 41, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
}
