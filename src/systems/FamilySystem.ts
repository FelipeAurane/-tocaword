import { FamilyGroup, FriendGroup, LocationId } from '../types/game';

export const FAMILY_COLORS = [
  '#FF6B7A',
  '#54B8FF',
  '#4CD1A2',
  '#FFB830',
  '#9E7BFF',
  '#FF85B3',
];

export const DEFAULT_FAMILIES: FamilyGroup[] = [
  {
    id: 'fam_lulu',
    name: 'Família da Lulu',
    memberIds: ['char_lulu', 'char_bento', 'char_maya'],
    residenceLocationId: 'home',
    residenceRoomId: 'sala',
    color: '#FF6B7A',
  },
];

export const DEFAULT_FRIEND_GROUPS: FriendGroup[] = [
  {
    id: 'grp_turma',
    name: 'Turma da Cidade',
    memberIds: ['char_lulu', 'char_theo', 'char_nina'],
    color: '#54B8FF',
  },
];

export const FamilySystem = {
  createFamily(
    families: FamilyGroup[],
    params: {
      name: string;
      memberIds?: string[];
      residenceLocationId?: LocationId;
      residenceRoomId?: string;
      color?: string;
    }
  ): FamilyGroup[] {
    const cleanName = params.name.trim() || `Família ${families.length + 1}`;
    const newFamily: FamilyGroup = {
      id: `fam_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name: cleanName,
      memberIds: Array.from(new Set(params.memberIds || [])),
      residenceLocationId: params.residenceLocationId || 'home',
      residenceRoomId: params.residenceRoomId || 'sala',
      color: params.color || FAMILY_COLORS[families.length % FAMILY_COLORS.length],
    };
    return [...families, newFamily];
  },

  renameFamily(families: FamilyGroup[], familyId: string, nextName: string): FamilyGroup[] {
    const trimmed = nextName.trim();
    if (!trimmed) return families;
    return families.map((f) => (f.id === familyId ? { ...f, name: trimmed } : f));
  },

  setFamilyResidence(
    families: FamilyGroup[],
    familyId: string,
    locationId: LocationId,
    roomId: string
  ): FamilyGroup[] {
    return families.map((f) =>
      f.id === familyId
        ? { ...f, residenceLocationId: locationId, residenceRoomId: roomId }
        : f
    );
  },

  toggleFamilyMember(families: FamilyGroup[], familyId: string, characterId: string): FamilyGroup[] {
    return families.map((f) => {
      if (f.id !== familyId) return f;
      const exists = f.memberIds.includes(characterId);
      return {
        ...f,
        memberIds: exists
          ? f.memberIds.filter((id) => id !== characterId)
          : [...f.memberIds, characterId],
      };
    });
  },

  deleteFamily(families: FamilyGroup[], familyId: string): FamilyGroup[] {
    return families.filter((f) => f.id !== familyId);
  },

  createFriendGroup(
    groups: FriendGroup[],
    params: { name: string; memberIds?: string[]; color?: string }
  ): FriendGroup[] {
    const cleanName = params.name.trim() || `Grupo de Amigos ${groups.length + 1}`;
    const next: FriendGroup = {
      id: `grp_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name: cleanName,
      memberIds: Array.from(new Set(params.memberIds || [])),
      color: params.color || FAMILY_COLORS[(groups.length + 1) % FAMILY_COLORS.length],
    };
    return [...groups, next];
  },

  toggleFriendMember(groups: FriendGroup[], groupId: string, characterId: string): FriendGroup[] {
    return groups.map((g) => {
      if (g.id !== groupId) return g;
      const exists = g.memberIds.includes(characterId);
      return {
        ...g,
        memberIds: exists
          ? g.memberIds.filter((id) => id !== characterId)
          : [...g.memberIds, characterId],
      };
    });
  },

  deleteFriendGroup(groups: FriendGroup[], groupId: string): FriendGroup[] {
    return groups.filter((g) => g.id !== groupId);
  },
};
