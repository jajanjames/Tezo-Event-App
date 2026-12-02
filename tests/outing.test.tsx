import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App';
import {
  FACILITY_ZONES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_GALLERY,
  INITIAL_MEMBERS,
  INITIAL_SCHEDULE,
  INITIAL_SCORE_RECORDS,
  INITIAL_TEAMS,
  OUTING_META,
  OUTING_PHOTOS,
  PACKING_CHECKLIST,
  ROUTE_CHECKPOINTS,
  THEME_DATA,
} from '../src/data/initialOutingData';

const EXPECTED_TEAMS: Array<{
  id: string;
  name: string;
  captain: string;
  totalCount: number;
  expectedPoints: number;
}> = [
  { id: 'team-01', name: 'Kiraak Crew', captain: 'Sudheer Yedunuri', totalCount: 14, expectedPoints: 260 },
  { id: 'team-02', name: 'Tezo Mafia', captain: 'Santhosh Samudrala', totalCount: 14, expectedPoints: 255 },
  { id: 'team-03', name: 'Dune Palyam', captain: 'Hasnu Zama', totalCount: 14, expectedPoints: 240 },
  { id: 'team-04', name: 'Tezo Samrat', captain: 'Srinivas Anumala', totalCount: 13, expectedPoints: 225 },
  { id: 'team-05', name: 'Goonies Gone Wild', captain: 'Mahesh Bonala', totalCount: 12, expectedPoints: 210 },
  { id: 'team-06', name: 'Thaggedhe Le', captain: 'Liyakhath', totalCount: 13, expectedPoints: 195 },
];

function resolveLocalAssetPath(urlPath: string): string {
  const clean = urlPath.startsWith('/') ? urlPath.slice(1) : urlPath;
  if (clean.startsWith('assets/')) {
    return path.resolve(process.cwd(), 'public', clean);
  }
  return path.resolve(process.cwd(), clean);
}

test('teams metadata, rosters, and colors match the 6-team, 80-attendee specification', () => {
  assert.equal(OUTING_META.totalTeams, 6);
  assert.equal(OUTING_META.totalAttendees, 80);
  assert.equal(OUTING_META.kickoffIsoDate, '2026-12-12T07:00:00');
  assert.equal(INITIAL_TEAMS.length, 6);
  assert.equal(INITIAL_MEMBERS.length, 80);

  for (const expected of EXPECTED_TEAMS) {
    const team = INITIAL_TEAMS.find((t) => t.id === expected.id);
    assert.ok(team, `Missing team ${expected.id}`);
    assert.equal(team.name, expected.name);
    assert.match(team.accentHex, /^#[0-9A-Fa-f]{6}$/);
    assert.match(team.gradientFrom, /^#[0-9A-Fa-f]{6}$/);
    assert.match(team.gradientTo, /^#[0-9A-Fa-f]{6}$/);

    const squad = INITIAL_MEMBERS.filter((m) => m.teamId === expected.id);
    assert.equal(
      squad.length,
      expected.totalCount,
      `Unexpected headcount for ${expected.name}`
    );

    const captains = squad.filter((m) => m.isCaptain);
    assert.equal(captains.length, 1, `Expected 1 captain in ${expected.name}`);
    assert.equal(captains[0].name, expected.captain);
    assert.equal(team.captainId, captains[0].id);

    const scoreSum = INITIAL_SCORE_RECORDS
      .filter((r) => r.teamId === expected.id)
      .reduce((sum, r) => sum + r.points, team.basePoints);
    assert.equal(scoreSum, expected.expectedPoints);
  }
});

test('Dune Palyam includes Jajan James first and Aamir last without duplicates', () => {
  const duneMembers = INITIAL_MEMBERS.filter(
    (m) => m.teamId === 'team-03' && !m.isCaptain
  );
  assert.equal(duneMembers[0]?.name, 'Jajan James');
  assert.equal(duneMembers[duneMembers.length - 1]?.name, 'Aamir');

  const memberIds = new Set(INITIAL_MEMBERS.map((m) => m.id));
  const empIds = new Set(INITIAL_MEMBERS.map((m) => m.employeeId));
  const names = new Set(INITIAL_MEMBERS.map((m) => m.name.toLowerCase()));

  assert.equal(memberIds.size, INITIAL_MEMBERS.length);
  assert.equal(empIds.size, INITIAL_MEMBERS.length);
  assert.equal(names.size, INITIAL_MEMBERS.length);
});

test('schedule, venue zones, packing checklist, and announcements have valid structure', () => {
  const days = new Set(INITIAL_SCHEDULE.map((s) => s.day));
  assert.deepEqual([...days].sort(), ['Day 1', 'Day 2']);
  assert.equal(INITIAL_SCHEDULE.length, 13);
  assert.equal(new Set(INITIAL_SCHEDULE.map((s) => s.id)).size, INITIAL_SCHEDULE.length);
  assert.ok(INITIAL_SCHEDULE.filter((s) => s.isHappeningNow).length <= 1);
  assert.equal(INITIAL_SCHEDULE[0]?.startTime, '07:00 AM');
  assert.ok(INITIAL_SCHEDULE[0]?.title.includes('Fuel Up!'));
  assert.equal(INITIAL_SCHEDULE[INITIAL_SCHEDULE.length - 1]?.startTime, '11:00 AM');
  assert.ok(INITIAL_SCHEDULE[INITIAL_SCHEDULE.length - 1]?.title.includes('Wrap Up!'));

  assert.equal(new Set(FACILITY_ZONES.map((z) => z.id)).size, FACILITY_ZONES.length);
  assert.equal(new Set(PACKING_CHECKLIST.map((p) => p.id)).size, PACKING_CHECKLIST.length);
  assert.equal(ROUTE_CHECKPOINTS.length, 4);

  const validModules = new Set([
    'overview',
    'info',
    'theme',
    'destination',
    'schedule',
    'teams',
    'captains',
    'leaderboard',
    'gallery',
    'announcements',
  ]);
  for (const ann of INITIAL_ANNOUNCEMENTS) {
    if (ann.relatedModule) {
      assert.ok(validModules.has(ann.relatedModule));
    }
    assert.ok(!ann.message.includes('Team 08'), 'Stale Team 08 reference in announcement');
  }
});

test('score records, gallery, and posters have valid foreign keys and no stale 8-team references', () => {
  const teamIds = new Set(INITIAL_TEAMS.map((t) => t.id));

  for (const score of INITIAL_SCORE_RECORDS) {
    assert.ok(teamIds.has(score.teamId), `Invalid teamId ${score.teamId} in score ${score.id}`);
    assert.ok(Number.isFinite(score.points) && score.points > 0);
  }

  for (const item of INITIAL_GALLERY) {
    assert.ok(
      item.teamId === 'all' || teamIds.has(item.teamId),
      `Invalid teamId ${item.teamId} in gallery ${item.id}`
    );
    assert.ok(!item.imageSrc.includes('image_511715e9.png'), 'Stale 8-team poster in gallery');
  }

  for (const poster of THEME_DATA.posters) {
    assert.ok(!poster.imageSrc.includes('image_511715e9.png'), 'Stale 8-team poster in theme posters');
  }
});

test('all referenced local image assets exist on disk', () => {
  const urls = new Set<string>([
    ...Object.values(OUTING_PHOTOS),
    OUTING_META.officialPosterUrl,
    OUTING_META.resortHeroPhotoUrl,
    ...THEME_DATA.posters.map((p) => p.imageSrc),
    ...FACILITY_ZONES.map((z) => z.imageSrc).filter((v): v is string => Boolean(v)),
    ...INITIAL_TEAMS.map((t) => t.imageSrc).filter((v): v is string => Boolean(v)),
    ...INITIAL_GALLERY.map((g) => g.imageSrc),
  ]);

  for (const url of urls) {
    const filePath = resolveLocalAssetPath(url);
    assert.ok(fs.existsSync(filePath), `Missing referenced asset: ${url} (${filePath})`);
  }
});

test('App renders cleanly in SSR without window or localStorage', () => {
  const html = renderToStaticMarkup(React.createElement(App));
  assert.ok(html.includes('Feel the Vibe.'));
  assert.ok(html.includes('Kiraak Crew'));
  assert.ok(html.includes('Championship Points Race'));
  assert.ok(html.includes('Fuel Up!'));
  assert.ok(html.includes('Event Info'));
});
