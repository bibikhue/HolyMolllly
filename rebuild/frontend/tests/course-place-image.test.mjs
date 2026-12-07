import test from 'node:test';
import assert from 'node:assert/strict';
import { coursePlaceImage } from '../src/pages/visitors/coursePlaceImage.js';

test('shows only a real per-place photo for compound course places', () => {
  assert.equal(coursePlaceImage({ image: 'place.jpg', image_source: 'place' }, 'route.jpg', false), 'place.jpg');
  assert.equal(coursePlaceImage({ image: 'route.jpg', image_source: 'course' }, 'route.jpg', false), null);
});
test('rejects copied route photos and fallback-only photos from legacy saved results', () => {
  assert.equal(coursePlaceImage({ image: 'route.jpg', fallback_image: 'route.jpg' }, 'route.jpg', false), null);
  assert.equal(coursePlaceImage({ fallback_image: 'route.jpg' }, 'route.jpg', false), null);
  assert.equal(coursePlaceImage({}, 'route.jpg', false), null);
});
test('does not replace a broken place photo with a compound route image', () => {
  assert.equal(coursePlaceImage({ image: 'place.jpg', image_source: 'place', fallback_image: 'route.jpg' }, 'route.jpg', false, ['place.jpg']), null);
});
test('trusts an explicitly matched place photo even when it is also the route cover', () => {
  assert.equal(coursePlaceImage({ image: 'same.jpg', image_source: 'place' }, 'same.jpg', false), 'same.jpg');
});
test('can show the single-place course own representative image; failures terminate', () => {
  assert.equal(coursePlaceImage({}, 'single.jpg', true), 'single.jpg');
  assert.equal(coursePlaceImage({ image: 'single.jpg', image_source: 'course' }, 'single.jpg', true, ['single.jpg']), null);
});
