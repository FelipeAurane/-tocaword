import React, { useState } from 'react';
import {
  Bell,
  CalendarHeart,
  Camera,
  FolderOpen,
  Heart,
  Sparkles,
  UserCog,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { TOWN_LOCATIONS } from '../data/environments';
import { LocationDefinition, LocationId } from '../types/game';
import { TownBuildingIllustration } from './SvgIllustrations';
import { soundEngine } from '../audio/soundEngine';

interface TownMapProps {
  unlockedLocations: LocationId[];
  stickers: LocationId[];
  soundEnabled: boolean;
  photoCount: number;
  onToggleSound: () => void;
  onEnterLocation: (locationId: LocationId) => void;
  onCollectSticker: (locationId: LocationId) => void;
  onOpenCharacterCreator: () => void;
  onOpenFamilies: () => void;
  onOpenStoriesEvents: () => void;
  onOpenAlbum: () => void;
  onOpenAssetLibrary: () => void;
}

export const TownMap: React.FC<TownMapProps> = ({
  stickers,
  soundEnabled,
  photoCount,
  onToggleSound,
  onEnterLocation,
  onCollectSticker,
  onOpenCharacterCreator,
  onOpenFamilies,
  onOpenStoriesEvents,
  onOpenAlbum,
  onOpenAssetLibrary,
}) => {
  const [previewLocation, setPreviewLocation] = useState<LocationDefinition | null>(null);
  const [transitioningId, setTransitioningId] = useState<LocationId | null>(null);

  const handleSelectLocation = (loc: LocationDefinition) => {
    soundEngine.playPop();
    if (loc.playable) {
      setTransitioningId(loc.id);
      setTimeout(() => {
        onEnterLocation(loc.id);
        setTransitioningId(null);
      }, 280);
    } else {
      setPreviewLocation(loc);
    }
  };

  return (
    <div className="relative w-full h-full bg-[#C9EEFF] overflow-hidden flex flex-col">
      {/* Top Kid-Friendly Map Header */}
      <header className="relative z-20 flex items-center justify-between gap-2 px-3 sm:px-6 py-2.5 bg-[#FFFDF7] border-b-4 border-[#3B2E3E]/15 shrink-0">
        <div className="min-w-0 flex items-center gap-2">
          <h1 className="text-xl sm:text-3xl font-display font-bold text-[#FF6B7A] tracking-tight truncate">
            Mapa da Cidade
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onOpenCharacterCreator();
            }}
            aria-label="Personagens"
            className="toy-btn flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:px-3.5 sm:py-2 rounded-2xl bg-[#FFB830] text-[#3B2E3E] border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <UserCog className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Personagens</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onOpenFamilies();
            }}
            aria-label="Famílias e Amigos"
            className="toy-btn flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:px-3.5 sm:py-2 rounded-2xl bg-[#FFE6EB] text-[#3B2E3E] border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <Heart className="w-5 h-5 text-[#FF6B7A] shrink-0" />
            <span className="hidden md:inline">Famílias</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onOpenStoriesEvents();
            }}
            aria-label="Eventos e Histórias"
            className="toy-btn flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:px-3.5 sm:py-2 rounded-2xl bg-[#E7F6FF] text-[#3B2E3E] border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <CalendarHeart className="w-5 h-5 text-[#54B8FF] shrink-0" />
            <span className="hidden md:inline">Eventos</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onOpenAlbum();
            }}
            aria-label={`Álbuns de Fotos (${photoCount})`}
            className="toy-btn flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:px-3.5 sm:py-2 rounded-2xl bg-[#9E7BFF] text-white border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <Camera className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Álbuns ({photoCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onOpenAssetLibrary();
            }}
            aria-label="Biblioteca de Recursos"
            className="toy-btn flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:px-3 sm:py-2 rounded-2xl bg-[#4CD1A2] text-[#3B2E3E] border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <FolderOpen className="w-5 h-5 shrink-0" />
            <span className="hidden lg:inline">Asset Library</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Silenciar som' : 'Ativar som'}
            className="toy-btn w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white border-3 border-[#3B2E3E] flex items-center justify-center text-[#3B2E3E] cursor-pointer shrink-0"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-[#FF6B7A]" />}
          </button>
        </div>
      </header>

      {/* Illustrated Interactive Map Canvas */}
      <main className="relative flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-gradient-to-b from-[#BEE9FF] via-[#DDF6D5] to-[#A6E289]">
        {/* Decorative Roads SVG */}
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
          aria-hidden="true"
        >
          <path
            d="M 100 260 Q 450 200 620 240 T 1100 270"
            fill="none"
            stroke="#F6E5C3"
            strokeWidth="52"
            strokeLinecap="round"
          />
          <path
            d="M 180 510 Q 520 440 760 510 T 1060 470"
            fill="none"
            stroke="#F6E5C3"
            strokeWidth="44"
            strokeLinecap="round"
          />
          <path
            d="M 600 120 L 600 620"
            fill="none"
            stroke="#F6E5C3"
            strokeWidth="42"
            strokeLinecap="round"
          />
          {/* Cozy blue river at bottom-right */}
          <path
            d="M 880 680 Q 980 560 1180 590"
            fill="none"
            stroke="#6ED3FF"
            strokeWidth="72"
            strokeLinecap="round"
          />
        </svg>

        {/* Responsive Map Grid of 10 Illustrated Locations */}
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-5">
          {/* Featured Playable Neighborhood Strip (6 playable locations) */}
          <section aria-label="Locais para explorar agora">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {TOWN_LOCATIONS.filter((l) => l.playable).map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleSelectLocation(loc)}
                  className={`toy-btn group relative flex flex-col items-center justify-between p-4 sm:p-5 rounded-3xl bg-[#FFFDF7] border-4 border-[#3B2E3E] text-center cursor-pointer transition-transform ${
                    transitioningId === loc.id ? 'scale-105 opacity-75' : ''
                  }`}
                >
                  <div className="w-full flex justify-between items-center text-xs font-extrabold text-[#6F5E73] mb-1">
                    <span>{loc.rooms.length} áreas</span>
                    <span style={{ color: loc.themeColor }}>Explorar agora</span>
                  </div>

                  <div className="my-2 transform group-hover:scale-105 transition-transform">
                    <TownBuildingIllustration locationId={loc.id} color={loc.themeColor} size={116} />
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-display font-bold text-[#3B2E3E]">{loc.name}</h2>
                    <p className="text-xs sm:text-sm font-semibold text-[#6F5E73] mt-0.5">{loc.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Neighboring Town Buildings (4 upcoming locations with interactive postcard preview) */}
          <section aria-label="Outros locais da cidade">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TOWN_LOCATIONS.filter((l) => !l.playable).map((loc) => {
                const hasSticker = stickers.includes(loc.id);
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    className="toy-btn flex flex-col items-center justify-between p-3 rounded-3xl bg-[#FFFDF7]/95 border-3 border-[#3B2E3E] text-center cursor-pointer"
                  >
                    <TownBuildingIllustration locationId={loc.id} color={loc.themeColor} size={76} />
                    <div className="mt-1">
                      <div className="text-sm font-display font-bold text-[#3B2E3E] leading-tight">
                        {loc.name}
                      </div>
                      <div className="text-[11px] font-bold text-[#6F5E73] mt-0.5">
                        {hasSticker ? 'Adesivo OK' : 'Em breve'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Interactive Postcard Modal for Upcoming Buildings */}
      {previewLocation && (
        <div
          className="fixed inset-0 z-50 bg-[#3B2E3E]/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="postcard-title"
        >
          <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl max-w-md w-full p-6 text-center shadow-2xl relative">
            <button
              type="button"
              onClick={() => setPreviewLocation(null)}
              aria-label="Fechar cartão postal"
              className="toy-btn absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FFE6EB] border-3 border-[#3B2E3E] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center my-2">
              <TownBuildingIllustration
                locationId={previewLocation.id}
                color={previewLocation.themeColor}
                size={140}
              />
            </div>

            <h2 id="postcard-title" className="text-2xl font-display font-bold text-[#3B2E3E] mt-2">
              {previewLocation.name}
            </h2>
            <p className="text-base font-semibold text-[#6F5E73] mt-1">
              {previewLocation.subtitle}
            </p>

            <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playCookSuccess();
                  onCollectSticker(previewLocation.id);
                }}
                className="toy-btn flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFB830] text-[#3B2E3E] border-3 border-[#3B2E3E] font-bold cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                <span>
                  {stickers.includes(previewLocation.id)
                    ? 'Tocar Campainha'
                    : 'Pegar Adesivo!'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreviewLocation(null);
                  onEnterLocation('home');
                }}
                className="toy-btn flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#4CD1A2] text-[#3B2E3E] border-3 border-[#3B2E3E] font-bold cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>Ir para Minha Casa</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
