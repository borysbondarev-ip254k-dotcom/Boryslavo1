import test from 'node:test';
import assert from 'node:assert/strict';
import { safeRedirectPath } from '../src/domain/redirect.js';

test('safeRedirectPath: пропускає лише внутрішні шляхи', () => {
  assert.equal(safeRedirectPath('/orders'), '/orders');
  assert.equal(safeRedirectPath('/orders?type=table'), '/orders?type=table');
});

test('safeRedirectPath: блокує зовнішні адреси та некоректні значення', () => {
  for (const bad of ['https://evil.com', '//evil.com', '/\\evil.com', 'orders', '', null, undefined, 42]) {
    assert.equal(safeRedirectPath(bad), '/', String(bad));
  }
  assert.equal(safeRedirectPath('//evil.com', '/menu'), '/menu');
});
