import assert from 'node:assert/strict';
import test from 'node:test';
import { isDrawerMounted, nextPhaseAfterExit, nextPhaseForOpenState } from '../drawerTransitions.ts';

test('opening from any closed or closing phase enters', () => {
  assert.equal(nextPhaseForOpenState('closed', true), 'enter');
  assert.equal(nextPhaseForOpenState('closing', true), 'enter');
  assert.equal(nextPhaseForOpenState('enter', true), 'enter');
});

test('closing only starts from an entered drawer', () => {
  assert.equal(nextPhaseForOpenState('enter', false), 'closing');
  assert.equal(nextPhaseForOpenState('closing', false), 'closing');
  assert.equal(nextPhaseForOpenState('closed', false), 'closed');
});

test('exit settles only a closing drawer to closed', () => {
  assert.equal(nextPhaseAfterExit('closing'), 'closed');
  assert.equal(nextPhaseAfterExit('enter'), 'enter');
  assert.equal(nextPhaseAfterExit('closed'), 'closed');
});

test('drawer is mounted in every phase except closed', () => {
  assert.equal(isDrawerMounted('enter'), true);
  assert.equal(isDrawerMounted('closing'), true);
  assert.equal(isDrawerMounted('closed'), false);
});
