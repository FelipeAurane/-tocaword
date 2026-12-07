import { PhotoAlbum, PhotoMemory } from '../types/game';

export const ALBUM_COLORS = [
  '#9E7BFF',
  '#FF6B7A',
  '#54B8FF',
  '#4CD1A2',
  '#FFB830',
];

export const DEFAULT_ALBUM_ID = 'album_default';

export const DEFAULT_ALBUMS: PhotoAlbum[] = [
  {
    id: DEFAULT_ALBUM_ID,
    name: 'Meu Primeiro Álbum',
    color: '#9E7BFF',
    createdAt: 1700000000000,
  },
];

export const AlbumSystem = {
  createAlbum(
    albums: PhotoAlbum[],
    name: string,
    color?: string
  ): { albums: PhotoAlbum[]; created: PhotoAlbum } {
    const cleanName = name.trim() || `Álbum ${albums.length + 1}`;
    const created: PhotoAlbum = {
      id: `album_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name: cleanName,
      color: color || ALBUM_COLORS[albums.length % ALBUM_COLORS.length],
      createdAt: Date.now(),
    };
    return {
      albums: [...albums, created],
      created,
    };
  },

  renameAlbum(albums: PhotoAlbum[], albumId: string, nextName: string): PhotoAlbum[] {
    const trimmed = nextName.trim();
    if (!trimmed) return albums;
    return albums.map((a) => (a.id === albumId ? { ...a, name: trimmed } : a));
  },

  deleteAlbum(
    albums: PhotoAlbum[],
    photos: PhotoMemory[],
    albumId: string
  ): { albums: PhotoAlbum[]; photos: PhotoMemory[] } {
    if (albumId === DEFAULT_ALBUM_ID && albums.length <= 1) {
      return { albums, photos };
    }
    const nextAlbums = albums.filter((a) => a.id !== albumId);
    const fallbackId = nextAlbums[0]?.id || DEFAULT_ALBUM_ID;
    const nextPhotos = photos.map((p) =>
      p.albumId === albumId ? { ...p, albumId: fallbackId } : p
    );
    return { albums: nextAlbums, photos: nextPhotos };
  },

  getPhotosByAlbum(photos: PhotoMemory[], albumId: string | 'all'): PhotoMemory[] {
    if (albumId === 'all') return photos;
    return photos.filter((p) => p.albumId === albumId);
  },
};
