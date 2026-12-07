import { LocationId, PhotoMemory } from '../types/game';
import { DEFAULT_ALBUM_ID } from './AlbumSystem';

export const PhotoSystem = {
  createPhoto(
    photos: PhotoMemory[],
    params: {
      albumId?: string;
      locationId: LocationId;
      roomId: string;
      dataUrl: string;
      caption: string;
    }
  ): { photos: PhotoMemory[]; created: PhotoMemory } {
    const created: PhotoMemory = {
      id: `photo_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      albumId: params.albumId || DEFAULT_ALBUM_ID,
      locationId: params.locationId,
      roomId: params.roomId,
      dataUrl: params.dataUrl,
      caption: params.caption.trim() || 'História no Lulu World',
      createdAt: Date.now(),
    };
    return {
      photos: [created, ...photos],
      created,
    };
  },

  deletePhoto(photos: PhotoMemory[], photoId: string): PhotoMemory[] {
    return photos.filter((p) => p.id !== photoId);
  },

  movePhotoToAlbum(photos: PhotoMemory[], photoId: string, albumId: string): PhotoMemory[] {
    return photos.map((p) => (p.id === photoId ? { ...p, albumId } : p));
  },
};
