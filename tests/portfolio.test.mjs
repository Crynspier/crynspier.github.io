import assert from 'node:assert/strict';
import test from 'node:test';
import { chladniValue, generateChladniSvgPath } from '../src/scripts/chladni-math.ts';
import { FLAGSHIP_PROJECTS, NPM_PRIMITIVES } from '../src/data/projects.ts';

test('chladniValue is symmetric across diagonal and mode order', () => {
  const samples = [
    [-0.75, 0.3],
    [0.12, -0.64],
    [0.8, 0.25],
    [0, 0.5],
  ];

  for (const [x, y] of samples) {
    assert.ok(Math.abs(chladniValue(x, y, 2, 5) - chladniValue(y, x, 2, 5)) < 1e-12);
    assert.ok(Math.abs(chladniValue(x, y, 2, 5) - chladniValue(x, y, 5, 2)) < 1e-12);
  }
});

test('all flagship projects define unique modes and produce valid Chladni SVG paths', () => {
  const ids = new Set();
  const modeKeys = new Set();

  assert.ok(FLAGSHIP_PROJECTS.length >= 10);

  for (const project of FLAGSHIP_PROJECTS) {
    assert.ok(!ids.has(project.id), `duplicate project id: ${project.id}`);
    ids.add(project.id);

    const [m, n] = project.mode;
    const key = [Math.min(m, n), Math.max(m, n)].join(':');
    assert.ok(!modeKeys.has(key), `duplicate Chladni mode ${m}x${n} on ${project.id}`);
    modeKeys.add(key);

    assert.ok(project.links.length > 0, `${project.id} must expose at least one public link`);
    for (const link of project.links) {
      assert.match(link.href, /^https:\/\//);
    }

    const svgPath = generateChladniSvgPath(m, n, 100, 10, 32);
    assert.ok(svgPath.startsWith('M'), `${project.id} SVG path must start with M`);
    assert.ok(svgPath.includes('L'), `${project.id} SVG path must contain polyline segments`);
    assert.ok(svgPath.length > 100, `${project.id} SVG path appears degenerate`);
  }
});

test('npm primitives have unique names and valid https links', () => {
  const names = new Set();
  for (const pkg of NPM_PRIMITIVES) {
    assert.ok(!names.has(pkg.name), `duplicate npm package: ${pkg.name}`);
    names.add(pkg.name);
    assert.match(pkg.npm, /^https:\/\/www\.npmjs\.com\/package\//);
    assert.match(pkg.repo, /^https:\/\/github\.com\/Crynspier\//);
  }
});
