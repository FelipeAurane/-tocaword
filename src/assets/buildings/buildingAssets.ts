import { AssetMetadata, LocationId } from '../../types/game';

export const BUILDINGS_ASSET_DIRECTORY = '/assets/buildings';

export interface BuildingAssetEntry {
  id: string;
  locationId: LocationId;
  name: string;
  facadeStyle: 'house_gable' | 'bakery_awning' | 'park_gate' | 'market_awning' | 'civic_roof';
  supportsSvgAndSpritesheet: boolean;
}

export const BUILDING_ASSET_ENTRIES: BuildingAssetEntry[] = [
  { id: 'ast_bld_home', locationId: 'home', name: 'Minha Casa', facadeStyle: 'house_gable', supportsSvgAndSpritesheet: true },
  { id: 'ast_bld_bakery', locationId: 'bakery', name: 'Padaria Doce', facadeStyle: 'bakery_awning', supportsSvgAndSpritesheet: true },
  { id: 'ast_bld_park', locationId: 'park', name: 'Parque Sol', facadeStyle: 'park_gate', supportsSvgAndSpritesheet: true },
  { id: 'ast_bld_market', locationId: 'market', name: 'Mercado Frescor', facadeStyle: 'market_awning', supportsSvgAndSpritesheet: true },
];

export const KENNEY_CC0_BUILDING_COMPATIBILITY: AssetMetadata[] = [
  {
    id: 'ast_kenney_modular_buildings',
    name: 'Estruturas Modulares 2.5D (Kenney CC0)',
    category: 'Buildings',
    size: '180x160',
    origin: 'Kenney CC0',
    license: 'CC0',
    sourceUrl: 'https://kenney.nl/assets',
  },
];
