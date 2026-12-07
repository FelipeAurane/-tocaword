import { AssetMetadata, ExternalAssetPack } from '../types/game';

export const EXTERNAL_LIBRARIES = [
  { name: 'Kenney Assets (CC0)', baseUrl: 'https://kenney.nl/assets', license: 'CC0' },
  { name: 'OpenGameArt (CC0)', baseUrl: 'https://opengameart.org/', license: 'CC0' },
  { name: 'Lucide Icons', baseUrl: 'https://lucide.dev/icons/', license: 'ISC' },
] as const;

export const CORE_ASSET_LIBRARY: AssetMetadata[] = [
  // Characters
  { id: 'ast_char_lulu', name: 'Personagem Lulu', category: 'Characters', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_char_bento', name: 'Personagem Bento', category: 'Characters', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_char_maya', name: 'Personagem Maya', category: 'Characters', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_char_theo', name: 'Personagem Theo', category: 'Characters', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_char_nina', name: 'Personagem Nina', category: 'Characters', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_char_hair_16', name: 'Biblioteca 16 Penteados', category: 'Characters', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_char_face_layers', name: 'Camadas Rosto, Olhos e Boca', category: 'Characters', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },

  // Animals
  { id: 'ast_animal_cat', name: 'Gatinho Mochi', category: 'Animals', size: '68x64', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_animal_dog', name: 'Cachorrinho Pipoca', category: 'Animals', size: '74x68', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_animal_duck', name: 'Patinho do Lago', category: 'Animals', size: '56x52', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_animal_bunny', name: 'Coelhinho Pompom', category: 'Animals', size: '58x66', origin: 'Original SVG/Canvas', license: 'Original' },

  // Clothing
  { id: 'ast_cloth_dress', name: 'Vestidos e Jardineiras', category: 'Clothing', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_cloth_tee', name: 'Camisetas e Blusas', category: 'Clothing', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_cloth_pants', name: 'Calças, Shorts e Saias', category: 'Clothing', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_cloth_theme', name: 'Pijamas, Uniformes, Festa e Praia', category: 'Clothing', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_cloth_shoes', name: 'Tênis, Botas, Sandálias e Pantufas', category: 'Clothing', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_cloth_accessories', name: 'Chapéus, Óculos, Brincos e Colares', category: 'Clothing', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_cloth_backpack', name: 'Mochilas e Bolsas', category: 'Clothing', size: '120x160', origin: 'Original SVG/Canvas', license: 'Original' },

  // Furniture (/assets/furniture)
  { id: 'ast_furn_sofa', name: 'Sofá Aconchegante', category: 'Furniture', size: '180x102', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_bed', name: 'Cama Nuvem', category: 'Furniture', size: '172x114', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_queen_bed', name: 'Cama Quarto Principal', category: 'Furniture', size: '206x126', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_wardrobe', name: 'Guarda-Roupa 2 Portas', category: 'Furniture', size: '114x154', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_bookshelf', name: 'Estante de Livros', category: 'Furniture', size: '108x136', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_chair', name: 'Cadeira e Poltrona Pastel', category: 'Furniture', size: '68x84', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_picnic', name: 'Mesa de Piquenique', category: 'Furniture', size: '166x94', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_bakery_counter', name: 'Balcão da Padaria', category: 'Furniture', size: '150x96', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_market_shelf', name: 'Prateleira do Mercado', category: 'Furniture', size: '154x126', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_checkout', name: 'Balcão Caixa de Mercado', category: 'Furniture', size: '176x96', origin: 'Original SVG/Canvas', license: 'Original' },

  // Interactive (/assets/interactive)
  { id: 'ast_furn_fridge', name: 'Geladeira Pastel', category: 'Interactive', size: '98x152', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_stove', name: 'Fogão da Casa', category: 'Interactive', size: '110x112', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_oven', name: 'Forno da Padaria', category: 'Interactive', size: '130x132', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_int_vitrine', name: 'Vitrine de Doces', category: 'Interactive', size: '160x118', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_int_door', name: 'Porta Mágica Abrir/Fechar', category: 'Interactive', size: '92x152', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_bathtub', name: 'Banheira e Pia com Água', category: 'Interactive', size: '158x94', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_slide', name: 'Escorregador Arco-Íris', category: 'Interactive', size: '174x148', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_furn_swing', name: 'Balanço do Parque', category: 'Interactive', size: '150x154', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_int_sandbox', name: 'Caixa de Areia do Parque', category: 'Interactive', size: '162x86', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_int_market_fridge', name: 'Geladeira Frios Mercado', category: 'Interactive', size: '116x152', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_int_cash_register', name: 'Caixa Registradora', category: 'Interactive', size: '76x66', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_int_cart', name: 'Carrinho de Compras', category: 'Interactive', size: '98x84', origin: 'Original SVG/Canvas', license: 'Original' },

  // Food (/assets/food)
  { id: 'ast_food_flour', name: 'Farinha, Ovos e Leite', category: 'Food', size: '46x56', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_food_strawberry', name: 'Morangos e Chocolate', category: 'Food', size: '44x46', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_food_apple', name: 'Frutas do Mercado (Maçã, Banana, Laranja)', category: 'Food', size: '46x44', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_food_carrot', name: 'Verduras (Cenoura, Alface, Tomate)', category: 'Food', size: '46x46', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_food_cake', name: 'Bolo de Morango & Torta de Maçã', category: 'Food', size: '62x58', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_food_croissant', name: 'Croissant, Pães & Panquecas', category: 'Food', size: '60x50', origin: 'Original SVG/Canvas', license: 'Original' },

  // Decorations & Nature & Props
  { id: 'ast_deco_lamp', name: 'Abajur Lua', category: 'Decorations', size: '62x96', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_deco_plant', name: 'Vaso Monstera', category: 'Decorations', size: '68x92', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_deco_radio', name: 'Vitrola Retrô', category: 'Decorations', size: '74x62', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_deco_sign', name: 'Placa Cardápio da Padaria', category: 'Decorations', size: '76x98', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_nat_tree', name: 'Árvore Frondosa do Parque', category: 'Nature', size: '124x152', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_nat_flowers', name: 'Canteiro de Flores Colorido', category: 'Nature', size: '98x66', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_deco_toy_bear', name: 'Ursinho & Bola Arco-Íris', category: 'Props', size: '56x60', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_prop_utensils', name: 'Utensílios e Tigela de Massa', category: 'Props', size: '96x46', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_prop_picnic_basket', name: 'Cesta Piquenique & Sacola Mercado', category: 'Props', size: '62x58', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_prop_bucket', name: 'Baldinho de Areia & Pá', category: 'Props', size: '48x48', origin: 'Original SVG/Canvas', license: 'Original' },

  // Buildings, Rooms & Environments
  { id: 'ast_bld_home', name: 'Prédio Minha Casa', category: 'Buildings', size: '180x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_bld_bakery', name: 'Prédio Padaria Doce', category: 'Buildings', size: '180x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_bld_park', name: 'Cenário Parque Sol', category: 'Buildings', size: '200x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_bld_market', name: 'Prédio Mercado Frescor', category: 'Buildings', size: '180x160', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_env_house_rooms', name: '6 Cômodos da Casa 2.5D', category: 'Rooms', size: '1180x620', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_env_bakery_rooms', name: '4 Zonas da Padaria 2.5D', category: 'Rooms', size: '1180x620', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_env_park_zones', name: '3 Zonas do Parque 2.5D', category: 'Rooms', size: '1180x620', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_env_market_zones', name: '3 Setores do Mercado 2.5D', category: 'Environments', size: '1180x620', origin: 'Original SVG/Canvas', license: 'Original' },

  // Animations, Interface & Sounds + Kenney CC0
  { id: 'ast_anim_walk_bob', name: 'Animação Caminhar & Pulo', category: 'Animations', size: 'Procedural Tween', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_anim_sparkles', name: 'Partículas de Brilho', category: 'Animations', size: 'Procedural Pool', origin: 'Original SVG/Canvas', license: 'Original' },
  { id: 'ast_ui_lucide', name: 'Conjunto de Ícones Lucide', category: 'Interface', size: '24x24', origin: 'Lucide UI', license: 'ISC', sourceUrl: 'https://lucide.dev/icons/' },
  { id: 'ast_ui_kenney_pack', name: 'Adaptador Spritesheet & SVG Kenney CC0', category: 'Interface', size: '64x64', origin: 'Kenney CC0', license: 'CC0', sourceUrl: 'https://kenney.nl/assets' },
  { id: 'ast_snd_synth', name: 'Efeitos Sonoros Kalimba & Pop', category: 'Sounds', size: 'WebAudio', origin: 'Web Audio Synth', license: 'Original' },
];

export const SAMPLE_KENNEY_CC0_PACK: ExternalAssetPack = {
  packId: 'kenney_cozy_furniture_cc0',
  packName: 'Kenney Cozy Pack (CC0)',
  origin: 'Kenney CC0',
  license: 'CC0',
  assets: [
    {
      id: 'ast_kenney_tea_set',
      name: 'Jogo de Chá CC0',
      category: 'Props',
      size: '48x44',
      origin: 'Kenney CC0',
      license: 'CC0',
      sourceUrl: 'https://kenney.nl/assets',
      packId: 'kenney_cozy_furniture_cc0',
    },
    {
      id: 'ast_kenney_garden_lantern',
      name: 'Lanterna de Jardim CC0',
      category: 'Decorations',
      size: '44x72',
      origin: 'Kenney CC0',
      license: 'CC0',
      sourceUrl: 'https://kenney.nl/assets',
      packId: 'kenney_cozy_furniture_cc0',
    },
  ],
};
