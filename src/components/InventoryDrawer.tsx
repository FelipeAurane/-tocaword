import React, { useState } from 'react';
import { X, Utensils, Pencil, Plus } from 'lucide-react';
import { CATALOG_ITEMS, RECIPES } from '../data/catalogItems';
import { CharacterConfig, CharacterInstance, LocationId } from '../types/game';
import { CharacterPreview } from './CharacterPreview';
import { CatalogItemThumb } from './SvgIllustrations';
import { soundEngine } from '../audio/soundEngine';

interface InventoryDrawerProps {
  characters: CharacterConfig[];
  characterInstances: CharacterInstance[];
  activeLocationId: LocationId;
  activeRoomId: string;
  onSpawnItem: (catalogId: string) => void;
  onBringCharacterToRoom: (characterId: string) => void;
  onEditCharacter: (characterId?: string) => void;
  onClose: () => void;
}

type FilterCat = 'all' | 'characters' | 'ingredient' | 'food' | 'toy' | 'prop' | 'animal';

export const InventoryDrawer: React.FC<InventoryDrawerProps> = ({
  characters,
  characterInstances,
  activeLocationId,
  activeRoomId,
  onSpawnItem,
  onBringCharacterToRoom,
  onEditCharacter,
  onClose,
}) => {
  const [filter, setFilter] = useState<FilterCat>('all');

  const items = CATALOG_ITEMS.filter((item) => {
    if (filter === 'all') {
      return ['ingredient', 'food', 'toy', 'prop', 'nature', 'animal', 'decoration'].includes(
        item.category
      );
    }
    if (filter === 'characters') return false;
    if (filter === 'prop') {
      return (
        item.category === 'prop' ||
        item.category === 'nature' ||
        item.category === 'decoration'
      );
    }
    return item.category === filter;
  });

  return (
    <div
      className="fixed inset-x-0 bottom-20 z-40 mx-auto max-w-4xl px-4"
      role="dialog"
      aria-label="Mochila de Objetos e Personagens"
    >
      <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl p-4 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'all', label: 'Tudo' },
                { id: 'characters', label: `Personagens (${characters.length})` },
                { id: 'ingredient', label: 'Ingredientes' },
                { id: 'food', label: 'Comidas' },
                { id: 'toy', label: 'Brinquedos' },
                { id: 'prop', label: 'Objetos' },
                { id: 'animal', label: 'Bichinhos' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setFilter(tab.id);
                }}
                className={`px-3.5 py-2 rounded-2xl font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  filter === tab.id
                    ? 'bg-[#FFB830] text-[#3B2E3E] border-2 border-[#3B2E3E]'
                    : 'bg-[#FFF1DC] text-[#3B2E3E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar inventário"
            className="toy-btn w-10 h-10 rounded-full bg-[#FFE6EB] border-2 border-[#3B2E3E] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {filter === 'characters' ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-56 overflow-y-auto pr-1">
            {characters.map((char) => {
              const inHere = characterInstances.some(
                (i) =>
                  i.characterId === char.id &&
                  i.locationId === activeLocationId &&
                  i.roomId === activeRoomId
              );
              return (
                <div
                  key={char.id}
                  className={`flex flex-col items-center p-2.5 rounded-2xl border-2 text-center ${
                    inHere
                      ? 'bg-[#E9FFF6] border-[#4CD1A2]'
                      : 'bg-white border-[#3B2E3E]/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPickup();
                      onBringCharacterToRoom(char.id);
                    }}
                    className="flex flex-col items-center w-full cursor-pointer"
                  >
                    <CharacterPreview character={char} size={56} autoBlink={false} />
                    <span className="text-xs font-extrabold text-[#3B2E3E] mt-1 leading-tight truncate max-w-full">
                      {char.name}
                    </span>
                    <span className="text-[10px] font-bold text-[#6F5E73] mt-0.5">
                      {inHere ? 'Nesta sala' : 'Colocar aqui'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      onEditCharacter(char.id);
                    }}
                    aria-label={`Editar ${char.name}`}
                    className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#F3EDFF] hover:bg-[#E7DBFF] text-[#3B2E3E] text-[11px] font-bold cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                onEditCharacter();
              }}
              className="toy-btn flex flex-col items-center justify-center p-3 rounded-2xl bg-[#FFF1DC] border-2 border-dashed border-[#3B2E3E]/40 text-[#3B2E3E] cursor-pointer min-h-[124px]"
            >
              <Plus className="w-7 h-7 text-[#FF6B7A] mb-1" />
              <span className="text-xs font-extrabold leading-tight">Criar Novo</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 max-h-52 overflow-y-auto pr-1">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playPickup();
                  onSpawnItem(item.id);
                }}
                className="toy-btn flex flex-col items-center p-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 hover:border-[#3B2E3E] text-center cursor-pointer"
              >
                <CatalogItemThumb
                  catalogId={item.id}
                  colorPrimary={item.colorPrimary}
                  colorSecondary={item.colorSecondary}
                />
                <span className="text-xs font-extrabold text-[#3B2E3E] mt-1 leading-tight">
                  {item.name}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 pt-2.5 border-t border-[#3B2E3E]/10 flex items-center gap-2 text-xs font-bold text-[#6F5E73] overflow-x-auto">
          <Utensils className="w-4 h-4 text-[#FF6B7A] shrink-0" />
          <span className="whitespace-nowrap">
            {filter === 'characters'
              ? 'Toque em um personagem para colocá-lo neste ambiente ou clique em Editar.'
              : `Receitas no Fogão/Forno: ${RECIPES.slice(0, 3)
                  .map((r) => r.name)
                  .join(' · ')}`}
          </span>
        </div>
      </div>
    </div>
  );
};
