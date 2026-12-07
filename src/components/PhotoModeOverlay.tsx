import React, { useState } from 'react';
import { Camera, FolderPlus, Images, Pencil, Smile, Trash2, X } from 'lucide-react';
import {
  CharacterConfig,
  CharacterReactionType,
  ExpressionId,
  PhotoAlbum,
  PhotoMemory,
} from '../types/game';
import { EXPRESSION_OPTIONS } from '../assets/characters/mouths/mouthLayers';
import { soundEngine } from '../audio/soundEngine';

interface PhotoModeOverlayProps {
  charactersInRoom: CharacterConfig[];
  albums: PhotoAlbum[];
  photoCount: number;
  onSetExpression: (charId: string, expression: ExpressionId) => void;
  onTriggerPose: (charId: string, reaction: CharacterReactionType) => void;
  onCreateAlbum: (name: string) => PhotoAlbum;
  onSnap: (caption: string, albumId: string) => void;
  onOpenAlbum: () => void;
  onClose: () => void;
}

export const PhotoModeOverlay: React.FC<PhotoModeOverlayProps> = ({
  charactersInRoom,
  albums,
  photoCount,
  onSetExpression,
  onTriggerPose,
  onCreateAlbum,
  onSnap,
  onOpenAlbum,
  onClose,
}) => {
  const [caption, setCaption] = useState('História Especial no Lulu World!');
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>(albums[0]?.id || 'album_default');
  const [newAlbumName, setNewAlbumName] = useState('');
  const [showNewAlbum, setShowNewAlbum] = useState(false);
  const [focusCharId, setFocusCharId] = useState<string>(charactersInRoom[0]?.id || '');
  const [flash, setFlash] = useState(false);

  const activeChar = charactersInRoom.find((c) => c.id === focusCharId) || charactersInRoom[0];

  const handleSnap = () => {
    soundEngine.playCameraShutter();
    setFlash(true);
    setTimeout(() => setFlash(false), 220);
    onSnap(caption.trim() || 'Minha História', selectedAlbumId);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex flex-col justify-between p-3 sm:p-5">
      {flash && <div className="fixed inset-0 bg-white/85 pointer-events-none transition-opacity" />}

      {/* Viewfinder Frame Corners */}
      <div className="pointer-events-none fixed inset-4 sm:inset-6 border-4 border-dashed border-white/80 rounded-3xl" />

      {/* Top Bar: Expressions & Pose Controls + Album */}
      <div className="pointer-events-auto flex flex-wrap items-start justify-between gap-2">
        {charactersInRoom.length > 0 ? (
          <div className="bg-[#FFFDF7] border-3 border-[#3B2E3E] rounded-2xl px-3 py-2 shadow-lg flex flex-wrap items-center gap-2 max-w-2xl">
            <Smile className="w-4 h-4 text-[#FF6B7A] shrink-0" />
            <select
              aria-label="Escolher personagem para expressão"
              value={activeChar?.id || ''}
              onChange={(e) => setFocusCharId(e.target.value)}
              className="px-2.5 py-1 rounded-xl bg-[#FFF1DC] border-2 border-[#3B2E3E]/25 font-extrabold text-xs text-[#3B2E3E]"
            >
              {charactersInRoom.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap items-center gap-1">
              {EXPRESSION_OPTIONS.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => {
                    if (!activeChar) return;
                    soundEngine.playPop();
                    onSetExpression(activeChar.id, exp.id);
                  }}
                  className={`px-2 py-1 rounded-xl text-[11px] font-extrabold border cursor-pointer ${
                    activeChar?.expression === exp.id
                      ? 'bg-[#FFB830] border-[#3B2E3E] text-[#3B2E3E]'
                      : 'bg-white border-[#3B2E3E]/20 text-[#6F5E73]'
                  }`}
                >
                  {exp.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'wave', label: 'Acenar' },
                  { id: 'celebrate_party', label: 'Comemorar' },
                  { id: 'dance_music', label: 'Dançar' },
                ] as const
              ).map((pose) => (
                <button
                  key={pose.id}
                  type="button"
                  onClick={() => {
                    if (!activeChar) return;
                    soundEngine.playPop();
                    onTriggerPose(activeChar.id, pose.id);
                  }}
                  className="px-2 py-1 rounded-xl text-[11px] font-extrabold bg-[#E7F6FF] border border-[#3B2E3E]/30 text-[#3B2E3E] cursor-pointer"
                >
                  {pose.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={onOpenAlbum}
            className="toy-btn flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#9E7BFF] text-white border-3 border-[#3B2E3E] font-bold text-sm cursor-pointer"
          >
            <Images className="w-4 h-4" />
            <span>Álbuns ({photoCount})</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Sair do modo fotografia"
            className="toy-btn w-11 h-11 rounded-full bg-white border-3 border-[#3B2E3E] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Shutter Bar: Album Selection + Story Name + Snap */}
      <div className="pointer-events-auto mx-auto flex flex-col sm:flex-row items-center gap-2.5 bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl px-4 py-3 shadow-xl max-w-[96vw]">
        {showNewAlbum ? (
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              aria-label="Nome do novo álbum"
              placeholder="Nome do álbum..."
              value={newAlbumName}
              onChange={(e) => setNewAlbumName(e.target.value)}
              maxLength={28}
              className="px-3 py-2 rounded-2xl border-2 border-[#9E7BFF] bg-white font-bold text-xs text-[#3B2E3E] w-40"
            />
            <button
              type="button"
              onClick={() => {
                if (newAlbumName.trim()) {
                  const created = onCreateAlbum(newAlbumName.trim());
                  setSelectedAlbumId(created.id);
                  setNewAlbumName('');
                }
                setShowNewAlbum(false);
              }}
              className="px-3 py-2 rounded-xl bg-[#4CD1A2] border-2 border-[#3B2E3E] text-xs font-extrabold cursor-pointer"
            >
              Criar
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <select
              aria-label="Selecionar álbum da foto"
              value={selectedAlbumId}
              onChange={(e) => setSelectedAlbumId(e.target.value)}
              className="px-3 py-2 rounded-2xl border-2 border-[#3B2E3E]/25 bg-[#F1EAFF] font-extrabold text-xs text-[#3B2E3E] max-w-[165px]"
            >
              {albums.map((alb) => (
                <option key={alb.id} value={alb.id}>
                  {alb.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowNewAlbum(true)}
              aria-label="Criar novo álbum"
              title="Criar novo álbum"
              className="w-9 h-9 rounded-xl bg-[#FFF1DC] border-2 border-[#3B2E3E] flex items-center justify-center cursor-pointer shrink-0"
            >
              <FolderPlus className="w-4 h-4 text-[#FF6B7A]" />
            </button>
          </div>
        )}

        <input
          type="text"
          aria-label="Nome da história fotografada"
          value={caption}
          maxLength={44}
          onChange={(e) => setCaption(e.target.value)}
          className="px-3 py-2 rounded-2xl border-2 border-[#3B2E3E]/25 bg-white font-bold text-sm text-[#3B2E3E] w-56"
        />

        <button
          type="button"
          onClick={handleSnap}
          className="toy-btn flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF6B7A] text-white border-3 border-[#3B2E3E] font-display font-bold text-base cursor-pointer whitespace-nowrap"
        >
          <Camera className="w-5 h-5" />
          <span>Tirar Foto!</span>
        </button>
      </div>
    </div>
  );
};

interface PhotoAlbumModalProps {
  photos: PhotoMemory[];
  albums: PhotoAlbum[];
  onCreateAlbum: (name: string) => PhotoAlbum;
  onRenameAlbum: (albumId: string, nextName: string) => void;
  onDeleteAlbum: (albumId: string) => void;
  onDeletePhoto: (id: string) => void;
  onClose: () => void;
}

export const PhotoAlbumModal: React.FC<PhotoAlbumModalProps> = ({
  photos,
  albums,
  onCreateAlbum,
  onRenameAlbum,
  onDeleteAlbum,
  onDeletePhoto,
  onClose,
}) => {
  const [activeAlbumId, setActiveAlbumId] = useState<string>('all');
  const [newAlbumName, setNewAlbumName] = useState('');
  const [editingAlbumId, setEditingAlbumId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  const filteredPhotos =
    activeAlbumId === 'all' ? photos : photos.filter((p) => p.albumId === activeAlbumId);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3B2E3E]/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="album-title"
    >
      <div className="animate-pop-in bg-[#FFFDF7] border-4 border-[#3B2E3E] rounded-3xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#F1EAFF] border-b-3 border-[#3B2E3E]/15">
          <h2 id="album-title" className="text-2xl font-display font-bold text-[#3B2E3E]">
            Álbuns de Histórias Fotografadas
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar álbum de fotos"
            className="toy-btn w-10 h-10 rounded-full bg-white border-3 border-[#3B2E3E] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Named Albums Bar */}
        <div className="px-5 py-3 bg-[#FFF8EE] border-b-2 border-[#3B2E3E]/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setActiveAlbumId('all')}
              className={`px-3.5 py-1.5 rounded-2xl font-extrabold text-xs sm:text-sm cursor-pointer border-2 whitespace-nowrap ${
                activeAlbumId === 'all'
                  ? 'bg-[#9E7BFF] text-white border-[#3B2E3E]'
                  : 'bg-white text-[#3B2E3E] border-[#3B2E3E]/20'
              }`}
            >
              Todas ({photos.length})
            </button>
            {albums.map((alb) => {
              const count = photos.filter((p) => p.albumId === alb.id).length;
              const isSelected = activeAlbumId === alb.id;
              return (
                <div key={alb.id} className="flex items-center gap-1 shrink-0">
                  {editingAlbumId === alb.id ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="px-2 py-1 rounded-xl border-2 border-[#3B2E3E] text-xs font-bold w-32"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          onRenameAlbum(alb.id, editingName);
                          setEditingAlbumId(null);
                        }}
                        className="px-2 py-1 rounded-xl bg-[#4CD1A2] border-2 border-[#3B2E3E] text-xs font-bold cursor-pointer"
                      >
                        OK
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveAlbumId(alb.id)}
                      className={`px-3.5 py-1.5 rounded-2xl font-extrabold text-xs sm:text-sm cursor-pointer border-2 whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#FF6B7A] text-white border-[#3B2E3E]'
                          : 'bg-white text-[#3B2E3E] border-[#3B2E3E]/20'
                      }`}
                    >
                      {alb.name} ({count})
                    </button>
                  )}

                  {isSelected && editingAlbumId !== alb.id && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingAlbumId(alb.id);
                          setEditingName(alb.name);
                        }}
                        aria-label={`Renomear ${alb.name}`}
                        className="w-7 h-7 rounded-xl bg-white border border-[#3B2E3E]/30 flex items-center justify-center cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      {albums.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteAlbum(alb.id);
                            setActiveAlbumId('all');
                          }}
                          aria-label={`Excluir álbum ${alb.name}`}
                          className="w-7 h-7 rounded-xl bg-[#FFE6EB] text-[#B82438] flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <input
              type="text"
              aria-label="Novo álbum de fotos"
              placeholder="Novo álbum..."
              value={newAlbumName}
              onChange={(e) => setNewAlbumName(e.target.value)}
              maxLength={28}
              className="px-3 py-1.5 rounded-xl border-2 border-[#3B2E3E]/25 bg-white text-xs font-bold w-36"
            />
            <button
              type="button"
              onClick={() => {
                if (!newAlbumName.trim()) return;
                soundEngine.playCookSuccess();
                const created = onCreateAlbum(newAlbumName.trim());
                setActiveAlbumId(created.id);
                setNewAlbumName('');
              }}
              className="toy-btn px-3 py-1.5 rounded-xl bg-[#4CD1A2] border-2 border-[#3B2E3E] text-xs font-extrabold cursor-pointer"
            >
              + Álbum
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {filteredPhotos.length === 0 ? (
            <div className="text-center py-12 text-[#6F5E73] font-bold">
              Nenhuma foto neste álbum ainda! Use o botão Foto dentro de um ambiente para registrar suas histórias.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPhotos.map((photo) => {
                const alb = albums.find((a) => a.id === photo.albumId);
                return (
                  <div
                    key={photo.id}
                    className="bg-white border-3 border-[#3B2E3E] rounded-2xl p-3 flex flex-col gap-2 shadow-sm"
                  >
                    <img
                      src={photo.dataUrl}
                      alt={photo.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-44 object-cover rounded-xl border border-[#3B2E3E]/15"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-[#3B2E3E] truncate">
                          {photo.caption}
                        </div>
                        {alb && (
                          <div className="text-[11px] font-bold text-[#9E7BFF] truncate">
                            {alb.name}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeletePhoto(photo.id)}
                        aria-label={`Apagar foto ${photo.caption}`}
                        className="w-8 h-8 rounded-xl bg-[#FFE6EB] text-[#FF4D6D] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
