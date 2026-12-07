import { LocationId, StoryScene } from '../types/game';

export interface DailyMomentPreset {
  id: string;
  label: string;
  locationId: LocationId;
  roomId: string;
  note: string;
}

export const DAILY_MOMENT_PRESETS: DailyMomentPreset[] = [
  { id: 'wake', label: 'Acordar no Quarto', locationId: 'home', roomId: 'quarto', note: 'Hora de acordar e espreguiçar!' },
  { id: 'dorm', label: 'Dormir no Dormitório', locationId: 'home', roomId: 'dormitorio', note: 'Noite tranquila com histórias no dormitório.' },
  { id: 'cook', label: 'Preparar Refeição', locationId: 'home', roomId: 'cozinha', note: 'Cozinhar e comer juntos na cozinha.' },
  { id: 'bath', label: 'Tomar Banho', locationId: 'home', roomId: 'banheiro', note: 'Banho de espuma com o patinho!' },
  { id: 'school', label: 'Ir à Escola', locationId: 'school', roomId: 'sala_aula', note: 'Aprender, desenhar e brincar no pátio!' },
  { id: 'beach', label: 'Dia de Praia', locationId: 'beach', roomId: 'areia_mar', note: 'Castelos de areia e sol na praia!' },
  { id: 'pets', label: 'Cuidar dos Animais', locationId: 'park', roomId: 'lago_animais', note: 'Brincar e dar carinho aos bichinhos.' },
  { id: 'visit', label: 'Visitar Amigos', locationId: 'home', roomId: 'sala', note: 'Receber os amigos para brincar e conversar.' },
];

export const StorySystem = {
  createStory(
    stories: StoryScene[],
    params: {
      title: string;
      locationId: LocationId;
      roomId: string;
      characterIds: string[];
      situationNote?: string;
    }
  ): { stories: StoryScene[]; created: StoryScene } {
    const created: StoryScene = {
      id: `story_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      title: params.title.trim() || `História ${stories.length + 1}`,
      locationId: params.locationId,
      roomId: params.roomId,
      characterIds: Array.from(new Set(params.characterIds)),
      situationNote: params.situationNote?.trim() || 'Aventura livre no Lulu World!',
      createdAt: Date.now(),
    };
    return {
      stories: [created, ...stories],
      created,
    };
  },

  deleteStory(stories: StoryScene[], storyId: string): StoryScene[] {
    return stories.filter((s) => s.id !== storyId);
  },
};
