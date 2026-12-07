import React, { useState } from 'react';
import { BookOpen, CalendarHeart, Play, Sparkles, Sun, Trash2, X } from 'lucide-react';
import {
  CharacterConfig,
  EventType,
  LocationId,
  OrganizedEvent,
  StoryScene,
} from '../types/game';
import { TOWN_LOCATIONS } from '../data/environments';
import { EVENT_TEMPLATES } from '../systems/EventSystem';
import { DAILY_MOMENT_PRESETS } from '../systems/StorySystem';
import { CharacterPreview } from './CharacterPreview';
import { soundEngine } from '../audio/soundEngine';

interface StoryEventModalProps {
  characters: CharacterConfig[];
  events: OrganizedEvent[];
  stories: StoryScene[];
  activeLocationId: LocationId;
  activeRoomId: string;
  onOrganizeEvent: (params: {
    type: EventType;
    title: string;
    locationId: LocationId;
    roomId: string;
    guestIds: string[];
  }) => void;
  onDeleteEvent: (id: string) => void;
  onCreateStory: (params: {
    title: string;
    locationId: LocationId;
    roomId: string;
    characterIds: string[];
    situationNote: string;
  }) => void;
  onPlayStory: (story: StoryScene) => void;
  onDeleteStory: (id: string) => void;
  onJumpToMoment: (locId: LocationId, roomId: string, note: string) => void;
  onClose: () => void;
}

export const StoryEventModal: React.FC<StoryEventModalProps> = ({
  characters,
  events,
  stories,
  activeLocationId,
  activeRoomId,
  onOrganizeEvent,
  onDeleteEvent,
  onCreateStory,
  onPlayStory,
  onDeleteStory,
  onJumpToMoment,
  onClose,
}) => {
  const [tab, setTab] = useState<'eventos' | 'historias' | 'rotina'>('eventos');
  const playableLocations = TOWN_LOCATIONS.filter((l) => l.playable);

  // Event builder state
  const [selectedEventType, setSelectedEventType] = useState<EventType>('birthday');
  const [eventTitle, setEventTitle] = useState('');
  const [eventLocRoom, setEventLocRoom] = useState(`${activeLocationId}:${activeRoomId}`);
  const [selectedGuests, setSelectedGuests] = useState<string[]>(
    characters.slice(0, 3).map((c) => c.id)
  );

  // Story builder state
  const [storyTitle, setStoryTitle] = useState('');
  const [storyNote, setStoryNote] = useState('');
  const [storyLocRoom, setStoryLocRoom] = useState(`${activeLocationId}:${activeRoomId}`);
  const [storyCast, setStoryCast] = useState<string[]>(
    characters.slice(0, 3).map((c) => c.id)
  );

  const toggleId = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3B2E3E]/50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-event-title"
    >
      <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        <header className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#FFF1DC] border-b-3 border-[#3B2E3E]/15 shrink-0">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-[#FFB830]" />
            <h2 id="story-event-title" className="text-xl sm:text-2xl font-display font-bold text-[#3B2E3E]">
              Eventos, Histórias & Vida Cotidiana
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onClose();
            }}
            aria-label="Fechar eventos e histórias"
            className="toy-btn w-10 h-10 rounded-full bg-white border-3 border-[#3B2E3E] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <nav className="flex items-center gap-2 px-4 sm:px-6 py-2.5 bg-[#FFF8EE] border-b-2 border-[#3B2E3E]/10 overflow-x-auto shrink-0">
          {(
            [
              { id: 'eventos', label: 'Eventos Especiais', icon: CalendarHeart },
              { id: 'historias', label: `Histórias Livres (${stories.length})`, icon: BookOpen },
              { id: 'rotina', label: 'Vida Cotidiana', icon: Sun },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setTab(t.id);
                }}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-extrabold text-sm whitespace-nowrap shrink-0 cursor-pointer border-2 min-h-[42px] ${
                  tab === t.id
                    ? 'bg-[#FFB830] text-[#3B2E3E] border-[#3B2E3E]'
                    : 'bg-white text-[#3B2E3E] border-[#3B2E3E]/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {tab === 'eventos' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {EVENT_TEMPLATES.map((tpl) => {
                  const active = selectedEventType === tpl.type;
                  return (
                    <button
                      key={tpl.type}
                      type="button"
                      onClick={() => {
                        soundEngine.playPop();
                        setSelectedEventType(tpl.type);
                        setEventLocRoom(`${tpl.defaultLocationId}:${tpl.defaultRoomId}`);
                      }}
                      className={`p-3 rounded-2xl border-3 text-left cursor-pointer transition-transform ${
                        active
                          ? 'bg-[#FFF4E0] border-[#3B2E3E] scale-[1.02]'
                          : 'bg-white border-[#3B2E3E]/20'
                      }`}
                    >
                      <div className="font-display font-bold text-sm sm:text-base" style={{ color: tpl.color }}>
                        {tpl.name}
                      </div>
                      <div className="text-[11px] font-bold text-[#6F5E73] mt-0.5 leading-snug">
                        {tpl.description}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FFF4E0] border-3 border-[#3B2E3E]/20 rounded-2xl p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                      Nome do evento
                    </label>
                    <input
                      type="text"
                      aria-label="Nome do evento"
                      placeholder="Ex: Festa da Lulu"
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      maxLength={36}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                      Onde vai acontecer?
                    </label>
                    <select
                      aria-label="Local do evento"
                      value={eventLocRoom}
                      onChange={(e) => setEventLocRoom(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                    >
                      {playableLocations.map((l) =>
                        l.rooms.map((r) => (
                          <option key={`${l.id}:${r.id}`} value={`${l.id}:${r.id}`}>
                            {l.name} — {r.name}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-extrabold text-[#6F5E73] mb-1.5">
                    Personagens convidados (você controla todos no cenário!):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {characters.map((c) => {
                      const active = selectedGuests.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleId(selectedGuests, setSelectedGuests, c.id)}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer ${
                            active ? 'bg-[#E9FFF6] border-[#4CD1A2]' : 'bg-white border-[#3B2E3E]/20'
                          }`}
                        >
                          <CharacterPreview character={c} size={28} autoBlink={false} />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const [locId, roomId] = eventLocRoom.split(':');
                    soundEngine.playCookSuccess();
                    onOrganizeEvent({
                      type: selectedEventType,
                      title: eventTitle,
                      locationId: locId as LocationId,
                      roomId,
                      guestIds: selectedGuests,
                    });
                    setEventTitle('');
                    onClose();
                  }}
                  className="toy-btn w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#FF6B7A] text-white border-3 border-[#3B2E3E] font-display font-bold text-base cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Montar Evento no Cenário!</span>
                </button>
              </div>

              {events.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-extrabold text-[#6F5E73]">Eventos organizados</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {events.map((evt) => (
                      <div
                        key={evt.id}
                        className="flex items-center justify-between p-3 rounded-2xl bg-white border-2 border-[#3B2E3E]/25"
                      >
                        <div>
                          <div className="font-extrabold text-sm text-[#3B2E3E]">{evt.title}</div>
                          <div className="text-xs font-bold text-[#6F5E73]">
                            {evt.guestIds.length} convidados
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteEvent(evt.id)}
                          aria-label={`Remover evento ${evt.title}`}
                          className="w-8 h-8 rounded-xl bg-[#FFE6EB] text-[#B82438] flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {tab === 'historias' && (
            <>
              <div className="bg-[#F1EAFF] border-3 border-[#3B2E3E]/20 rounded-2xl p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                      Título da história
                    </label>
                    <input
                      type="text"
                      aria-label="Título da história"
                      placeholder="Ex: Aventura na Praia"
                      value={storyTitle}
                      onChange={(e) => setStoryTitle(e.target.value)}
                      maxLength={36}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                      Cenário escolhido
                    </label>
                    <select
                      aria-label="Cenário da história"
                      value={storyLocRoom}
                      onChange={(e) => setStoryLocRoom(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                    >
                      {playableLocations.map((l) =>
                        l.rooms.map((r) => (
                          <option key={`${l.id}:${r.id}`} value={`${l.id}:${r.id}`}>
                            {l.name} — {r.name}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                    Situação inicial (opcional — brinque como quiser!)
                  </label>
                  <input
                    type="text"
                    aria-label="Situação da história"
                    placeholder="Ex: Todos se encontram para tomar suco e fazer castelos"
                    value={storyNote}
                    onChange={(e) => setStoryNote(e.target.value)}
                    maxLength={80}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {characters.map((c) => {
                    const active = storyCast.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleId(storyCast, setStoryCast, c.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer ${
                          active ? 'bg-[#E9FFF6] border-[#4CD1A2]' : 'bg-white border-[#3B2E3E]/20'
                        }`}
                      >
                        <CharacterPreview character={c} size={28} autoBlink={false} />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const [locId, roomId] = storyLocRoom.split(':');
                    soundEngine.playCookSuccess();
                    onCreateStory({
                      title: storyTitle || `História ${stories.length + 1}`,
                      locationId: locId as LocationId,
                      roomId,
                      characterIds: storyCast,
                      situationNote: storyNote,
                    });
                    setStoryTitle('');
                    setStoryNote('');
                    onClose();
                  }}
                  className="toy-btn flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#9E7BFF] text-white border-3 border-[#3B2E3E] font-display font-bold text-base cursor-pointer"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Salvar & Brincar História!</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {stories.map((story) => (
                  <div
                    key={story.id}
                    className="bg-white border-3 border-[#3B2E3E] rounded-2xl p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="font-display font-bold text-base text-[#3B2E3E]">{story.title}</div>
                      <div className="text-xs font-bold text-[#6F5E73] mt-0.5">{story.situationNote}</div>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playPop();
                          onPlayStory(story);
                          onClose();
                        }}
                        className="toy-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#4CD1A2] text-[#3B2E3E] border-2 border-[#3B2E3E] text-xs font-extrabold cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Abrir Cena</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteStory(story.id)}
                        aria-label={`Apagar história ${story.title}`}
                        className="w-8 h-8 rounded-xl bg-[#FFE6EB] text-[#B82438] flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'rotina' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {DAILY_MOMENT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playPop();
                    onJumpToMoment(preset.locationId, preset.roomId, preset.note);
                    onClose();
                  }}
                  className="toy-btn p-4 rounded-2xl bg-white border-3 border-[#3B2E3E] text-left cursor-pointer flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="font-display font-bold text-base text-[#3B2E3E]">
                      {preset.label}
                    </div>
                    <div className="text-xs font-semibold text-[#6F5E73] mt-1">
                      {preset.note}
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#54B8FF]">Ir para cena →</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
