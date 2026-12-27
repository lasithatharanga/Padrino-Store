import assert from 'node:assert/strict';
import test from 'node:test';
import {register} from 'node:module';

register(new URL('./download-queue-test-loader.mjs', import.meta.url), import.meta.url);
const {downloadConnections, getMaxConnections, setMaxConnections} = await import('./max-connections.js');

test('max connections: empty/0 is unlimited; a positive integer is a hard cap', () => {
  setMaxConnections(0);
  assert.equal(getMaxConnections(), 0);
  assert.equal(downloadConnections(64), 64);
  setMaxConnections(4);
  assert.equal(getMaxConnections(), 4);
  assert.equal(downloadConnections(64), 4);
  assert.equal(downloadConnections(2), 2, 'a job that already asked for fewer keeps that');
  setMaxConnections(0);
  assert.equal(getMaxConnections(), 0);
  assert.equal(downloadConnections(64), 64);
  setMaxConnections(-3);
  assert.equal(getMaxConnections(), 0, 'negatives are ignored');
  setMaxConnections(128);
  assert.equal(getMaxConnections(), 64, 'clamped to the engine pool');
  setMaxConnections(1.5);
  assert.equal(getMaxConnections(), 64, 'non-integers are ignored');
  setMaxConnections(0);
});
