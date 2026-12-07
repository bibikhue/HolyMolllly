import test from 'node:test';
import assert from 'node:assert/strict';
import { fillMissingPlaceDetails, themePlaceDetails, homepageUrl } from '../src/pages/visitors/themePlaceDetails.js';
import { chooseAutomaticStops } from '../src/pages/visitors/automaticThemeStops.js';

test('place details take precedence and missing single-place values use course metadata', () => {
  const details = themePlaceDetails({ address: '장소 주소', operating_hours: '10:00~18:00' }, { address: '대표 주소', usage_day: '화~일', holiday: '월요일', usage_amount: '무료', homepage: 'https://example.com' });
  assert.equal(details.address, '장소 주소');
  assert.equal(details.operating_hours, '10:00~18:00');
  assert.equal(details.usage_amount, '무료');
  assert.equal(details.holiday, '월요일');
});

test('formats source line breaks as plain text', () => {
  assert.equal(themePlaceDetails({ operating_hours: '평일<br>09:00~18:00', usage_amount: '<b>무료</b>&nbsp;' }).operating_hours, '평일\n09:00~18:00');
  assert.equal(themePlaceDetails({ usage_amount: '<b>무료</b>&nbsp;' }).usage_amount, '무료');
});

test('only creates web links from valid http/https addresses', () => {
  assert.equal(homepageUrl('www.example.com'), 'https://www.example.com/');
  assert.equal(homepageUrl('<a href="https://example.com/info">공식 홈페이지</a>'), 'https://example.com/info');
  for (const value of ['', 'javascript:alert(1)', 'mailto:a@example.com', '/relative']) assert.equal(homepageUrl(value), null);
});

test('automatic recommendations retain the details of each individual place', () => {
  const day = { start_time: '09:00', arrival_by: '18:00' };
  const stops = chooseAutomaticStops(day, [{ id: 'c', title: '복합', usage_amount: '코스 전체 요금', place_items: [{ name: 'A', address: '주소 A', operating_hours: '09:00~17:00', usage_amount: '무료', homepage: 'https://example.com/a' }, { name: 'B', address: '주소 B', holiday: '월요일' }] }], () => 10);
  assert.equal(stops.length, 1);
  assert.equal(stops[0].usage_amount, '코스 전체 요금');
  assert.equal(stops[0].place_details[0].usage_amount, '무료');
  assert.equal(stops[0].place_details[0].homepage, 'https://example.com/a');
  assert.equal(stops[0].place_details[1].holiday, '월요일');
  assert.equal(stops[0].place_details[1].usage_amount, '');
});

test('refresh fills missing fields without replacing existing facts, times or nested place identity', () => {
  const original = [{ date: '2026-12-07', start_time: '09:00', stops: [{ name: '코스', source_course_id: 'c1', address: '기존 주소', visit_minutes: 45, place_details: [{ name: 'F1963', homepage: '-' }] }] }];
  const enriched = fillMissingPlaceDetails(original, [{ name: '코스', address: '다른 주소', homepage: 'https://course.example' }, { name: 'F1963', address: '장소 주소', homepage: 'https://f1963.example' }]);
  assert.equal(enriched[0].start_time, '09:00');
  assert.equal(enriched[0].stops[0].address, '기존 주소');
  assert.equal(enriched[0].stops[0].homepage, 'https://course.example');
  assert.equal(enriched[0].stops[0].visit_minutes, 45);
  assert.equal(enriched[0].stops[0].source_course_id, 'c1');
  assert.equal(enriched[0].stops[0].place_details[0].homepage, 'https://f1963.example');
  assert.equal(original[0].stops[0].place_details[0].homepage, '-');
});
