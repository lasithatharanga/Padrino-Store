import assert from 'node:assert/strict';
import { register } from 'node:module';
import test from 'node:test';

register(new URL('./phone-control-test-loader.mjs', import.meta.url), import.meta.url);
const { Remote } = await import('@ps5-react/core');
const { holdRemote, phoneControl, releaseRemote, setPhoneControl } = await import('./phone-control.js');

test('debrid setup holds the remote server without turning Phone control on', () => {
  assert.equal(phoneControl().snapshot().on, false);
  const held = holdRemote();
  assert.equal(held.on, true);
  assert.equal(held.url, 'http://192.168.1.9:41234/abc/');
  assert.equal(Remote.started, 1);

  const released = releaseRemote();
  assert.equal(released.on, false);
  assert.equal(Remote.stopped, 1);
});

test('releasing debrid setup leaves the server up when Phone control is on', () => {
  setPhoneControl(true);
  assert.equal(phoneControl().snapshot().on, true);
  holdRemote();
  const released = releaseRemote();
  assert.equal(released.on, true, 'the setting keeps the server');
  setPhoneControl(false);
  assert.equal(phoneControl().snapshot().on, false);
});

test('turning Phone control off waits until debrid setup lets the server go', () => {
  setPhoneControl(true);
  holdRemote();
  setPhoneControl(false);
  assert.equal(phoneControl().snapshot().on, true, 'setup still holds the server');
  releaseRemote();
  assert.equal(phoneControl().snapshot().on, false);
});
