import React, { useState } from 'react';
import { Palette, RotateCcw, Check } from 'lucide-react';
import { CATALOG_ITEMS, FLOOR_OPTIONS, WALLPAPER_OPTIONS } from '../data/catalogItems';
import { RoomCustomization } from '../types/game';
import { CatalogItemThumb } from './SvgIllustrations';
import { soundEngine } from '../audio/soundEngine';

interface DecorationPanelProps {
  currentCustomization: RoomCustomization;
  onChangeCustomization: (next: RoomCustomization) => void;
  onSpawnFurniture: (catalogId: string) => void;
  onResetRoom: () => void;
  onResetEnvironment: () => void;
  onClose: () => void;
}

export const DecorationPanel: React.FC<DecorationPanelProps> = ({
  currentCustomization,
  onChangeCustomization,
  onSpawnFurniture,
  onResetRoom,
  onResetEnvironment,
  onClose,
}) => {
  const [tab, setTab] = useState<'moveis' | 'natureza' | 'parede' | 'piso'>('moveis');

  const furnitureList = CATALOG_ITEMS.filter(
    (item) =>
      item.category === 'furniture' ||
      item.category === 'decoration' ||
      item.category === 'interactive'
  );

  const natureAndPropsList = CATALOG_ITEMS.filter(
    (item) => item.category === 'nature' || item.category === 'prop' || item.category === 'toy'
  );

  return (
    <div
      className="fixed inset-x-0 bottom-20 z-40 mx-auto max-w-4xl px-3 sm:px-4"
      role="dialog"
      aria-label="Modo Decoração"
    >
      <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl p-3 sm:p-4 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#9E7BFF] shrink-0" />
            <h3 className="font-display font-bold text-base sm:text-lg text-[#3B2E3E]">
              Decorar Ambiente
            </h3>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'moveis', label: 'Móveis' },
                { id: 'natureza', label: 'Plantas & Objetos' },
                { id: 'parede', label: 'Parede' },
                { id: 'piso', label: 'Piso' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setTab(t.id);
                }}
                className={`px-3 py-1.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  tab === t.id
                    ? 'bg-[#9E7BFF] text-white border-2 border-[#3B2E3E]'
                    : 'bg-[#F1EAFF] text-[#3B2E3E]'
                }`}
              >
                {t.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                onResetRoom();
              }}
              aria-label="Restaurar cômodo"
              title="Restaurar cômodo atual"
              className="toy-btn ml-1 px-2.5 py-1.5 rounded-2xl bg-[#FFF1DC] border-2 border-[#3B2E3E] text-[#3B2E3E] font-bold text-xs flex items-center gap-1 cursor-pointer shrink-0 min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cômodo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                onResetEnvironment();
              }}
              aria-label="Resetar ambiente inteiro"
              title="Recomeçar ambiente inteiro"
              className="toy-btn px-2.5 py-1.5 rounded-2xl bg-[#FFE6EB] border-2 border-[#3B2E3E] text-[#B82438] font-extrabold text-xs flex items-center gap-1 cursor-pointer shrink-0 min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resetar Tudo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                onClose();
              }}
              aria-label="Concluir decoração"
              className="toy-btn ml-1 px-3 py-1.5 rounded-2xl bg-[#4CD1A2] border-2 border-[#3B2E3E] text-[#3B2E3E] font-extrabold text-xs sm:text-sm flex items-center gap-1 cursor-pointer shrink-0 min-h-[38px]"
            >
              <Check className="w-4 h-4" />
              <span>Brincar</span>
            </button>
          </div>
        </div>

        {tab === 'moveis' && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 max-h-36 overflow-y-auto pr-1">
            {furnitureList.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  onSpawnFurniture(item.id);
                }}
                className="toy-btn flex flex-col items-center p-2 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 hover:border-[#3B2E3E] text-center cursor-pointer"
              >
                <CatalogItemThumb
                  catalogId={item.id}
                  colorPrimary={item.colorPrimary}
                  colorSecondary={item.colorSecondary}
                />
                <span className="text-[11px] sm:text-xs font-extrabold text-[#3B2E3E] mt-1 leading-tight">
                  {item.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {tab === 'natureza' && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 max-h-36 overflow-y-auto pr-1">
            {natureAndPropsList.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  onSpawnFurniture(item.id);
                }}
                className="toy-btn flex flex-col items-center p-2 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 hover:border-[#3B2E3E] text-center cursor-pointer"
              >
                <CatalogItemThumb
                  catalogId={item.id}
                  colorPrimary={item.colorPrimary}
                  colorSecondary={item.colorSecondary}
                />
                <span className="text-[11px] sm:text-xs font-extrabold text-[#3B2E3E] mt-1 leading-tight">
                  {item.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {tab === 'parede' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-44 overflow-y-auto pr-1">
            {WALLPAPER_OPTIONS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  onChangeCustomization({ ...currentCustomization, wallpaperId: w.id });
                }}
                className={`flex items-center gap-3 p-3 rounded-2xl border-3 cursor-pointer ${
                  currentCustomization.wallpaperId === w.id
                    ? 'border-[#3B2E3E] bg-[#FFF1DC]'
                    : 'border-[#3B2E3E]/20 bg-white'
                }`}
              >
                <span
                  className="w-8 h-8 rounded-xl border-2 border-[#3B2E3E] shrink-0"
                  style={{ backgroundColor: w.wallColor }}
                />
                <span className="text-sm font-bold text-[#3B2E3E] text-left">{w.name}</span>
              </button>
            ))}
          </div>
        )}

        {tab === 'piso' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-44 overflow-y-auto pr-1">
            {FLOOR_OPTIONS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  onChangeCustomization({ ...currentCustomization, floorId: f.id });
                }}
                className={`flex items-center gap-3 p-3 rounded-2xl border-3 cursor-pointer ${
                  currentCustomization.floorId === f.id
                    ? 'border-[#3B2E3E] bg-[#FFF1DC]'
                    : 'border-[#3B2E3E]/20 bg-white'
                }`}
              >
                <span
                  className="w-8 h-8 rounded-xl border-2 border-[#3B2E3E] shrink-0"
                  style={{ backgroundColor: f.floorColor }}
                />
                <span className="text-sm font-bold text-[#3B2E3E] text-left">{f.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
