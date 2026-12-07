import React, { useEffect } from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { CharacterConfig } from '../types/game';
import { CharacterPreview } from './CharacterPreview';
import { LuluLogoEmblem } from './SvgIllustrations';

interface TitleScreenProps {
  characters: CharacterConfig[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  characters,
  soundEnabled,
  onToggleSound,
  onStart,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStart]);

  const lulu = characters[0];
  const bento = characters[1];
  const maya = characters[2];

  return (
    <main className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#BCE8FF] via-[#E5F6FF] to-[#FFF5DF] flex flex-col items-center justify-between p-6">
      {/* Ambient Animated Clouds */}
      <div className="pointer-events-none absolute top-10 left-12 w-36 h-14 rounded-full bg-white/90 shadow-sm animate-drift-cloud" />
      <div className="pointer-events-none absolute top-20 right-16 w-44 h-16 rounded-full bg-white/85 shadow-sm animate-drift-cloud" />

      {/* Rolling Pastel Hills */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-[65vw] h-72 rounded-[100%] bg-[#96DE7C] border-t-4 border-[#3B2E3E]/15" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 w-[68vw] h-80 rounded-[100%] bg-[#7BCB5E] border-t-4 border-[#3B2E3E]/15" />

      {/* Top Sound Button */}
      <div className="relative z-10 w-full flex justify-end">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
          className="toy-btn w-12 h-12 rounded-2xl bg-white border-3 border-[#3B2E3E] flex items-center justify-center text-[#3B2E3E] cursor-pointer"
        >
          {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6 text-[#FF6B7A]" />}
        </button>
      </div>

      {/* Center Stage: Title Emblem + Character Cast + Primary CTA */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl w-full text-center">
        <div className="animate-float-slow w-full max-w-[380px]">
          <LuluLogoEmblem className="w-full h-auto drop-shadow-md" />
        </div>

        <div className="flex items-end justify-center gap-4 sm:gap-8 pt-2">
          {bento && (
            <div className="hidden sm:block transform -rotate-3">
              <CharacterPreview character={bento} size={108} />
            </div>
          )}
          {lulu && (
            <div className="transform scale-105">
              <CharacterPreview character={lulu} size={126} />
            </div>
          )}
          {maya && (
            <div className="hidden sm:block transform rotate-3">
              <CharacterPreview character={maya} size={108} />
            </div>
          )}
        </div>

        <button
          type="button"
          data-start="true"
          onClick={onStart}
          className="toy-btn inline-flex items-center gap-3 px-12 py-4 rounded-full bg-[#FF6B7A] hover:bg-[#FF5566] text-white border-4 border-[#3B2E3E] text-2xl font-display font-bold tracking-wide cursor-pointer whitespace-nowrap"
        >
          <Play className="w-7 h-7 fill-white" />
          <span>Jogar Agora</span>
        </button>
      </div>

      {/* Clean single-line control hint */}
      <p className="relative z-10 text-sm font-bold text-[#3B2E3E]/80 bg-white/80 px-5 py-2 rounded-full">
        Arraste personagens · Explore os cômodos · Crie suas histórias
      </p>
    </main>
  );
};
