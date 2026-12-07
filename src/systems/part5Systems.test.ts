import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_FAMILIES, DEFAULT_FRIEND_GROUPS, FamilySystem } from './FamilySystem';
import { DEFAULT_RELATIONSHIPS, RelationshipSystem } from './RelationshipSystem';
import { EVENT_TEMPLATES, EventSystem } from './EventSystem';
import { DAILY_MOMENT_PRESETS, StorySystem } from './StorySystem';
import {
  CharacterReactionSystem,
  PAIR_ACTION_LIST,
  PLAYER_ACTION_LIST,
} from './CharacterReactionSystem';
import { AlbumSystem, DEFAULT_ALBUMS } from './AlbumSystem';
import { PhotoSystem } from './PhotoSystem';

test('FamilySystem creates, renames, updates residence, toggles members, and manages friend groups', () => {
  let families = FamilySystem.createFamily(DEFAULT_FAMILIES, {
    name: 'Família Silva',
    memberIds: ['char_theo'],
    residenceLocationId: 'home',
    residenceRoomId: 'dormitorio',
  });
  assert.equal(families.length, 2);
  const silva = families[1];
  assert.equal(silva.residenceRoomId, 'dormitorio');

  families = FamilySystem.renameFamily(families, silva.id, 'Família Sol');
  assert.equal(families[1].name, 'Família Sol');

  families = FamilySystem.toggleFamilyMember(families, silva.id, 'char_nina');
  assert.ok(families[1].memberIds.includes('char_nina'));

  families = FamilySystem.setFamilyResidence(families, silva.id, 'beach', 'areia_mar');
  assert.equal(families[1].residenceLocationId, 'beach');

  let groups = FamilySystem.createFriendGroup(DEFAULT_FRIEND_GROUPS, {
    name: 'Clube da Praia',
    memberIds: ['char_lulu', 'char_nina'],
  });
  assert.equal(groups.length, 2);
  groups = FamilySystem.toggleFriendMember(groups, groups[1].id, 'char_theo');
  assert.ok(groups[1].memberIds.includes('char_theo'));
});

test('RelationshipSystem edits flexible relationships without enforcing rigid structures', () => {
  let rels = RelationshipSystem.setRelationship(
    DEFAULT_RELATIONSHIPS,
    'char_lulu',
    'char_nina',
    'MelhorAmigo'
  );
  assert.equal(
    RelationshipSystem.getRelationshipsForCharacter(rels, 'char_lulu').find(
      (r) => r.charB === 'char_nina'
    )?.label,
    'MelhorAmigo'
  );

  // Update same pair flexibly to Primo
  rels = RelationshipSystem.setRelationship(rels, 'char_lulu', 'char_nina', 'Primo');
  assert.equal(
    RelationshipSystem.getRelationshipsForCharacter(rels, 'char_lulu').find(
      (r) => r.charB === 'char_nina'
    )?.label,
    'Primo'
  );
});

test('EventSystem organizes 8 special activities and spawns event-specific decorations', () => {
  assert.equal(EVENT_TEMPLATES.length, 8);
  const res = EventSystem.organizeEvent([], {
    type: 'birthday',
    title: 'Aniversário da Lulu',
    locationId: 'home',
    roomId: 'sala',
    guestIds: ['char_lulu', 'char_bento'],
  });
  assert.equal(res.events.length, 1);
  assert.equal(res.created.guestIds.length, 2);

  const spawned = EventSystem.buildEventObjects({
    type: 'birthday',
    locationId: 'home',
    roomId: 'sala',
  });
  assert.ok(spawned.some((o) => o.catalogId === 'birthday_cake'));
  assert.ok(spawned.some((o) => o.catalogId === 'balloons'));
  assert.ok(spawned.some((o) => o.catalogId === 'gift_box'));
});

test('StorySystem creates open-ended story scenes and exposes daily life presets', () => {
  assert.ok(DAILY_MOMENT_PRESETS.length >= 6);
  const { stories, created } = StorySystem.createStory([], {
    title: 'Café da Manhã na Padaria',
    locationId: 'bakery',
    roomId: 'cozinha_padaria',
    characterIds: ['char_lulu', 'char_maya'],
    situationNote: 'Preparando croissants quentinhos!',
  });
  assert.equal(stories.length, 1);
  assert.equal(created.locationId, 'bakery');
});

test('CharacterReactionSystem resolves reactions, player actions, and pair interactions', () => {
  assert.ok(PLAYER_ACTION_LIST.length >= 12);
  assert.ok(PAIR_ACTION_LIST.length >= 6);
  assert.equal(CharacterReactionSystem.resolveObjectReaction('gift_open'), 'smile_gift');
  assert.equal(CharacterReactionSystem.resolveObjectReaction('music_player'), 'dance_music');
  assert.equal(CharacterReactionSystem.resolvePairReaction('hug'), 'hug_friend');
  assert.equal(CharacterReactionSystem.resolvePairReaction('gift'), 'smile_gift');
});

test('AlbumSystem and PhotoSystem manage named photo albums and fallback photo migration', () => {
  const { albums, created } = AlbumSystem.createAlbum(DEFAULT_ALBUMS, 'Férias na Praia');
  assert.equal(albums.length, 2);

  const { photos } = PhotoSystem.createPhoto([], {
    albumId: created.id,
    locationId: 'beach',
    roomId: 'areia_mar',
    dataUrl: 'data:image/jpeg;base64,test',
    caption: 'Castelo de Areia',
  });
  assert.equal(AlbumSystem.getPhotosByAlbum(photos, created.id).length, 1);

  const deleted = AlbumSystem.deleteAlbum(albums, photos, created.id);
  assert.equal(deleted.albums.length, 1);
  assert.equal(deleted.photos[0].albumId, DEFAULT_ALBUMS[0].id);
});
