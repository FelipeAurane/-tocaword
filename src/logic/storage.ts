import { ExternalAssetPack, SaveData } from '../types/game';
import { createDefaultSaveData, normalizeSaveData, validateExternalAssetPack } from './gameRules';

const STORAGE_KEY = 'lulu_world_save_v1';
const ASSET_PACKS_KEY = 'lulu_world_asset_packs_v1';

export function loadSaveData(): SaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSaveData();
    return normalizeSaveData(JSON.parse(raw));
  } catch {
    return createDefaultSaveData();
  }
}

export function persistSaveData(data: SaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota errors gracefully without crashing gameplay
  }
}

export function resetSaveData(): SaveData {
  const fresh = createDefaultSaveData();
  persistSaveData(fresh);
  return fresh;
}

export function loadImportedAssetPacks(): ExternalAssetPack[] {
  try {
    const raw = localStorage.getItem(ASSET_PACKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(validateExternalAssetPack);
  } catch {
    return [];
  }
}

export function persistImportedAssetPacks(packs: ExternalAssetPack[]): void {
  try {
    localStorage.setItem(ASSET_PACKS_KEY, JSON.stringify(packs));
  } catch {
    // Ignore storage quota errors
  }
}
