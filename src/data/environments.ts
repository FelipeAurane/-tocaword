import { LocationDefinition, WorldObject, CharacterInstance } from '../types/game';

export const TOWN_LOCATIONS: LocationDefinition[] = [
  {
    id: 'home',
    name: 'Minha Casa',
    subtitle: 'Sala, Cozinha, Quartos, Dormitório, Banheiro e Jardim',
    playable: true,
    mapX: 22,
    mapY: 36,
    themeColor: '#FF6B7A',
    rooms: [
      { id: 'sala', name: 'Sala', defaultWallpaper: 'cream_stripes', defaultFloor: 'warm_oak', accentColor: '#FF8A95' },
      { id: 'cozinha', name: 'Cozinha', defaultWallpaper: 'mint_pastel', defaultFloor: 'checkered_bakery', accentColor: '#4CD1A2' },
      { id: 'quarto', name: 'Quarto Infantil', defaultWallpaper: 'lavender_dream', defaultFloor: 'cozy_carpet', accentColor: '#9E7BFF' },
      { id: 'quarto_principal', name: 'Quarto Principal', defaultWallpaper: 'peach_bakery', defaultFloor: 'warm_oak', accentColor: '#FF9E58' },
      { id: 'dormitorio', name: 'Dormitório', defaultWallpaper: 'sky_clouds', defaultFloor: 'cozy_carpet', accentColor: '#6D8CFF' },
      { id: 'banheiro', name: 'Banheiro', defaultWallpaper: 'sky_clouds', defaultFloor: 'soft_tile', accentColor: '#54B8FF' },
      { id: 'jardim', name: 'Jardim', defaultWallpaper: 'park_sky', defaultFloor: 'garden_grass', accentColor: '#67C95B' },
    ],
  },
  {
    id: 'bakery',
    name: 'Padaria',
    subtitle: 'Fachada, balcão, vitrine, forno e mesinhas',
    playable: true,
    mapX: 46,
    mapY: 30,
    themeColor: '#FFB830',
    rooms: [
      { id: 'fachada_padaria', name: 'Fachada', defaultWallpaper: 'park_sky', defaultFloor: 'garden_grass', accentColor: '#FF6B7A' },
      { id: 'balcao', name: 'Balcão & Vitrine', defaultWallpaper: 'peach_bakery', defaultFloor: 'checkered_bakery', accentColor: '#FFB830' },
      { id: 'forno_padaria', name: 'Cozinha & Forno', defaultWallpaper: 'cream_stripes', defaultFloor: 'warm_oak', accentColor: '#FF6B7A' },
      { id: 'mesas_padaria', name: 'Mesinhas', defaultWallpaper: 'mint_pastel', defaultFloor: 'checkered_bakery', accentColor: '#4CD1A2' },
    ],
  },
  {
    id: 'park',
    name: 'Parque',
    subtitle: 'Parquinho, areia, piquenique, lago e animais',
    playable: true,
    mapX: 70,
    mapY: 34,
    themeColor: '#4CD1A2',
    rooms: [
      { id: 'parquinho', name: 'Parquinho', defaultWallpaper: 'park_sky', defaultFloor: 'garden_grass', accentColor: '#4CD1A2' },
      { id: 'arvores_piquenique', name: 'Piquenique', defaultWallpaper: 'park_sky', defaultFloor: 'garden_grass', accentColor: '#FFB830' },
      { id: 'lago_animais', name: 'Lago & Animais', defaultWallpaper: 'sky_clouds', defaultFloor: 'garden_grass', accentColor: '#54B8FF' },
    ],
  },
  {
    id: 'market',
    name: 'Mercado',
    subtitle: 'Frutas, verduras, geladeiras, carrinhos e caixa',
    playable: true,
    mapX: 35,
    mapY: 66,
    themeColor: '#76C958',
    rooms: [
      { id: 'corredor_frutas', name: 'Hortifruti', defaultWallpaper: 'mint_pastel', defaultFloor: 'soft_tile', accentColor: '#76C958' },
      { id: 'corredor_frios', name: 'Alimentos & Frios', defaultWallpaper: 'sky_clouds', defaultFloor: 'checkered_bakery', accentColor: '#54B8FF' },
      { id: 'caixa_mercado', name: 'Caixa', defaultWallpaper: 'cream_stripes', defaultFloor: 'warm_oak', accentColor: '#FFB830' },
    ],
  },
  {
    id: 'school',
    name: 'Escola',
    subtitle: 'Sala de aula colorida e pátio recreativo',
    playable: true,
    mapX: 16,
    mapY: 66,
    themeColor: '#54B8FF',
    rooms: [
      { id: 'sala_aula', name: 'Sala de Aula', defaultWallpaper: 'sky_clouds', defaultFloor: 'warm_oak', accentColor: '#54B8FF' },
      { id: 'patio_escola', name: 'Pátio da Escola', defaultWallpaper: 'park_sky', defaultFloor: 'garden_grass', accentColor: '#FFB830' },
    ],
  },
  {
    id: 'beach',
    name: 'Praia',
    subtitle: 'Areia dourada, mar tranquilo e quiosque',
    playable: true,
    mapX: 88,
    mapY: 66,
    themeColor: '#3EC6FF',
    rooms: [
      { id: 'areia_mar', name: 'Areia & Mar', defaultWallpaper: 'park_sky', defaultFloor: 'beach_sand', accentColor: '#3EC6FF' },
      { id: 'quiosque_praia', name: 'Quiosque', defaultWallpaper: 'cream_stripes', defaultFloor: 'warm_oak', accentColor: '#FFB830' },
    ],
  },
  {
    id: 'hospital',
    name: 'Hospital',
    subtitle: 'Clínica gentil em construção',
    playable: false,
    mapX: 54,
    mapY: 64,
    themeColor: '#FF758F',
    rooms: [],
  },
  {
    id: 'salon',
    name: 'Salão de Beleza',
    subtitle: 'Penteados coloridos chegando logo',
    playable: false,
    mapX: 72,
    mapY: 70,
    themeColor: '#B57BFF',
    rooms: [],
  },
  {
    id: 'icecream',
    name: 'Sorveteria',
    subtitle: 'Casquinhas doces em breve',
    playable: false,
    mapX: 32,
    mapY: 18,
    themeColor: '#FF85B3',
    rooms: [],
  },
  {
    id: 'petshop',
    name: 'Pet Shop',
    subtitle: 'Mais bichinhos fofos em breve',
    playable: false,
    mapX: 68,
    mapY: 16,
    themeColor: '#FF9E58',
    rooms: [],
  },
];

export const INITIAL_WORLD_OBJECTS: WorldObject[] = [
  // 1. MINHA CASA — SALA (Top-Down Map)
  { id: 'obj_sala_door', catalogId: 'door_wood', locationId: 'home', roomId: 'sala', x: 115, y: 175, isOpen: false },
  { id: 'obj_sala_sofa', catalogId: 'sofa', locationId: 'home', roomId: 'sala', x: 430, y: 245, occupiedBy: null },
  { id: 'obj_sala_lamp', catalogId: 'lamp', locationId: 'home', roomId: 'sala', x: 255, y: 205, isOn: true },
  { id: 'obj_sala_bookshelf', catalogId: 'bookshelf', locationId: 'home', roomId: 'sala', x: 865, y: 205 },
  { id: 'obj_sala_table', catalogId: 'table_round', locationId: 'home', roomId: 'sala', x: 635, y: 375 },
  { id: 'obj_sala_radio', catalogId: 'radio', locationId: 'home', roomId: 'sala', x: 635, y: 332, isOn: false },
  { id: 'obj_sala_plant', catalogId: 'plant', locationId: 'home', roomId: 'sala', x: 755, y: 210 },
  { id: 'obj_sala_cat', catalogId: 'cat_mochi', locationId: 'home', roomId: 'sala', x: 745, y: 455, affection: 1 },

  // MINHA CASA — COZINHA
  { id: 'obj_coz_fridge', catalogId: 'fridge', locationId: 'home', roomId: 'cozinha', x: 140, y: 195, isOpen: false },
  { id: 'obj_coz_stove', catalogId: 'stove', locationId: 'home', roomId: 'cozinha', x: 310, y: 205, isOn: false, cookingSlots: [] },
  { id: 'obj_coz_sink', catalogId: 'sink', locationId: 'home', roomId: 'cozinha', x: 470, y: 205, isOn: false },
  { id: 'obj_coz_utensils', catalogId: 'utensil_rack', locationId: 'home', roomId: 'cozinha', x: 610, y: 185 },
  { id: 'obj_coz_table', catalogId: 'table_round', locationId: 'home', roomId: 'cozinha', x: 705, y: 385 },
  { id: 'obj_coz_chair1', catalogId: 'chair', locationId: 'home', roomId: 'cozinha', x: 605, y: 390, occupiedBy: null },
  { id: 'obj_coz_chair2', catalogId: 'chair', locationId: 'home', roomId: 'cozinha', x: 805, y: 390, occupiedBy: null },
  { id: 'obj_coz_flour', catalogId: 'flour', locationId: 'home', roomId: 'cozinha', x: 245, y: 285 },
  { id: 'obj_coz_egg', catalogId: 'egg', locationId: 'home', roomId: 'cozinha', x: 680, y: 345 },
  { id: 'obj_coz_milk', catalogId: 'milk', locationId: 'home', roomId: 'cozinha', x: 730, y: 345 },
  { id: 'obj_coz_straw', catalogId: 'strawberry', locationId: 'home', roomId: 'cozinha', x: 165, y: 395 },

  // MINHA CASA — QUARTO INFANTIL
  { id: 'obj_qto_bed', catalogId: 'bed', locationId: 'home', roomId: 'quarto', x: 265, y: 235, occupiedBy: null },
  { id: 'obj_qto_lamp', catalogId: 'lamp', locationId: 'home', roomId: 'quarto', x: 130, y: 210, isOn: true },
  { id: 'obj_qto_drawer', catalogId: 'drawer_cabinet', locationId: 'home', roomId: 'quarto', x: 495, y: 215, isOpen: false },
  { id: 'obj_qto_bear', catalogId: 'toy_bear', locationId: 'home', roomId: 'quarto', x: 495, y: 175 },
  { id: 'obj_qto_bookshelf', catalogId: 'bookshelf', locationId: 'home', roomId: 'quarto', x: 660, y: 205 },
  { id: 'obj_qto_armchair', catalogId: 'armchair', locationId: 'home', roomId: 'quarto', x: 785, y: 395, occupiedBy: null },
  { id: 'obj_qto_ball', catalogId: 'ball', locationId: 'home', roomId: 'quarto', x: 590, y: 448 },

  // MINHA CASA — QUARTO PRINCIPAL
  { id: 'obj_qp_bed', catalogId: 'queen_bed', locationId: 'home', roomId: 'quarto_principal', x: 360, y: 245, occupiedBy: null },
  { id: 'obj_qp_wardrobe', catalogId: 'wardrobe', locationId: 'home', roomId: 'quarto_principal', x: 150, y: 215, isOpen: false },
  { id: 'obj_qp_lamp', catalogId: 'lamp', locationId: 'home', roomId: 'quarto_principal', x: 530, y: 215, isOn: true },
  { id: 'obj_qp_drawer', catalogId: 'drawer_cabinet', locationId: 'home', roomId: 'quarto_principal', x: 665, y: 225, isOpen: false },
  { id: 'obj_qp_armchair', catalogId: 'armchair', locationId: 'home', roomId: 'quarto_principal', x: 805, y: 395, occupiedBy: null },
  { id: 'obj_qp_plant', catalogId: 'plant', locationId: 'home', roomId: 'quarto_principal', x: 880, y: 215 },

  // MINHA CASA — DORMITÓRIO
  { id: 'obj_dorm_bunk1', catalogId: 'bunk_bed', locationId: 'home', roomId: 'dormitorio', x: 245, y: 235, occupiedBy: null },
  { id: 'obj_dorm_bunk2', catalogId: 'bed', locationId: 'home', roomId: 'dormitorio', x: 690, y: 235, occupiedBy: null },
  { id: 'obj_dorm_sleepbag1', catalogId: 'sleep_bag', locationId: 'home', roomId: 'dormitorio', x: 465, y: 425, occupiedBy: null },
  { id: 'obj_dorm_lamp', catalogId: 'lamp', locationId: 'home', roomId: 'dormitorio', x: 465, y: 205, isOn: true },
  { id: 'obj_dorm_drawer', catalogId: 'drawer_cabinet', locationId: 'home', roomId: 'dormitorio', x: 860, y: 225, isOpen: false },
  { id: 'obj_dorm_bear', catalogId: 'toy_bear', locationId: 'home', roomId: 'dormitorio', x: 245, y: 420 },
  { id: 'obj_dorm_radio', catalogId: 'radio', locationId: 'home', roomId: 'dormitorio', x: 860, y: 185, isOn: false },

  // MINHA CASA — BANHEIRO
  { id: 'obj_ban_tub', catalogId: 'bathtub', locationId: 'home', roomId: 'banheiro', x: 280, y: 245, isOn: false },
  { id: 'obj_ban_sink', catalogId: 'sink', locationId: 'home', roomId: 'banheiro', x: 530, y: 215, isOn: false },
  { id: 'obj_ban_drawer', catalogId: 'drawer_cabinet', locationId: 'home', roomId: 'banheiro', x: 730, y: 225, isOpen: false },
  { id: 'obj_ban_plant', catalogId: 'plant', locationId: 'home', roomId: 'banheiro', x: 865, y: 225 },
  { id: 'obj_ban_duck', catalogId: 'duck_lago', locationId: 'home', roomId: 'banheiro', x: 280, y: 205, affection: 1 },

  // MINHA CASA — JARDIM
  { id: 'obj_jrd_tree', catalogId: 'park_tree', locationId: 'home', roomId: 'jardim', x: 140, y: 225 },
  { id: 'obj_jrd_bench', catalogId: 'bench', locationId: 'home', roomId: 'jardim', x: 325, y: 270, occupiedBy: null },
  { id: 'obj_jrd_flowers', catalogId: 'flower_bed', locationId: 'home', roomId: 'jardim', x: 845, y: 245 },
  { id: 'obj_jrd_dog', catalogId: 'dog_pipoca', locationId: 'home', roomId: 'jardim', x: 525, y: 410, affection: 1 },
  { id: 'obj_jrd_ball', catalogId: 'ball', locationId: 'home', roomId: 'jardim', x: 645, y: 445 },
  { id: 'obj_jrd_bunny', catalogId: 'bunny_pompom', locationId: 'home', roomId: 'jardim', x: 775, y: 395, affection: 1 },

  // 2. PADARIA — FACHADA
  { id: 'obj_pad_fac_sign', catalogId: 'bakery_sign', locationId: 'bakery', roomId: 'fachada_padaria', x: 180, y: 315 },
  { id: 'obj_pad_fac_door', catalogId: 'door_wood', locationId: 'bakery', roomId: 'fachada_padaria', x: 465, y: 195, isOpen: false },
  { id: 'obj_pad_fac_flower', catalogId: 'flower_bed', locationId: 'bakery', roomId: 'fachada_padaria', x: 300, y: 270 },
  { id: 'obj_pad_fac_table', catalogId: 'table_round', locationId: 'bakery', roomId: 'fachada_padaria', x: 710, y: 385 },
  { id: 'obj_pad_fac_chair', catalogId: 'chair', locationId: 'bakery', roomId: 'fachada_padaria', x: 810, y: 390, occupiedBy: null },
  { id: 'obj_pad_fac_crois', catalogId: 'croissant', locationId: 'bakery', roomId: 'fachada_padaria', x: 710, y: 345 },

  // PADARIA — BALCÃO & VITRINE
  { id: 'obj_pad_counter', catalogId: 'bakery_counter', locationId: 'bakery', roomId: 'balcao', x: 205, y: 255 },
  { id: 'obj_pad_reg', catalogId: 'cash_register', locationId: 'bakery', roomId: 'balcao', x: 205, y: 210, isOpen: false },
  { id: 'obj_pad_vitrine', catalogId: 'vitrine', locationId: 'bakery', roomId: 'balcao', x: 420, y: 245, isOpen: false },
  { id: 'obj_pad_cake', catalogId: 'strawberry_cake', locationId: 'bakery', roomId: 'balcao', x: 395, y: 210 },
  { id: 'obj_pad_crois', catalogId: 'croissant', locationId: 'bakery', roomId: 'balcao', x: 455, y: 215 },
  { id: 'obj_pad_shelf', catalogId: 'market_shelf', locationId: 'bakery', roomId: 'balcao', x: 650, y: 215 },
  { id: 'obj_pad_bread', catalogId: 'bread_loaf', locationId: 'bakery', roomId: 'balcao', x: 630, y: 190 },
  { id: 'obj_pad_table', catalogId: 'table_round', locationId: 'bakery', roomId: 'balcao', x: 805, y: 395 },
  { id: 'obj_pad_chair', catalogId: 'chair', locationId: 'bakery', roomId: 'balcao', x: 895, y: 400, occupiedBy: null },

  // PADARIA — COZINHA & FORNO
  { id: 'obj_pad_fridge', catalogId: 'fridge', locationId: 'bakery', roomId: 'forno_padaria', x: 135, y: 210, isOpen: false },
  { id: 'obj_pad_oven', catalogId: 'bakery_oven', locationId: 'bakery', roomId: 'forno_padaria', x: 300, y: 215, isOn: false, cookingSlots: [] },
  { id: 'obj_pad_sink', catalogId: 'sink', locationId: 'bakery', roomId: 'forno_padaria', x: 450, y: 215, isOn: false },
  { id: 'obj_pad_utensils', catalogId: 'utensil_rack', locationId: 'bakery', roomId: 'forno_padaria', x: 600, y: 185 },
  { id: 'obj_pad_table2', catalogId: 'table_round', locationId: 'bakery', roomId: 'forno_padaria', x: 645, y: 380 },
  { id: 'obj_pad_bowl', catalogId: 'mixing_bowl', locationId: 'bakery', roomId: 'forno_padaria', x: 645, y: 340 },
  { id: 'obj_pad_flour', catalogId: 'flour', locationId: 'bakery', roomId: 'forno_padaria', x: 585, y: 342 },
  { id: 'obj_pad_choco', catalogId: 'chocolate', locationId: 'bakery', roomId: 'forno_padaria', x: 705, y: 342 },
  { id: 'obj_pad_cheese', catalogId: 'cheese', locationId: 'bakery', roomId: 'forno_padaria', x: 800, y: 410 },
  { id: 'obj_pad_egg', catalogId: 'egg', locationId: 'bakery', roomId: 'forno_padaria', x: 855, y: 410 },

  // PADARIA — MESINHAS
  { id: 'obj_pad_m_table1', catalogId: 'table_round', locationId: 'bakery', roomId: 'mesas_padaria', x: 310, y: 375 },
  { id: 'obj_pad_m_chair1', catalogId: 'chair', locationId: 'bakery', roomId: 'mesas_padaria', x: 220, y: 380, occupiedBy: null },
  { id: 'obj_pad_m_chair2', catalogId: 'chair', locationId: 'bakery', roomId: 'mesas_padaria', x: 405, y: 380, occupiedBy: null },
  { id: 'obj_pad_m_pancake', catalogId: 'pancakes', locationId: 'bakery', roomId: 'mesas_padaria', x: 310, y: 335 },
  { id: 'obj_pad_m_table2', catalogId: 'table_round', locationId: 'bakery', roomId: 'mesas_padaria', x: 620, y: 380 },
  { id: 'obj_pad_m_chair3', catalogId: 'chair', locationId: 'bakery', roomId: 'mesas_padaria', x: 715, y: 385, occupiedBy: null },
  { id: 'obj_pad_m_cupcake', catalogId: 'choco_cupcake', locationId: 'bakery', roomId: 'mesas_padaria', x: 620, y: 340 },
  { id: 'obj_pad_m_plant', catalogId: 'plant', locationId: 'bakery', roomId: 'mesas_padaria', x: 840, y: 220 },
  { id: 'obj_pad_m_lamp', catalogId: 'lamp', locationId: 'bakery', roomId: 'mesas_padaria', x: 140, y: 215, isOn: true },

  // 3. PARQUE — PARQUINHO
  { id: 'obj_prk_tree1', catalogId: 'park_tree', locationId: 'park', roomId: 'parquinho', x: 120, y: 205 },
  { id: 'obj_prk_slide', catalogId: 'slide', locationId: 'park', roomId: 'parquinho', x: 280, y: 245, occupiedBy: null },
  { id: 'obj_prk_sandbox', catalogId: 'sandbox', locationId: 'park', roomId: 'parquinho', x: 470, y: 420 },
  { id: 'obj_prk_bucket', catalogId: 'sand_bucket', locationId: 'park', roomId: 'parquinho', x: 470, y: 405 },
  { id: 'obj_prk_swing', catalogId: 'swing', locationId: 'park', roomId: 'parquinho', x: 680, y: 235, occupiedBy: null },
  { id: 'obj_prk_ball', catalogId: 'ball', locationId: 'park', roomId: 'parquinho', x: 830, y: 455 },
  { id: 'obj_prk_flowers', catalogId: 'flower_bed', locationId: 'park', roomId: 'parquinho', x: 880, y: 235 },
  { id: 'obj_prk_dog', catalogId: 'dog_pipoca', locationId: 'park', roomId: 'parquinho', x: 785, y: 410, affection: 1 },

  // PARQUE — PIQUENIQUE
  { id: 'obj_prk_tree2', catalogId: 'park_tree', locationId: 'park', roomId: 'arvores_piquenique', x: 120, y: 205 },
  { id: 'obj_prk_bench', catalogId: 'bench', locationId: 'park', roomId: 'arvores_piquenique', x: 270, y: 265, occupiedBy: null },
  { id: 'obj_prk_picnic', catalogId: 'picnic_table', locationId: 'park', roomId: 'arvores_piquenique', x: 540, y: 365, occupiedBy: null },
  { id: 'obj_prk_basket', catalogId: 'picnic_basket', locationId: 'park', roomId: 'arvores_piquenique', x: 500, y: 325 },
  { id: 'obj_prk_cake', catalogId: 'strawberry_cake', locationId: 'park', roomId: 'arvores_piquenique', x: 565, y: 325 },
  { id: 'obj_prk_straw', catalogId: 'strawberry', locationId: 'park', roomId: 'arvores_piquenique', x: 615, y: 332 },
  { id: 'obj_prk_flowers2', catalogId: 'flower_bed', locationId: 'park', roomId: 'arvores_piquenique', x: 860, y: 245 },
  { id: 'obj_prk_radio', catalogId: 'radio', locationId: 'park', roomId: 'arvores_piquenique', x: 760, y: 430, isOn: false },

  // PARQUE — LAGO & ANIMAIS
  { id: 'obj_prk_tree3', catalogId: 'park_tree', locationId: 'park', roomId: 'lago_animais', x: 885, y: 215 },
  { id: 'obj_prk_bench2', catalogId: 'bench', locationId: 'park', roomId: 'lago_animais', x: 175, y: 255, occupiedBy: null },
  { id: 'obj_prk_duck', catalogId: 'duck_lago', locationId: 'park', roomId: 'lago_animais', x: 430, y: 385, affection: 1 },
  { id: 'obj_prk_bunny', catalogId: 'bunny_pompom', locationId: 'park', roomId: 'lago_animais', x: 685, y: 410, affection: 1 },
  { id: 'obj_prk_cat', catalogId: 'cat_mochi', locationId: 'park', roomId: 'lago_animais', x: 795, y: 390, affection: 1 },
  { id: 'obj_prk_flowers3', catalogId: 'flower_bed', locationId: 'park', roomId: 'lago_animais', x: 745, y: 245 },

  // 4. MERCADO — HORTIFRUTI
  { id: 'obj_mkt_cart1', catalogId: 'shopping_cart', locationId: 'market', roomId: 'corredor_frutas', x: 155, y: 415 },
  { id: 'obj_mkt_shelf1', catalogId: 'market_shelf', locationId: 'market', roomId: 'corredor_frutas', x: 310, y: 225 },
  { id: 'obj_mkt_apple', catalogId: 'apple', locationId: 'market', roomId: 'corredor_frutas', x: 270, y: 198 },
  { id: 'obj_mkt_banana', catalogId: 'banana', locationId: 'market', roomId: 'corredor_frutas', x: 325, y: 198 },
  { id: 'obj_mkt_orange', catalogId: 'orange', locationId: 'market', roomId: 'corredor_frutas', x: 365, y: 242 },
  { id: 'obj_mkt_shelf2', catalogId: 'market_shelf', locationId: 'market', roomId: 'corredor_frutas', x: 560, y: 225 },
  { id: 'obj_mkt_carrot', catalogId: 'carrot', locationId: 'market', roomId: 'corredor_frutas', x: 525, y: 198 },
  { id: 'obj_mkt_lettuce', catalogId: 'lettuce', locationId: 'market', roomId: 'corredor_frutas', x: 580, y: 198 },
  { id: 'obj_mkt_tomato', catalogId: 'tomato', locationId: 'market', roomId: 'corredor_frutas', x: 550, y: 242 },
  { id: 'obj_mkt_basket1', catalogId: 'shopping_basket', locationId: 'market', roomId: 'corredor_frutas', x: 760, y: 415 },
  { id: 'obj_mkt_straw', catalogId: 'strawberry', locationId: 'market', roomId: 'corredor_frutas', x: 840, y: 395 },

  // MERCADO — ALIMENTOS & FRIOS
  { id: 'obj_mkt_fridge1', catalogId: 'market_fridge', locationId: 'market', roomId: 'corredor_frios', x: 215, y: 215, isOpen: false },
  { id: 'obj_mkt_milk', catalogId: 'milk', locationId: 'market', roomId: 'corredor_frios', x: 195, y: 245 },
  { id: 'obj_mkt_juice', catalogId: 'juice_box', locationId: 'market', roomId: 'corredor_frios', x: 245, y: 245 },
  { id: 'obj_mkt_fridge2', catalogId: 'market_fridge', locationId: 'market', roomId: 'corredor_frios', x: 430, y: 215, isOpen: false },
  { id: 'obj_mkt_cheese', catalogId: 'cheese', locationId: 'market', roomId: 'corredor_frios', x: 410, y: 245 },
  { id: 'obj_mkt_egg', catalogId: 'egg', locationId: 'market', roomId: 'corredor_frios', x: 460, y: 245 },
  { id: 'obj_mkt_shelf3', catalogId: 'market_shelf', locationId: 'market', roomId: 'corredor_frios', x: 685, y: 225 },
  { id: 'obj_mkt_flour', catalogId: 'flour', locationId: 'market', roomId: 'corredor_frios', x: 650, y: 198 },
  { id: 'obj_mkt_choco', catalogId: 'chocolate', locationId: 'market', roomId: 'corredor_frios', x: 710, y: 198 },
  { id: 'obj_mkt_bread', catalogId: 'bread_loaf', locationId: 'market', roomId: 'corredor_frios', x: 685, y: 242 },
  { id: 'obj_mkt_basket2', catalogId: 'shopping_basket', locationId: 'market', roomId: 'corredor_frios', x: 845, y: 425 },

  // MERCADO — CAIXA & PAGAMENTO
  { id: 'obj_mkt_checkout', catalogId: 'checkout_counter', locationId: 'market', roomId: 'caixa_mercado', x: 450, y: 315 },
  { id: 'obj_mkt_reg', catalogId: 'cash_register', locationId: 'market', roomId: 'caixa_mercado', x: 495, y: 275, isOpen: false },
  { id: 'obj_mkt_bag', catalogId: 'grocery_bag', locationId: 'market', roomId: 'caixa_mercado', x: 380, y: 280 },
  { id: 'obj_mkt_cart2', catalogId: 'shopping_cart', locationId: 'market', roomId: 'caixa_mercado', x: 225, y: 410 },
  { id: 'obj_mkt_shelf_candy', catalogId: 'market_shelf', locationId: 'market', roomId: 'caixa_mercado', x: 745, y: 225 },
  { id: 'obj_mkt_choco2', catalogId: 'chocolate', locationId: 'market', roomId: 'caixa_mercado', x: 720, y: 198 },
  { id: 'obj_mkt_juice2', catalogId: 'juice_box', locationId: 'market', roomId: 'caixa_mercado', x: 775, y: 198 },
  { id: 'obj_mkt_plant', catalogId: 'plant', locationId: 'market', roomId: 'caixa_mercado', x: 895, y: 220 },

  // 5. ESCOLA — SALA DE AULA
  { id: 'obj_esc_board', catalogId: 'chalkboard', locationId: 'school', roomId: 'sala_aula', x: 485, y: 175 },
  { id: 'obj_esc_desk1', catalogId: 'school_desk', locationId: 'school', roomId: 'sala_aula', x: 310, y: 295, occupiedBy: null },
  { id: 'obj_esc_desk2', catalogId: 'school_desk', locationId: 'school', roomId: 'sala_aula', x: 490, y: 295, occupiedBy: null },
  { id: 'obj_esc_desk3', catalogId: 'school_desk', locationId: 'school', roomId: 'sala_aula', x: 670, y: 295, occupiedBy: null },
  { id: 'obj_esc_shelf', catalogId: 'bookshelf', locationId: 'school', roomId: 'sala_aula', x: 855, y: 215 },
  { id: 'obj_esc_pack', catalogId: 'backpack_prop', locationId: 'school', roomId: 'sala_aula', x: 215, y: 315 },
  { id: 'obj_esc_apple', catalogId: 'apple', locationId: 'school', roomId: 'sala_aula', x: 490, y: 265 },
  { id: 'obj_esc_plant', catalogId: 'plant', locationId: 'school', roomId: 'sala_aula', x: 145, y: 205 },

  // ESCOLA — PÁTIO
  { id: 'obj_esc_p_slide', catalogId: 'slide', locationId: 'school', roomId: 'patio_escola', x: 255, y: 245, occupiedBy: null },
  { id: 'obj_esc_p_bench', catalogId: 'bench', locationId: 'school', roomId: 'patio_escola', x: 540, y: 245, occupiedBy: null },
  { id: 'obj_esc_p_ball', catalogId: 'ball', locationId: 'school', roomId: 'patio_escola', x: 520, y: 405 },
  { id: 'obj_esc_p_tree', catalogId: 'park_tree', locationId: 'school', roomId: 'patio_escola', x: 850, y: 215 },
  { id: 'obj_esc_p_flowers', catalogId: 'flower_bed', locationId: 'school', roomId: 'patio_escola', x: 740, y: 375 },
  { id: 'obj_esc_p_juice', catalogId: 'juice_box', locationId: 'school', roomId: 'patio_escola', x: 540, y: 215 },

  // 6. PRAIA — AREIA & MAR
  { id: 'obj_pra_umb1', catalogId: 'beach_umbrella', locationId: 'beach', roomId: 'areia_mar', x: 265, y: 245 },
  { id: 'obj_pra_umb2', catalogId: 'beach_umbrella', locationId: 'beach', roomId: 'areia_mar', x: 675, y: 245 },
  { id: 'obj_pra_castle', catalogId: 'sandcastle', locationId: 'beach', roomId: 'areia_mar', x: 470, y: 365 },
  { id: 'obj_pra_bucket', catalogId: 'sand_bucket', locationId: 'beach', roomId: 'areia_mar', x: 540, y: 385 },
  { id: 'obj_pra_surf', catalogId: 'surfboard', locationId: 'beach', roomId: 'areia_mar', x: 830, y: 325 },
  { id: 'obj_pra_ball', catalogId: 'ball', locationId: 'beach', roomId: 'areia_mar', x: 350, y: 390 },
  { id: 'obj_pra_sleep', catalogId: 'sleep_bag', locationId: 'beach', roomId: 'areia_mar', x: 265, y: 320, occupiedBy: null },

  // PRAIA — QUIOSQUE
  { id: 'obj_pra_q_counter', catalogId: 'bakery_counter', locationId: 'beach', roomId: 'quiosque_praia', x: 255, y: 245 },
  { id: 'obj_pra_q_juice1', catalogId: 'juice_box', locationId: 'beach', roomId: 'quiosque_praia', x: 235, y: 205 },
  { id: 'obj_pra_q_juice2', catalogId: 'berry_smoothie', locationId: 'beach', roomId: 'quiosque_praia', x: 285, y: 205 },
  { id: 'obj_pra_q_table', catalogId: 'table_round', locationId: 'beach', roomId: 'quiosque_praia', x: 635, y: 355 },
  { id: 'obj_pra_q_chair1', catalogId: 'chair', locationId: 'beach', roomId: 'quiosque_praia', x: 545, y: 360, occupiedBy: null },
  { id: 'obj_pra_q_chair2', catalogId: 'chair', locationId: 'beach', roomId: 'quiosque_praia', x: 725, y: 360, occupiedBy: null },
  { id: 'obj_pra_q_radio', catalogId: 'radio', locationId: 'beach', roomId: 'quiosque_praia', x: 635, y: 315, isOn: false },
];

export const INITIAL_CHARACTER_INSTANCES: CharacterInstance[] = [
  { characterId: 'char_lulu', locationId: 'home', roomId: 'sala', x: 330, y: 395, pose: 'idle', holdingCatalogId: null },
  { characterId: 'char_bento', locationId: 'home', roomId: 'sala', x: 525, y: 410, pose: 'idle', holdingCatalogId: null },
  { characterId: 'char_maya', locationId: 'home', roomId: 'cozinha', x: 430, y: 390, pose: 'idle', holdingCatalogId: null },
  { characterId: 'char_theo', locationId: 'bakery', roomId: 'balcao', x: 520, y: 400, pose: 'idle', holdingCatalogId: null },
  { characterId: 'char_nina', locationId: 'park', roomId: 'parquinho', x: 380, y: 385, pose: 'idle', holdingCatalogId: null },
];

export function getLocationById(id: string): LocationDefinition {
  return TOWN_LOCATIONS.find((loc) => loc.id === id) || TOWN_LOCATIONS[0];
}
