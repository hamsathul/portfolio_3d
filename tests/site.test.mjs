import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { filterProjects } from '../src/filter.js';
import { featured, services } from '../src/data/profile.js';

const projects = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url)));
const slugs = new Set(projects.map((p) => p.slug));

test('project slugs are unique', () => assert.equal(slugs.size, projects.length));

test('every project has the text its page needs', () => {
  for (const p of projects) {
    for (const key of ['name', 'line', 'group', 'sector', 'status', 'platforms', 'languages', 'about']) assert.ok(p[key], `${p.slug}: ${key}`);
    assert.ok(p.features.length && p.stack.length, p.slug);
    assert.doesNotMatch(JSON.stringify(p), /…|more AI features/, p.slug);
  }
});

test('every image exists in both sizes', () => {
  for (const s of projects.flatMap((p) => p.shots))
    for (const size of ['', '-sm']) assert.ok(existsSync(new URL(`../public/shots/${s.src}${size}.webp`, import.meta.url)), s.src);
});

test('home page links point at real projects', () => {
  for (const slug of [...featured.map((f) => f.slug), ...services.flatMap((s) => s.examples)]) assert.ok(slugs.has(slug), slug);
});

test('filter combines words, group and live status', () => {
  assert.equal(filterProjects(projects, {}).length, projects.length);
  assert.ok(filterProjects(projects, { query: 'real estate WHATSAPP' }).some((p) => p.slug === 'alif-crm'));
  assert.ok(filterProjects(projects, { group: 'Websites', liveOnly: true }).every((p) => p.group === 'Websites' && p.status === 'Live'));
  assert.equal(filterProjects(projects, { query: 'zzzz' }).length, 0);
});

test('every avatar pose has its animations and a still picture', async () => {
  const { existsSync } = await import('node:fs');
  const { poses } = await import('../src/poses.js');
  for (const [name, { clips }] of Object.entries(poses)) {
    if (name !== 'desk') assert.ok(existsSync(`public/poses/${name}.webp`), name);
    for (const clip of clips) assert.ok(existsSync(`public/animations/${clip}.fbx`), clip);
  }
});
