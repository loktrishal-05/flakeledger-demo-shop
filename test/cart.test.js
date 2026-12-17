import assert from 'node:assert/strict';
import test from 'node:test';
import { newCart } from '../src/cart.js';

test('a new guest starts with an empty cart', () => {
  const firstCart = newCart();
  firstCart.add('tea');
  assert.equal(newCart().count(), 0);
  assert.equal(firstCart.count(), 1);
});
