import { EventType, LocationId, OrganizedEvent, WorldObject } from '../types/game';

export interface EventTemplate {
  type: EventType;
  name: string;
  description: string;
  color: string;
  defaultLocationId: LocationId;
  defaultRoomId: string;
  itemIds: string[];
}

export const EVENT_TEMPLATES: EventTemplate[] = [
  {
    type: 'birthday',
    name: 'Aniversário',
    description: 'Bolo com velinhas, balões, presentes, faixa e mesa de festa!',
    color: '#FF6B7A',
    defaultLocationId: 'home',
    defaultRoomId: 'sala',
    itemIds: ['party_banner', 'party_table', 'birthday_cake', 'balloons', 'gift_box', 'gift_box', 'radio'],
  },
  {
    type: 'party',
    name: 'Festa Colorida',
    description: 'Música animada, cupcakes, balões e muita dança!',
    color: '#9E7BFF',
    defaultLocationId: 'home',
    defaultRoomId: 'sala',
    itemIds: ['party_banner', 'balloons', 'party_table', 'choco_cupcake', 'juice_box', 'radio'],
  },
  {
    type: 'picnic',
    name: 'Piquenique',
    description: 'Cesta de lanches, toalha, frutas e tarde ao ar livre.',
    color: '#4CD1A2',
    defaultLocationId: 'park',
    defaultRoomId: 'arvores_piquenique',
    itemIds: ['picnic_table', 'picnic_basket', 'strawberry_cake', 'strawberry', 'apple', 'juice_box'],
  },
  {
    type: 'pajama_party',
    name: 'Festa do Pijama',
    description: 'Sacos de dormir, ursinhos, luminária aconchegante e histórias!',
    color: '#6D8CFF',
    defaultLocationId: 'home',
    defaultRoomId: 'dormitorio',
    itemIds: ['sleep_bag', 'sleep_bag', 'toy_bear', 'lamp', 'pancakes', 'berry_smoothie'],
  },
  {
    type: 'outing',
    name: 'Passeio na Cidade',
    description: 'Um passeio livre para explorar a padaria, escola ou parque.',
    color: '#FFB830',
    defaultLocationId: 'bakery',
    defaultRoomId: 'fachada_padaria',
    itemIds: ['croissant', 'choco_cupcake', 'ball', 'backpack_prop'],
  },
  {
    type: 'family_reunion',
    name: 'Reunião Familiar',
    description: 'Mesa farta para reunir toda a família sem pressa.',
    color: '#FF9E58',
    defaultLocationId: 'home',
    defaultRoomId: 'cozinha',
    itemIds: ['party_table', 'apple_pie', 'bread_loaf', 'juice_box', 'flower_bed'],
  },
  {
    type: 'beach_day',
    name: 'Dia de Praia',
    description: 'Guarda-sol, castelo de areia, prancha e suco geladinho!',
    color: '#3EC6FF',
    defaultLocationId: 'beach',
    defaultRoomId: 'areia_mar',
    itemIds: ['beach_umbrella', 'sandcastle', 'surfboard', 'sand_bucket', 'juice_box', 'ball'],
  },
  {
    type: 'friends_visit',
    name: 'Visita de Amigos',
    description: 'Receba amigos com presentes, brinquedos e música!',
    color: '#FF85B3',
    defaultLocationId: 'home',
    defaultRoomId: 'sala',
    itemIds: ['gift_box', 'toy_bear', 'ball', 'strawberry_cake', 'radio'],
  },
];

export function getEventTemplate(type: EventType): EventTemplate {
  return EVENT_TEMPLATES.find((t) => t.type === type) || EVENT_TEMPLATES[0];
}

export const EventSystem = {
  organizeEvent(
    events: OrganizedEvent[],
    params: {
      type: EventType;
      title?: string;
      locationId: LocationId;
      roomId: string;
      guestIds: string[];
    }
  ): { events: OrganizedEvent[]; created: OrganizedEvent } {
    const tpl = getEventTemplate(params.type);
    const created: OrganizedEvent = {
      id: `evt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      type: params.type,
      title: params.title?.trim() || tpl.name,
      locationId: params.locationId,
      roomId: params.roomId,
      guestIds: Array.from(new Set(params.guestIds)),
      createdAt: Date.now(),
    };
    return {
      events: [created, ...events],
      created,
    };
  },

  deleteEvent(events: OrganizedEvent[], eventId: string): OrganizedEvent[] {
    return events.filter((e) => e.id !== eventId);
  },

  buildEventObjects(params: {
    type: EventType;
    locationId: LocationId;
    roomId: string;
  }): WorldObject[] {
    const tpl = getEventTemplate(params.type);
    const stamp = Date.now();
    const layoutCoords = [
      { x: 495, y: 175 },
      { x: 495, y: 315 },
      { x: 495, y: 278 },
      { x: 255, y: 215 },
      { x: 380, y: 355 },
      { x: 615, y: 355 },
      { x: 745, y: 295 },
    ];

    return tpl.itemIds.map((catalogId, idx) => {
      const pos = layoutCoords[idx % layoutCoords.length];
      return {
        id: `obj_evt_${stamp}_${idx}`,
        catalogId,
        locationId: params.locationId,
        roomId: params.roomId,
        x: pos.x + (idx >= layoutCoords.length ? 36 : 0),
        y: pos.y + (idx >= layoutCoords.length ? 26 : 0),
        isOn: catalogId === 'radio' || catalogId === 'lamp',
        isOpen: false,
        rotation: 0,
      };
    });
  },
};
