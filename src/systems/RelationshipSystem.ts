import { CharacterRelationship, RelationType } from '../types/game';

export const RELATION_LABELS: Record<RelationType, string> = {
  Mae: 'Mãe',
  Pai: 'Pai',
  Irma: 'Irmã',
  Irmao: 'Irmão',
  Avo: 'Avô',
  Ava: 'Avó',
  Primo: 'Primo/a',
  Tio: 'Tio/a',
  Cuidador: 'Cuidador/a',
  MelhorAmigo: 'Melhor Amigo/a',
  Amigo: 'Amigo/a',
  Colega: 'Colega',
};

export const RELATION_OPTIONS: { id: RelationType; label: string }[] = (
  Object.keys(RELATION_LABELS) as RelationType[]
).map((id) => ({ id, label: RELATION_LABELS[id] }));

export const DEFAULT_RELATIONSHIPS: CharacterRelationship[] = [
  { id: 'rel_1', charA: 'char_lulu', charB: 'char_bento', label: 'Irma' },
  { id: 'rel_2', charA: 'char_bento', charB: 'char_lulu', label: 'Irmao' },
  { id: 'rel_3', charA: 'char_maya', charB: 'char_lulu', label: 'Cuidador' },
  { id: 'rel_4', charA: 'char_lulu', charB: 'char_nina', label: 'MelhorAmigo' },
];

export const RelationshipSystem = {
  setRelationship(
    relationships: CharacterRelationship[],
    charA: string,
    charB: string,
    label: RelationType
  ): CharacterRelationship[] {
    if (!charA || !charB || charA === charB) return relationships;
    const existingIdx = relationships.findIndex(
      (r) => r.charA === charA && r.charB === charB
    );
    if (existingIdx >= 0) {
      return relationships.map((r, idx) => (idx === existingIdx ? { ...r, label } : r));
    }
    const created: CharacterRelationship = {
      id: `rel_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      charA,
      charB,
      label,
    };
    return [...relationships, created];
  },

  removeRelationship(
    relationships: CharacterRelationship[],
    relationshipId: string
  ): CharacterRelationship[] {
    return relationships.filter((r) => r.id !== relationshipId);
  },

  getRelationshipsForCharacter(
    relationships: CharacterRelationship[],
    characterId: string
  ): CharacterRelationship[] {
    return relationships.filter(
      (r) => r.charA === characterId || r.charB === characterId
    );
  },

  formatRelationLabel(label: RelationType): string {
    return RELATION_LABELS[label] || label;
  },
};
