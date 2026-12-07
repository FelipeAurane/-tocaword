import React, { useState } from 'react';
import { Home, Heart, Plus, Trash2, Users, X, UserPlus } from 'lucide-react';
import {
  CharacterConfig,
  CharacterRelationship,
  FamilyGroup,
  FriendGroup,
  LocationId,
  RelationType,
} from '../types/game';
import { TOWN_LOCATIONS } from '../data/environments';
import { FAMILY_COLORS } from '../systems/FamilySystem';
import { RELATION_LABELS, RELATION_OPTIONS } from '../systems/RelationshipSystem';
import { CharacterPreview } from './CharacterPreview';
import { soundEngine } from '../audio/soundEngine';

interface FamilyManagerModalProps {
  characters: CharacterConfig[];
  families: FamilyGroup[];
  friendGroups: FriendGroup[];
  relationships: CharacterRelationship[];
  onCreateFamily: (params: {
    name: string;
    residenceLocationId: LocationId;
    residenceRoomId: string;
    memberIds: string[];
  }) => void;
  onRenameFamily: (familyId: string, name: string) => void;
  onSetFamilyResidence: (familyId: string, locId: LocationId, roomId: string) => void;
  onToggleFamilyMember: (familyId: string, charId: string) => void;
  onDeleteFamily: (familyId: string) => void;
  onCreateFriendGroup: (name: string, memberIds: string[]) => void;
  onToggleFriendMember: (groupId: string, charId: string) => void;
  onDeleteFriendGroup: (groupId: string) => void;
  onSetRelationship: (charA: string, charB: string, label: RelationType) => void;
  onRemoveRelationship: (relId: string) => void;
  onBringGroupToScene?: (memberIds: string[], targetLocId?: LocationId, targetRoomId?: string) => void;
  onClose: () => void;
}

export const FamilyManagerModal: React.FC<FamilyManagerModalProps> = ({
  characters,
  families,
  friendGroups,
  relationships,
  onCreateFamily,
  onRenameFamily,
  onSetFamilyResidence,
  onToggleFamilyMember,
  onDeleteFamily,
  onCreateFriendGroup,
  onToggleFriendMember,
  onDeleteFriendGroup,
  onSetRelationship,
  onRemoveRelationship,
  onBringGroupToScene,
  onClose,
}) => {
  const [tab, setTab] = useState<'familias' | 'amigos' | 'relacoes'>('familias');
  const [newFamilyName, setNewFamilyName] = useState('');
  const [newResidenceLoc, setNewResidenceLoc] = useState<LocationId>('home');
  const [newGroupName, setNewGroupName] = useState('');
  const [relCharA, setRelCharA] = useState<string>(characters[0]?.id || '');
  const [relCharB, setRelCharB] = useState<string>(characters[1]?.id || characters[0]?.id || '');
  const [relLabel, setRelLabel] = useState<RelationType>('MelhorAmigo');
  const [editingFamilyId, setEditingFamilyId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  const playableLocations = TOWN_LOCATIONS.filter((l) => l.playable);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3B2E3E]/50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="families-modal-title"
    >
      <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        <header className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#FFE8EC] border-b-3 border-[#3B2E3E]/15 shrink-0">
          <div className="flex items-center gap-2.5">
            <Users className="w-6 h-6 text-[#FF6B7A]" />
            <h2 id="families-modal-title" className="text-xl sm:text-2xl font-display font-bold text-[#3B2E3E]">
              Famílias, Amigos & Relações
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              onClose();
            }}
            aria-label="Fechar famílias"
            className="toy-btn w-10 h-10 rounded-full bg-white border-3 border-[#3B2E3E] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Sub-navigation Tabs */}
        <nav className="flex items-center gap-2 px-4 sm:px-6 py-2.5 bg-[#FFF6EA] border-b-2 border-[#3B2E3E]/10 overflow-x-auto shrink-0">
          {(
            [
              { id: 'familias', label: `Famílias (${families.length})` },
              { id: 'amigos', label: `Grupos de Amigos (${friendGroups.length})` },
              { id: 'relacoes', label: `Relações (${relationships.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundEngine.playPop();
                setTab(t.id);
              }}
              className={`px-4 py-2 rounded-2xl font-extrabold text-sm whitespace-nowrap shrink-0 cursor-pointer border-2 min-h-[42px] ${
                tab === t.id
                  ? 'bg-[#FF6B7A] text-white border-[#3B2E3E]'
                  : 'bg-white text-[#3B2E3E] border-[#3B2E3E]/20'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {tab === 'familias' && (
            <>
              <div className="bg-[#FFF4E0] border-3 border-[#3B2E3E]/20 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                <div className="flex-1">
                  <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                    Nome da nova família
                  </label>
                  <input
                    type="text"
                    aria-label="Nome da nova família"
                    placeholder="Ex: Família Estrela"
                    value={newFamilyName}
                    onChange={(e) => setNewFamilyName(e.target.value)}
                    maxLength={32}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm text-[#3B2E3E]"
                  />
                </div>
                <div className="sm:w-52">
                  <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                    Residência
                  </label>
                  <select
                    aria-label="Residência da família"
                    value={newResidenceLoc}
                    onChange={(e) => setNewResidenceLoc(e.target.value as LocationId)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm text-[#3B2E3E]"
                  >
                    {playableLocations.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playCookSuccess();
                    const loc = playableLocations.find((l) => l.id === newResidenceLoc) || playableLocations[0];
                    onCreateFamily({
                      name: newFamilyName.trim() || `Família ${families.length + 1}`,
                      residenceLocationId: loc.id,
                      residenceRoomId: loc.rooms[0]?.id || 'sala',
                      memberIds: characters.slice(0, 2).map((c) => c.id),
                    });
                    setNewFamilyName('');
                  }}
                  className="toy-btn flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#4CD1A2] text-[#3B2E3E] border-3 border-[#3B2E3E] font-extrabold text-sm cursor-pointer min-h-[44px]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Criar Família</span>
                </button>
              </div>

              <div className="space-y-4">
                {families.map((fam) => {
                  const resLoc = playableLocations.find((l) => l.id === fam.residenceLocationId) || playableLocations[0];
                  const isEditing = editingFamilyId === fam.id;
                  return (
                    <div
                      key={fam.id}
                      className="bg-white border-3 border-[#3B2E3E] rounded-3xl p-4 shadow-sm space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-4 h-4 rounded-full border-2 border-[#3B2E3E] shrink-0"
                            style={{ backgroundColor: fam.color || FAMILY_COLORS[0] }}
                          />
                          {isEditing ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                value={editingName}
                                onChange={(e) => setEditingName(e.target.value)}
                                className="px-2.5 py-1 rounded-xl border-2 border-[#3B2E3E] font-bold text-sm"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  onRenameFamily(fam.id, editingName);
                                  setEditingFamilyId(null);
                                }}
                                className="px-3 py-1 rounded-xl bg-[#4CD1A2] border-2 border-[#3B2E3E] font-bold text-xs cursor-pointer"
                              >
                                Salvar
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingFamilyId(fam.id);
                                setEditingName(fam.name);
                              }}
                              className="text-lg font-display font-bold text-[#3B2E3E] hover:text-[#FF6B7A] cursor-pointer text-left"
                              title="Clique para renomear"
                            >
                              {fam.name}
                            </button>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <label className="flex items-center gap-1.5 text-xs font-bold text-[#6F5E73]">
                            <Home className="w-3.5 h-3.5" />
                            <select
                              aria-label={`Residência de ${fam.name}`}
                              value={`${fam.residenceLocationId}:${fam.residenceRoomId}`}
                              onChange={(e) => {
                                const [locId, roomId] = e.target.value.split(':');
                                onSetFamilyResidence(fam.id, locId as LocationId, roomId);
                              }}
                              className="px-2 py-1 rounded-xl border-2 border-[#3B2E3E]/25 bg-[#FFF7EB] font-bold text-xs text-[#3B2E3E]"
                            >
                              {playableLocations.map((l) =>
                                l.rooms.map((r) => (
                                  <option key={`${l.id}:${r.id}`} value={`${l.id}:${r.id}`}>
                                    {l.name} — {r.name}
                                  </option>
                                ))
                              )}
                            </select>
                          </label>

                          {onBringGroupToScene && fam.memberIds.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playPop();
                                onBringGroupToScene(fam.memberIds, fam.residenceLocationId, fam.residenceRoomId);
                                onClose();
                              }}
                              className="toy-btn px-3 py-1.5 rounded-xl bg-[#54B8FF] text-white border-2 border-[#3B2E3E] text-xs font-extrabold cursor-pointer"
                            >
                              Ir para {resLoc.name}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playSwitch();
                              onDeleteFamily(fam.id);
                            }}
                            aria-label={`Remover ${fam.name}`}
                            className="w-9 h-9 rounded-xl bg-[#FFE6EB] text-[#B82438] flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-extrabold text-[#6F5E73] mb-2">
                          Toque nos personagens para adicionar ou remover da família:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {characters.map((char) => {
                            const selected = fam.memberIds.includes(char.id);
                            return (
                              <button
                                key={char.id}
                                type="button"
                                onClick={() => {
                                  soundEngine.playPop();
                                  onToggleFamilyMember(fam.id, char.id);
                                }}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer transition-colors ${
                                  selected
                                    ? 'bg-[#E9FFF6] border-[#4CD1A2] text-[#3B2E3E]'
                                    : 'bg-[#FFFDF7] border-[#3B2E3E]/20 text-[#6F5E73]'
                                }`}
                              >
                                <CharacterPreview character={char} size={30} autoBlink={false} />
                                <span>{char.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'amigos' && (
            <>
              <div className="bg-[#EBF7FF] border-3 border-[#3B2E3E]/20 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                <div className="flex-1">
                  <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                    Nome do grupo de amigos
                  </label>
                  <input
                    type="text"
                    aria-label="Nome do grupo de amigos"
                    placeholder="Ex: Clube do Parque"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    maxLength={32}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm text-[#3B2E3E]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playCookSuccess();
                    onCreateFriendGroup(
                      newGroupName.trim() || `Grupo ${friendGroups.length + 1}`,
                      characters.slice(0, 2).map((c) => c.id)
                    );
                    setNewGroupName('');
                  }}
                  className="toy-btn flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#54B8FF] text-white border-3 border-[#3B2E3E] font-extrabold text-sm cursor-pointer min-h-[44px]"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Criar Grupo</span>
                </button>
              </div>

              <div className="space-y-4">
                {friendGroups.map((grp) => (
                  <div key={grp.id} className="bg-white border-3 border-[#3B2E3E] rounded-3xl p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-display font-bold text-[#3B2E3E]">{grp.name}</h3>
                      <div className="flex items-center gap-2">
                        {onBringGroupToScene && grp.memberIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playPop();
                              onBringGroupToScene(grp.memberIds);
                              onClose();
                            }}
                            className="toy-btn px-3 py-1.5 rounded-xl bg-[#FFB830] text-[#3B2E3E] border-2 border-[#3B2E3E] text-xs font-extrabold cursor-pointer"
                          >
                            Trazer para esta cena
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playSwitch();
                            onDeleteFriendGroup(grp.id);
                          }}
                          aria-label={`Remover ${grp.name}`}
                          className="w-9 h-9 rounded-xl bg-[#FFE6EB] text-[#B82438] flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {characters.map((char) => {
                        const selected = grp.memberIds.includes(char.id);
                        return (
                          <button
                            key={char.id}
                            type="button"
                            onClick={() => {
                              soundEngine.playPop();
                              onToggleFriendMember(grp.id, char.id);
                            }}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer ${
                              selected
                                ? 'bg-[#E7F6FF] border-[#54B8FF] text-[#3B2E3E]'
                                : 'bg-[#FFFDF7] border-[#3B2E3E]/20 text-[#6F5E73]'
                            }`}
                          >
                            <CharacterPreview character={char} size={30} autoBlink={false} />
                            <span>{char.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'relacoes' && (
            <>
              <div className="bg-[#F5EEFF] border-3 border-[#3B2E3E]/20 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                <div>
                  <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                    Personagem 1
                  </label>
                  <select
                    aria-label="Primeiro personagem da relação"
                    value={relCharA}
                    onChange={(e) => setRelCharA(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                  >
                    {characters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                    Relação
                  </label>
                  <select
                    aria-label="Tipo de relação"
                    value={relLabel}
                    onChange={(e) => setRelLabel(e.target.value as RelationType)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                  >
                    {RELATION_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#6F5E73] mb-1">
                    Personagem 2
                  </label>
                  <select
                    aria-label="Segundo personagem da relação"
                    value={relCharB}
                    onChange={(e) => setRelCharB(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-white border-2 border-[#3B2E3E]/25 font-bold text-sm"
                  >
                    {characters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (relCharA && relCharB && relCharA !== relCharB) {
                      soundEngine.playCookSuccess();
                      onSetRelationship(relCharA, relCharB, relLabel);
                    }
                  }}
                  className="toy-btn flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#9E7BFF] text-white border-3 border-[#3B2E3E] font-extrabold text-sm cursor-pointer min-h-[44px]"
                >
                  <Heart className="w-4 h-4" />
                  <span>Definir Relação</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relationships.map((rel) => {
                  const charA = characters.find((c) => c.id === rel.charA);
                  const charB = characters.find((c) => c.id === rel.charB);
                  if (!charA || !charB) return null;
                  return (
                    <div
                      key={rel.id}
                      className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white border-2 border-[#3B2E3E]/25"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <CharacterPreview character={charA} size={34} autoBlink={false} />
                        <div className="text-xs sm:text-sm font-bold text-[#3B2E3E] truncate">
                          <span>{charA.name}</span>
                          <span className="mx-1.5 px-2 py-0.5 rounded-lg bg-[#FFF1DC] text-[#FF6B7A] font-extrabold">
                            {RELATION_LABELS[rel.label]}
                          </span>
                          <span>de {charB.name}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playSwitch();
                          onRemoveRelationship(rel.id);
                        }}
                        aria-label="Apagar relação"
                        className="w-8 h-8 rounded-xl bg-[#FFE6EB] text-[#B82438] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
