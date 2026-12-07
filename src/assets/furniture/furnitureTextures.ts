import Phaser from 'phaser';
import { drawRoundedRect, makeCanvasTexture } from '../canvasHelpers';

export const FURNITURE_ASSET_DIRECTORY = '/assets/furniture';

export function registerFurnitureTextures(scene: Phaser.Scene) {
  // Sofa
  makeCanvasTexture(scene, 'item_sofa', 180, 102, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(90, 92, 80, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 20, 78, 12, 14, 4);
    ctx.fill();
    drawRoundedRect(ctx, 148, 78, 12, 14, 4);
    ctx.fill();

    ctx.fillStyle = '#FF7E8B';
    drawRoundedRect(ctx, 14, 14, 152, 52, 20);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#FF9CA6';
    drawRoundedRect(ctx, 24, 48, 132, 34, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 8, 36, 24, 46, 12);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 148, 36, 24, 46, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFD599';
    drawRoundedRect(ctx, 36, 30, 26, 22, 8);
    ctx.fill();
    ctx.stroke();
  });

  // Armchair
  makeCanvasTexture(scene, 'item_armchair', 92, 92, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(46, 84, 34, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#7DD3FC';
    drawRoundedRect(ctx, 14, 16, 64, 44, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#BAE6FD';
    drawRoundedRect(ctx, 18, 44, 56, 32, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    drawRoundedRect(ctx, 34, 34, 24, 18, 6);
    ctx.fill();
    ctx.stroke();
  });

  // Wooden Chair
  makeCanvasTexture(scene, 'item_chair', 68, 84, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.12)';
    ctx.beginPath();
    ctx.ellipse(34, 77, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 17, 52, 8, 24, 3);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 43, 52, 8, 24, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E3A869';
    drawRoundedRect(ctx, 16, 12, 36, 32, 10);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 12, 42, 44, 14, 7);
    ctx.fill();
    ctx.stroke();
  });

  // Kids Bed
  makeCanvasTexture(scene, 'item_bed', 172, 114, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(86, 105, 74, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 3;
    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 12, 22, 16, 78, 6);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 144, 44, 16, 56, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 20, 46, 132, 42, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#9E7BFF';
    drawRoundedRect(ctx, 64, 46, 88, 42, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFE4EC';
    drawRoundedRect(ctx, 26, 38, 34, 18, 8);
    ctx.fill();
    ctx.stroke();
  });

  // Master Queen Bed
  makeCanvasTexture(scene, 'item_queen_bed', 206, 126, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.15)';
    ctx.beginPath();
    ctx.ellipse(103, 116, 92, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 3;
    ctx.fillStyle = '#A86E42';
    drawRoundedRect(ctx, 16, 16, 174, 42, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 22, 44, 162, 64, 14);
    ctx.fill();
    ctx.stroke();

    // Two fluffy pillows
    ctx.fillStyle = '#FFE4EC';
    drawRoundedRect(ctx, 34, 38, 62, 22, 9);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 110, 38, 62, 22, 9);
    ctx.fill();
    ctx.stroke();

    // Warm peach quilt
    ctx.fillStyle = '#FF9E58';
    drawRoundedRect(ctx, 22, 66, 162, 42, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD599';
    drawRoundedRect(ctx, 26, 64, 154, 12, 5);
    ctx.fill();
  });

  // Wardrobe (Open & Closed)
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_wardrobe_${state}`, 114, 154, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.15)';
      ctx.beginPath();
      ctx.ellipse(57, 146, 46, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.8;
      ctx.fillStyle = '#D99B66';
      drawRoundedRect(ctx, 12, 12, 90, 130, 12);
      ctx.fill();
      ctx.stroke();

      if (state === 'open') {
        ctx.fillStyle = '#FFF1DC';
        drawRoundedRect(ctx, 20, 22, 74, 108, 8);
        ctx.fill();
        ctx.stroke();
        // Hanging clothes
        ctx.fillStyle = '#FF6B7A';
        drawRoundedRect(ctx, 28, 36, 18, 44, 6);
        ctx.fill();
        ctx.fillStyle = '#54B8FF';
        drawRoundedRect(ctx, 50, 36, 18, 44, 6);
        ctx.fill();
        ctx.fillStyle = '#4CD1A2';
        drawRoundedRect(ctx, 72, 36, 16, 44, 6);
        ctx.fill();
      } else {
        ctx.fillStyle = '#E8AF7B';
        drawRoundedRect(ctx, 18, 20, 37, 114, 7);
        ctx.fill();
        ctx.stroke();
        drawRoundedRect(ctx, 59, 20, 37, 114, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFB830';
        ctx.beginPath();
        ctx.arc(49, 76, 3.5, 0, Math.PI * 2);
        ctx.arc(65, 76, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  });

  // Bookshelf
  makeCanvasTexture(scene, 'item_bookshelf', 108, 136, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(54, 128, 44, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#C98A5B';
    drawRoundedRect(ctx, 12, 10, 84, 116, 10);
    ctx.fill();
    ctx.stroke();

    const bookColors = ['#FF6B7A', '#54B8FF', '#FFB830', '#4CD1A2', '#9E7BFF'];
    [22, 56, 90].forEach((shelfY, rowIdx) => {
      ctx.fillStyle = '#FFF5E1';
      drawRoundedRect(ctx, 18, shelfY, 72, 26, 4);
      ctx.fill();
      for (let b = 0; b < 5; b++) {
        ctx.fillStyle = bookColors[(b + rowIdx) % bookColors.length];
        drawRoundedRect(ctx, 22 + b * 12, shelfY + 4, 9, 20, 2);
        ctx.fill();
      }
    });
  });

  // Round Table
  makeCanvasTexture(scene, 'item_table_round', 120, 82, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(60, 74, 40, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#C98A5B';
    drawRoundedRect(ctx, 52, 36, 16, 36, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F7C98E';
    ctx.beginPath();
    ctx.ellipse(60, 32, 52, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Picnic Table
  makeCanvasTexture(scene, 'item_picnic_table', 166, 94, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.15)';
    ctx.beginPath();
    ctx.ellipse(83, 86, 70, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;

    // Benches
    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 14, 58, 138, 12, 5);
    ctx.fill();
    ctx.stroke();

    // Table top with red/white picnic cloth
    ctx.fillStyle = '#D69A64';
    drawRoundedRect(ctx, 24, 24, 118, 30, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 44, 24, 78, 30, 4);
    ctx.fill();
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(62, 25, 14, 28);
    ctx.fillRect(92, 25, 14, 28);
  });

  // Bakery Counter
  makeCanvasTexture(scene, 'item_bakery_counter', 150, 96, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(75, 88, 64, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;

    ctx.fillStyle = '#FFE3BA';
    drawRoundedRect(ctx, 12, 24, 126, 62, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FF8A95';
    drawRoundedRect(ctx, 8, 18, 134, 16, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, 26, 46, 98, 28, 6);
    ctx.fill();
  });

  // Market Shelf
  makeCanvasTexture(scene, 'item_market_shelf', 154, 126, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(77, 118, 66, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;

    ctx.fillStyle = '#E3A869';
    drawRoundedRect(ctx, 12, 14, 130, 102, 12);
    ctx.fill();
    ctx.stroke();

    [38, 76].forEach((y) => {
      ctx.fillStyle = '#FFF1DC';
      drawRoundedRect(ctx, 18, y, 118, 10, 4);
      ctx.fill();
      ctx.stroke();
    });
  });

  // Market Fridge (Closed & Open)
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_market_fridge_${state}`, 116, 152, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
      ctx.beginPath();
      ctx.ellipse(58, 144, 48, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.8;

      ctx.fillStyle = '#54B8FF';
      drawRoundedRect(ctx, 12, 10, 92, 132, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = state === 'open' ? '#D6F6FF' : '#E7FAFF';
      drawRoundedRect(ctx, 20, 22, 76, 96, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(22, 54, 72, 5);
      ctx.fillRect(22, 86, 72, 5);
    });
  });

  // Checkout Counter
  makeCanvasTexture(scene, 'item_checkout_counter', 176, 96, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.15)';
    ctx.beginPath();
    ctx.ellipse(88, 88, 76, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;

    ctx.fillStyle = '#76C958';
    drawRoundedRect(ctx, 12, 26, 152, 60, 14);
    ctx.fill();
    ctx.stroke();

    // Conveyor belt
    ctx.fillStyle = '#4B3E4D';
    drawRoundedRect(ctx, 18, 18, 96, 16, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF7';
    drawRoundedRect(ctx, 118, 18, 40, 16, 6);
    ctx.fill();
    ctx.stroke();
  });

  // Slide, Swing, Bench
  makeCanvasTexture(scene, 'item_slide', 174, 148, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(87, 138, 72, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 3;
    ctx.fillStyle = '#FFB830';
    drawRoundedRect(ctx, 20, 24, 14, 110, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B7A';
    ctx.beginPath();
    ctx.moveTo(26, 24);
    ctx.quadraticCurveTo(85, 24, 154, 128);
    ctx.lineTo(132, 134);
    ctx.quadraticCurveTo(72, 46, 26, 46);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_swing', 150, 154, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(75, 144, 62, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 3.2;
    ctx.fillStyle = '#4CD1A2';
    drawRoundedRect(ctx, 14, 14, 122, 14, 7);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 18, 22, 12, 120, 5);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 120, 22, 12, 120, 5);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(54, 28);
    ctx.lineTo(54, 108);
    ctx.moveTo(96, 28);
    ctx.lineTo(96, 108);
    ctx.stroke();
    ctx.fillStyle = '#9E7BFF';
    drawRoundedRect(ctx, 44, 104, 62, 14, 6);
    ctx.fill();
    ctx.stroke();
  });

  makeCanvasTexture(scene, 'item_bench', 142, 82, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(71, 74, 58, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#86C874';
    drawRoundedRect(ctx, 14, 14, 114, 26, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#B87B4B';
    drawRoundedRect(ctx, 10, 42, 122, 14, 6);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 20, 56, 10, 18, 4);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 112, 56, 10, 18, 4);
    ctx.fill();
    ctx.stroke();
  });
}
