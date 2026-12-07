import { LocationId } from '../../types/game';

export const ENVIRONMENTS_ASSET_DIRECTORY = '/assets/environments';

export interface EnvironmentLightingPreset {
  locationId: LocationId;
  ambientTint: string;
  warmHighlight: string;
  outdoorLocations: string[];
}

export const ENVIRONMENT_PRESETS: Record<string, EnvironmentLightingPreset> = {
  home: {
    locationId: 'home',
    ambientTint: '#FFF6E8',
    warmHighlight: '#FFE0A3',
    outdoorLocations: ['jardim'],
  },
  bakery: {
    locationId: 'bakery',
    ambientTint: '#FFF2E6',
    warmHighlight: '#FFD59E',
    outdoorLocations: ['fachada_padaria'],
  },
  park: {
    locationId: 'park',
    ambientTint: '#EAF9FF',
    warmHighlight: '#FFE782',
    outdoorLocations: ['parquinho', 'arvores_piquenique', 'lago_animais'],
  },
  market: {
    locationId: 'market',
    ambientTint: '#F4FFF8',
    warmHighlight: '#D4F7E6',
    outdoorLocations: [],
  },
  school: {
    locationId: 'school',
    ambientTint: '#F2F9FF',
    warmHighlight: '#FFF4C8',
    outdoorLocations: ['patio_escola'],
  },
  beach: {
    locationId: 'beach',
    ambientTint: '#FFF9EB',
    warmHighlight: '#FFE49E',
    outdoorLocations: ['areia_mar'],
  },
};

export function isOutdoorZone(locationId: LocationId, roomId: string): boolean {
  if (locationId === 'park') return true;
  if (locationId === 'home' && roomId === 'jardim') return true;
  if (locationId === 'bakery' && roomId === 'fachada_padaria') return true;
  if (locationId === 'school' && roomId === 'patio_escola') return true;
  if (locationId === 'beach' && roomId === 'areia_mar') return true;
  return false;
}
