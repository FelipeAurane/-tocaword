import Phaser from 'phaser';
import { drawRoundedRect, makeCanvasTexture } from '../canvasHelpers';

export const INTERACTIVE_ASSET_DIRECTORY = '/assets/interactive';

export function registerInteractiveTextures(scene: Phaser.Scene) {
  // Fridge (closed / open)
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_fridge_${state}`, 98, 152, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
      ctx.beginPath();
      ctx.ellipse(49, 144, 40, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.8;
      ctx.fillStyle = '#7BE0C3';
      drawRoundedRect(ctx, 14, 12, 70, 130, 14);
      ctx.fill();
      ctx.stroke();

      if (state === 'open') {
        ctx.fillStyle = '#E7FFF8';
        drawRoundedRect(ctx, 20, 20, 56, 114, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FF6B7A';
        ctx.beginPath();
        ctx.arc(36, 48, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#54B8FF';
        drawRoundedRect(ctx, 50, 72, 14, 22, 4);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(14, 62);
        ctx.lineTo(84, 62);
        ctx.stroke();
        ctx.fillStyle = '#FFB830';
        drawRoundedRect(ctx, 22, 34, 6, 18, 3);
        ctx.fill();
        drawRoundedRect(ctx, 22, 74, 6, 26, 3);
        ctx.fill();
      }
    });
  });

  // Drawer cabinet (closed / open)
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_drawer_${state}`, 112, 96, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
      ctx.beginPath();
      ctx.ellipse(56, 88, 46, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.8;
      ctx.fillStyle = '#F3B67A';
      drawRoundedRect(ctx, 12, 14, 88, 72, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFF6E8';
      drawRoundedRect(ctx, 20, 22, 72, 24, 6);
      ctx.fill();
      ctx.stroke();

      if (state === 'open') {
        ctx.fillStyle = '#FFE3B8';
        drawRoundedRect(ctx, 18, 52, 76, 30, 6);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#FFF6E8';
        drawRoundedRect(ctx, 20, 52, 72, 24, 6);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = '#FF6B7A';
      ctx.beginPath();
      ctx.arc(56, 34, 3.5, 0, Math.PI * 2);
      ctx.arc(56, 64, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // Door (closed / open)
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_door_${state}`, 92, 152, (ctx) => {
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 3;
      ctx.fillStyle = '#FFF1DC';
      drawRoundedRect(ctx, 12, 10, 68, 134, 10);
      ctx.fill();
      ctx.stroke();

      if (state === 'open') {
        ctx.fillStyle = '#BCE8FF';
        drawRoundedRect(ctx, 22, 18, 48, 122, 6);
        ctx.fill();
        ctx.fillStyle = '#D98A54';
        drawRoundedRect(ctx, 16, 14, 18, 126, 4);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#D98A54';
        drawRoundedRect(ctx, 16, 14, 60, 126, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFB830';
        ctx.beginPath();
        ctx.arc(64, 78, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  });

  // Stove & Bakery Oven
  makeCanvasTexture(scene, 'item_stove', 110, 112, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(55, 104, 46, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#FFF5F6';
    drawRoundedRect(ctx, 12, 22, 86, 80, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 10, 16, 90, 16, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4B3E4D';
    drawRoundedRect(ctx, 26, 48, 58, 38, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFB830';
    ctx.beginPath();
    ctx.arc(32, 39, 4, 0, Math.PI * 2);
    ctx.arc(55, 39, 4, 0, Math.PI * 2);
    ctx.arc(78, 39, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  makeCanvasTexture(scene, 'item_bakery_oven', 130, 132, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.15)';
    ctx.beginPath();
    ctx.ellipse(65, 124, 54, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 3;
    ctx.fillStyle = '#E97754';
    drawRoundedRect(ctx, 14, 14, 102, 108, 22);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE4BA';
    drawRoundedRect(ctx, 28, 36, 74, 56, 20);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF9F43';
    ctx.beginPath();
    ctx.arc(65, 72, 16, Math.PI, 0);
    ctx.fill();
  });

  // Vitrine
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_vitrine_${state}`, 160, 118, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
      ctx.beginPath();
      ctx.ellipse(80, 110, 68, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.8;
      ctx.fillStyle = '#FF9EAA';
      drawRoundedRect(ctx, 12, 62, 136, 46, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = state === 'open' ? 'rgba(220, 248, 255, 0.45)' : 'rgba(180, 236, 255, 0.78)';
      drawRoundedRect(ctx, 16, 14, 128, 52, 14);
      ctx.fill();
      ctx.stroke();
    });
  });

  // Bathtub & Sink
  (['off', 'on'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_bathtub_${state}`, 158, 94, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
      ctx.beginPath();
      ctx.ellipse(79, 86, 66, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 3;
      if (state === 'on') {
        ctx.fillStyle = '#8FE3FF';
        ctx.beginPath();
        ctx.ellipse(79, 36, 56, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.arc(38 + i * 16, 28 + (i % 2) * 5, 11, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = '#FFFDF7';
      drawRoundedRect(ctx, 14, 34, 130, 48, 22);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6ED3FF';
      drawRoundedRect(ctx, 10, 30, 138, 12, 6);
      ctx.fill();
      ctx.stroke();
    });

    makeCanvasTexture(scene, `item_sink_${state}`, 86, 98, (ctx) => {
      ctx.fillStyle = 'rgba(59, 46, 62, 0.12)';
      ctx.beginPath();
      ctx.ellipse(43, 90, 26, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.6;
      ctx.fillStyle = '#FFFDF7';
      drawRoundedRect(ctx, 32, 46, 22, 42, 6);
      ctx.fill();
      ctx.stroke();
      drawRoundedRect(ctx, 12, 26, 62, 26, 12);
      ctx.fill();
      ctx.stroke();
      if (state === 'on') {
        ctx.fillStyle = '#54B8FF';
        ctx.fillRect(40, 18, 6, 18);
      }
    });
  });

  // Cash Register (closed / open)
  (['closed', 'open'] as const).forEach((state) => {
    makeCanvasTexture(scene, `item_cash_register_${state}`, 76, 66, (ctx) => {
      ctx.strokeStyle = '#3B2E3E';
      ctx.lineWidth = 2.4;
      ctx.fillStyle = '#FFB830';
      drawRoundedRect(ctx, 14, 18, 48, 34, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4CD1A2';
      drawRoundedRect(ctx, 20, 8, 26, 14, 4);
      ctx.fill();
      ctx.stroke();
      if (state === 'open') {
        ctx.fillStyle = '#FFF5DF';
        drawRoundedRect(ctx, 16, 48, 44, 12, 3);
        ctx.fill();
        ctx.stroke();
      }
    });
  });

  // Shopping Cart
  makeCanvasTexture(scene, 'item_shopping_cart', 98, 84, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.12)';
    ctx.beginPath();
    ctx.ellipse(49, 76, 36, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#FF6B7A';
    drawRoundedRect(ctx, 8, 16, 14, 8, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#BCE8FF';
    ctx.beginPath();
    ctx.moveTo(20, 22);
    ctx.lineTo(84, 22);
    ctx.lineTo(74, 54);
    ctx.lineTo(26, 54);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B2E3E';
    ctx.beginPath();
    ctx.arc(32, 68, 7, 0, Math.PI * 2);
    ctx.arc(68, 68, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // Shopping Basket
  makeCanvasTexture(scene, 'item_shopping_basket', 64, 52, (ctx) => {
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#76C958';
    drawRoundedRect(ctx, 10, 18, 44, 26, 7);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, 18, 14, Math.PI, 0);
    ctx.stroke();
  });

  // Park Sandbox
  makeCanvasTexture(scene, 'item_sandbox', 162, 86, (ctx) => {
    ctx.fillStyle = 'rgba(59, 46, 62, 0.14)';
    ctx.beginPath();
    ctx.ellipse(81, 76, 72, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3B2E3E';
    ctx.lineWidth = 2.8;
    ctx.fillStyle = '#E38B59';
    drawRoundedRect(ctx, 10, 18, 142, 56, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE28A';
    drawRoundedRect(ctx, 20, 26, 122, 40, 12);
    ctx.fill();
    ctx.stroke();
    // Little sand mound
    ctx.fillStyle = '#F7C963';
    ctx.beginPath();
    ctx.arc(96, 48, 14, Math.PI, 0);
    ctx.fill();
  });
}
