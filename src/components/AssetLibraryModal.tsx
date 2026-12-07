import React, { useState } from 'react';
import { PackagePlus, Search, X } from 'lucide-react';
import { AssetCategory, AssetMetadata, ExternalAssetPack } from '../types/game';
import { CORE_ASSET_LIBRARY, SAMPLE_KENNEY_CC0_PACK } from '../data/assetLibrary';
import { filterAssets } from '../logic/gameRules';
import { soundEngine } from '../audio/soundEngine';

const CATEGORIES: (AssetCategory | 'All')[] = [
  'All',
  'Characters',
  'Animals',
  'Clothing',
  'Furniture',
  'Food',
  'Decorations',
  'Nature',
  'Interactive',
  'Props',
  'Buildings',
  'Environments',
  'Rooms',
  'Animations',
  'Interface',
  'Sounds',
];

interface AssetLibraryModalProps {
  importedPacks: ExternalAssetPack[];
  onImportPack: (pack: ExternalAssetPack) => void;
  onClose: () => void;
}

export const AssetLibraryModal: React.FC<AssetLibraryModalProps> = ({
  importedPacks,
  onImportPack,
  onClose,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  const allAssets: AssetMetadata[] = [
    ...CORE_ASSET_LIBRARY,
    ...importedPacks.flatMap((pack) => pack.assets),
  ];

  const filtered = filterAssets(allAssets, selectedCategory, query);
  const kenneyImported = importedPacks.some((p) => p.packId === SAMPLE_KENNEY_CC0_PACK.packId);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3B2E3E]/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-lib-title"
    >
      <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#E1FBF0] border-b-3 border-[#3B2E3E]/15">
          <div>
            <h2 id="asset-lib-title" className="text-2xl font-display font-bold text-[#3B2E3E]">
              ASSET LIBRARY
            </h2>
            <p className="text-xs font-bold text-[#6F5E73]">
              Catálogo organizado com identificação, categoria, tamanho, origem e licença (CC0 / Original)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Asset Library"
            className="toy-btn w-10 h-10 rounded-full bg-white border-3 border-[#3B2E3E] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search + Kenney CC0 Pack Importer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-[#FFF7EB] border-b border-[#3B2E3E]/10">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#6F5E73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Buscar recurso"
              placeholder="Buscar recurso por nome, ID ou origem..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-2xl border-2 border-[#3B2E3E]/25 bg-white text-sm font-bold text-[#3B2E3E]"
            />
          </div>

          <button
            type="button"
            disabled={kenneyImported}
            onClick={() => {
              soundEngine.playCookSuccess();
              onImportPack(SAMPLE_KENNEY_CC0_PACK);
            }}
            className={`toy-btn flex items-center gap-2 px-4 py-2 rounded-2xl border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer ${
              kenneyImported
                ? 'bg-[#D6F3F0] text-[#3B2E3E]/60 cursor-default'
                : 'bg-[#4CD1A2] text-[#3B2E3E]'
            }`}
          >
            <PackagePlus className="w-4 h-4" />
            <span>{kenneyImported ? 'Pacote Kenney CC0 Integrado' : 'Integrar Pacote Kenney (CC0)'}</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 px-5 py-2.5 overflow-x-auto border-b border-[#3B2E3E]/10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#3B2E3E] text-white'
                  : 'bg-[#FFF1DC] text-[#3B2E3E] hover:bg-[#FFE3BA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asset Grid */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((asset) => (
            <div
              key={asset.id}
              className="p-3.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/20 flex flex-col justify-between gap-1.5"
            >
              <div>
                <div className="text-sm font-extrabold text-[#3B2E3E]">{asset.name}</div>
                <div className="text-xs font-mono text-[#6F5E73]">{asset.id}</div>
              </div>
              <div className="text-xs font-bold text-[#6F5E73] pt-1 border-t border-[#3B2E3E]/10">
                {asset.category} · {asset.size} · {asset.origin} · {asset.license}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
