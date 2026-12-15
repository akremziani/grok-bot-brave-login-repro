import test from 'node:test';
import assert from 'node:assert/strict';

const essential = { CustomGroupId: 'C0001', GroupName: 'Essential' };

// Minimal model of the failing text conversion, using synthetic data.
function clean(value) {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function safeText(value) {
  return typeof value === 'string' ? clean(value) : '';
}

function present(group, format) {
  return {
    id: group.CustomGroupId,
    name: format(group.GroupName),
    description: format(group.GroupDescription),
  };
}

test('reproduce the original exception without a description', () => {
  assert.throws(() => present(essential, clean), { name: 'TypeError', message: /replace/ });
});

test('keep the essential category when the description is absent', () => {
  assert.deepEqual(present(essential, safeText), {
    id: 'C0001', name: 'Essential', description: '',
  });
});

test('handle missing names and non-string descriptions', () => {
  for (const value of [null, 42, {}]) {
    assert.deepEqual(present({ CustomGroupId: 'C0001', GroupDescription: value }, safeText),
      { id: 'C0001', name: '', description: '' });
  }
});

test('preserve existing formatting for valid strings', () => {
  const group = { ...essential, GroupDescription: '  <b>Required</b>   cookies  ' };
  assert.equal(present(group, safeText).description, 'Required cookies');
  assert.deepEqual(present(group, safeText), present(group, clean));
});
