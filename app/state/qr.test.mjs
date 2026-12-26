import assert from 'node:assert/strict';
import test from 'node:test';
import { qrMatrix, qrRuns } from './qr.js';

test('a QR matrix has finder patterns and a dark module', () => {
  const matrix = qrMatrix('HELLO');
  assert.equal(matrix.size, 21);
  assert.equal(matrix.version, 1);
  // Top-left finder: dark border, light ring, dark 3×3 centre.
  assert.equal(matrix.modules[0][0], true);
  assert.equal(matrix.modules[1][1], false);
  assert.equal(matrix.modules[3][3], true);
  assert.equal(matrix.modules[6][6], true);
  // Timing pattern alternates.
  assert.equal(matrix.modules[6][8], true);
  assert.equal(matrix.modules[6][9], false);
  // Dark module beside the lower-left finder.
  assert.equal(matrix.modules[matrix.size - 8][8], true);
});

test('a LAN page URL fits in a QR a phone can scan', () => {
  const url = 'http://192.168.1.9:41234/' + 'a'.repeat(64) + '/';
  const matrix = qrMatrix(url);
  assert.ok(matrix.version >= 5 && matrix.version <= 7, `version ${matrix.version}`);
  assert.equal(matrix.size, matrix.version * 4 + 17);
  const runs = qrRuns(matrix);
  assert.equal(runs.length, matrix.size);
  assert.ok(runs.some((row) => row.length > 0));
  for (const row of runs) {
    for (const run of row) {
      assert.ok(run.w >= 1);
      assert.ok(run.x >= 0 && run.x + run.w <= matrix.size);
    }
  }
});

test('two different URLs make two different matrices', () => {
  const a = qrMatrix('http://192.168.1.9:1/aaa/');
  const b = qrMatrix('http://192.168.1.9:1/bbb/');
  assert.notDeepEqual(a.modules, b.modules);
});
