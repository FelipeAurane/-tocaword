import {
  CharacterAnimationState,
  CharacterReactionType,
  PairActionId,
  PlayerActionId,
} from '../types/game';

export interface ReactionDescriptor {
  type: CharacterReactionType;
  animState: CharacterAnimationState;
  particleKey: 'pt_heart' | 'pt_sparkle' | 'pt_note' | 'pt_chat';
  particleCount: number;
  durationMs: number;
  jumpPx: number;
  toastSuffix: string;
}

export const REACTION_MAP: Record<CharacterReactionType, ReactionDescriptor> = {
  smile_gift: {
    type: 'smile_gift',
    animState: 'celebrate',
    particleKey: 'pt_heart',
    particleCount: 8,
    durationMs: 1200,
    jumpPx: 18,
    toastSuffix: 'adorou o presente!',
  },
  celebrate_party: {
    type: 'celebrate_party',
    animState: 'celebrate',
    particleKey: 'pt_sparkle',
    particleCount: 10,
    durationMs: 1200,
    jumpPx: 20,
    toastSuffix: 'está comemorando!',
  },
  surprise: {
    type: 'surprise',
    animState: 'surprised',
    particleKey: 'pt_sparkle',
    particleCount: 6,
    durationMs: 900,
    jumpPx: 12,
    toastSuffix: 'ficou surpreso!',
  },
  wave: {
    type: 'wave',
    animState: 'wave',
    particleKey: 'pt_heart',
    particleCount: 5,
    durationMs: 1100,
    jumpPx: 10,
    toastSuffix: 'acenou com carinho!',
  },
  eat_happy: {
    type: 'eat_happy',
    animState: 'celebrate',
    particleKey: 'pt_heart',
    particleCount: 6,
    durationMs: 1000,
    jumpPx: 12,
    toastSuffix: 'achou uma delícia!',
  },
  pet_animal: {
    type: 'pet_animal',
    animState: 'wave',
    particleKey: 'pt_heart',
    particleCount: 7,
    durationMs: 1000,
    jumpPx: 10,
    toastSuffix: 'fez carinho no bichinho!',
  },
  dance_music: {
    type: 'dance_music',
    animState: 'dance',
    particleKey: 'pt_note',
    particleCount: 7,
    durationMs: 1600,
    jumpPx: 14,
    toastSuffix: 'está dançando no ritmo!',
  },
  hug_friend: {
    type: 'hug_friend',
    animState: 'wave',
    particleKey: 'pt_heart',
    particleCount: 10,
    durationMs: 1300,
    jumpPx: 10,
    toastSuffix: 'deu um abraço apertado!',
  },
  chat_friend: {
    type: 'chat_friend',
    animState: 'wave',
    particleKey: 'pt_chat',
    particleCount: 5,
    durationMs: 1200,
    jumpPx: 6,
    toastSuffix: 'está conversando!',
  },
  play_joy: {
    type: 'play_joy',
    animState: 'celebrate',
    particleKey: 'pt_sparkle',
    particleCount: 8,
    durationMs: 1150,
    jumpPx: 18,
    toastSuffix: 'está se divertindo!',
  },
};

export const PLAYER_ACTION_LIST: { id: PlayerActionId; label: string }[] = [
  { id: 'walk', label: 'Caminhar' },
  { id: 'sit', label: 'Sentar' },
  { id: 'lie', label: 'Deitar' },
  { id: 'sleep', label: 'Dormir' },
  { id: 'eat', label: 'Comer' },
  { id: 'drink', label: 'Beber' },
  { id: 'dance', label: 'Dançar' },
  { id: 'play', label: 'Brincar' },
  { id: 'pet', label: 'Bichinho' },
  { id: 'pickup', label: 'Pegar' },
  { id: 'wave', label: 'Acenar' },
  { id: 'celebrate', label: 'Festejar' },
];

export const PAIR_ACTION_LIST: { id: PairActionId; label: string }[] = [
  { id: 'hug', label: 'Abraçar' },
  { id: 'chat', label: 'Conversar' },
  { id: 'gift', label: 'Entregar Presente' },
  { id: 'play_together', label: 'Brincar Juntos' },
  { id: 'dance_together', label: 'Dançar Juntos' },
  { id: 'sit_together', label: 'Sentar Juntos' },
];

export const CharacterReactionSystem = {
  getDescriptor(type: CharacterReactionType): ReactionDescriptor {
    return REACTION_MAP[type] || REACTION_MAP.wave;
  },

  resolveObjectReaction(interaction: string): CharacterReactionType | null {
    switch (interaction) {
      case 'gift_open':
        return 'smile_gift';
      case 'party_celebrate':
        return 'celebrate_party';
      case 'music_player':
        return 'dance_music';
      case 'pet_animal':
        return 'pet_animal';
      case 'sandbox_play':
      case 'slide':
      case 'swing':
        return 'play_joy';
      default:
        return null;
    }
  },

  resolvePairReaction(pairAction: PairActionId): CharacterReactionType {
    switch (pairAction) {
      case 'hug':
        return 'hug_friend';
      case 'chat':
        return 'chat_friend';
      case 'gift':
        return 'smile_gift';
      case 'dance_together':
        return 'dance_music';
      case 'play_together':
        return 'play_joy';
      case 'sit_together':
      default:
        return 'wave';
    }
  },
};
