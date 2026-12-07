import Phaser from 'phaser';
import { drawRoundedRect, makeCanvasTexture } from '../canvasHelpers';

export const FOOD_ASSET_DIRECTORY = '/assets/food';

export function registerFoodTextures(scene: Phaser.Scene) {
  // Base Ingredients
  makeCanvasTexture(scene, 'item_flour', 46, 54, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFF6E8';
    drawRoundedRect(ctx, 8, 8, 30, 40, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D99B58';
    drawRoundedRect(ctx, 12, 20, 22, 14, 4);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_egg', 46, 46, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFE7BD';
    ctx.beginPath();
    ctx.ellipse(17, 25, 9, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(29, 23, 9, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_milk', 44, 56, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, 10, 12, 24, 38, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#54B8FF';
    drawRoundedRect(ctx, 12, 24, 20, 16, 4);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_strawberry', 44, 46, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF5B73';
    ctx.beginPath();
    ctx.arc(22, 26, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4CD1A2';
    drawRoundedRect(ctx, 14, 8, 16, 8, 4);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_chocolate', 48, 46, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#7B4631';
    drawRoundedRect(ctx, 8, 10, 32, 26, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#C68253';
    drawRoundedRect(ctx, 8, 22, 32, 14, 4);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_cheese', 48, 44, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFD04D';
    ctx.beginPath();
    ctx.moveTo(8, 34);
    ctx.lineTo(40, 34);
    ctx.lineTo(36, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Market Fruits & Vegetables
  makeCanvasTexture(scene, 'item_apple', 42, 44, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF5964';
    ctx.beginPath();
    ctx.arc(21, 25, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4CD1A2';
    ctx.beginPath();
    ctx.ellipse(25, 11, 6, 3.5, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_banana', 48, 42, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFE055';
    ctx.beginPath();
    ctx.arc(24, 18, 16, 0.25 * Math.PI, 0.85 * Math.PI);
    ctx.quadraticCurveTo(24, 24, 36, 28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_orange', 42, 42, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF9F38';
    ctx.beginPath();
    ctx.arc(21, 22, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4CD1A2';
    ctx.beginPath();
    ctx.arc(21, 9, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_carrot', 46, 46, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#4CD1A2';
    drawRoundedRect(ctx, 16, 6, 14, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF8A3D';
    ctx.beginPath();
    ctx.moveTo(14, 15);
    ctx.lineTo(32, 15);
    ctx.lineTo(23, 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_lettuce', 46, 44, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#67C95B';
    ctx.beginPath();
    ctx.arc(17, 24, 10, 0, Math.PI * 2);
    ctx.arc(29, 24, 10, 0, Math.PI * 2);
    ctx.arc(23, 18, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_tomato', 42, 42, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF554D';
    ctx.beginPath();
    ctx.arc(21, 23, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4CD1A2';
    drawRoundedRect(ctx, 16, 8, 10, 6, 3);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_bread_loaf', 56, 42, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#E8A254';
    drawRoundedRect(ctx, 8, 10, 40, 24, 12);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#C4772C';
    ctx.beginPath();
    ctx.moveTo(18, 14);
    ctx.lineTo(22, 26);
    ctx.moveTo(30, 14);
    ctx.lineTo(34, 26);
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_juice_box', 40, 52, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFB830';
    drawRoundedRect(ctx, 10, 14, 20, 32, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B7A';
    ctx.beginPath();
    ctx.arc(20, 30, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(22, 5, 3, 10);
  });

  // Baked & Prepared Foods
  makeCanvasTexture(scene, 'item_strawberry_cake', 62, 58, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#FF8AA1';
    drawRoundedRect(ctx, 10, 20, 42, 28, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF4E6';
    drawRoundedRect(ctx, 8, 14, 46, 12, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF4D6D';
    ctx.beginPath();
    ctx.arc(31, 11, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_croissant', 58, 44, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#F5B54D';
    ctx.beginPath();
    ctx.ellipse(29, 24, 22, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_pancakes', 60, 50, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#EFA958';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(30, 36 - i * 8, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#FFD54F';
    ctx.beginPath();
    ctx.arc(30, 18, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_choco_cupcake', 50, 54, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 13, 28, 24, 18, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#7B4631';
    ctx.beginPath();
    ctx.arc(25, 22, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_cheese_toast', 56, 46, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#F7CA63';
    drawRoundedRect(ctx, 10, 12, 36, 26, 8);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_berry_smoothie', 44, 56, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FF8BA7';
    drawRoundedRect(ctx, 12, 14, 20, 34, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4CD1A2';
    ctx.fillRect(26, 4, 4, 14);
  });

  makeCanvasTexture(scene, 'item_apple_pie', 60, 48, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#E8A254';
    ctx.beginPath();
    ctx.ellipse(30, 28, 22, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B7A';
    ctx.beginPath();
    ctx.ellipse(30, 24, 14, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  });
}
