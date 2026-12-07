import test from 'node:test';
import assert from 'node:assert/strict';
import { THEME_SEARCH_CACHE_KEY, readThemeSearchCache, saveThemeSearchCache, THEME_ITINERARY_STORAGE_KEY, clearThemeDraft, readThemeDraft, saveThemeDraft, validThemeDraft } from '../src/pages/visitors/themeItineraryStorage.js';
import { courseThemeStops } from '../src/pages/visitors/automaticThemeStops.js';
import { buildThemeDaySchedule } from '../src/pages/visitors/themeSchedule.js';

function sample() {
  const stop = { name: 'F1963', source_course_id: 'c1', address: '부산 수영구', homepage: 'https://example.com', visit_minutes: 30, place_details: [{ name: '전시관', address: '장소 주소', usage_amount: '무료' }] };
  return { days: [{ date: '2027-06-01', start_time: '09:00', arrival_by: '18:00', stops: [stop] }], itinerary: [{ date: '2027-06-01', day: 1, finish_time: '09:30', free_minutes: 510, schedule: [{ ...stop, arrival: '09:00', travel_minutes: 0 }] }], district: '수영구', theme: '이색여행', includeAddedCourses: false, selectedDay: 0, dayFilters: { '2027-06-01': { district: '수영구', theme: '이색여행' } } };
}
function memoryStorage() {
  const map = new Map();
  return { map, getItem: (key) => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), removeItem: (key) => map.delete(key) };
}

test('round trips a final result together with editable inputs and place details', () => {
  const storage = memoryStorage();
  assert.equal(saveThemeDraft(sample(), storage), true);
  const loaded = readThemeDraft(storage);
  assert.equal(loaded.version, 1);
  assert.equal(loaded.days[0].stops[0].source_course_id, 'c1');
  assert.equal(loaded.itinerary[0].schedule[0].place_details[0].usage_amount, '무료');
  assert.equal(loaded.dayFilters['2027-06-01'].district, '수영구');
  assert.equal(loaded.days[0].start_time, '09:00');
});

test('keeps a compound course as one editable item after saving and reloading', () => {
  const draft = sample();
  const stops = courseThemeStops({ id: 'compound', title: '부산 하루 코스', place_items: [
    { name: 'A', address: '부산 수영구', usage_amount: '무료' },
    { name: 'B', address: '부산 해운대구', holiday: '월요일' },
  ] });
  stops[0].visit_minutes = 120;
  draft.days[0].stops = stops;
  draft.itinerary[0] = { ...draft.itinerary[0], ...buildThemeDaySchedule(draft.days[0], stops) };
  const storage = memoryStorage();
  assert.equal(saveThemeDraft(draft, storage), true);
  const loaded = readThemeDraft(storage);
  assert.equal(loaded.days[0].stops.length, 1);
  assert.equal(loaded.itinerary[0].schedule.length, 1);
  assert.equal(loaded.days[0].stops[0].name, '부산 하루 코스');
  assert.equal(loaded.days[0].stops[0].visit_minutes, 120);
  assert.deepEqual(loaded.days[0].stops[0].place_details.map((place) => place.name), ['A', 'B']);
  assert.equal(loaded.itinerary[0].schedule[0].place_details[1].holiday, '월요일');
});

test('clears only this itinerary and leaves other browser data intact', () => {
  const storage = memoryStorage();
  storage.setItem('mapsosa-welcome-guide-v1', 'seen');
  saveThemeDraft(sample(), storage);
  assert.equal(clearThemeDraft(storage), true);
  assert.equal(readThemeDraft(storage), null);
  assert.equal(storage.getItem('mapsosa-welcome-guide-v1'), 'seen');
});

test('ignores corrupt, incomplete, inconsistent and obsolete snapshots', () => {
  const storage = memoryStorage();
  for (const raw of ['bad JSON', 'null', '{}', '{"version":2}']) {
    storage.setItem(THEME_ITINERARY_STORAGE_KEY, raw);
    assert.equal(readThemeDraft(storage), null);
  }
  for (const mutate of [
    (draft) => { draft.days = []; },
    (draft) => { draft.days[0].stops = []; },
    (draft) => { draft.days[0].date = '2027-02-30'; },
    (draft) => { draft.days[0].arrival_by = '08:00'; },
    (draft) => { draft.days[0].stops[0].address = {}; },
    (draft) => { draft.itinerary[0].schedule[0].name = '다른 장소'; },
    (draft) => { draft.selectedDay = 20; },
  ]) {
    const draft = { ...sample(), version: 1 };
    mutate(draft);
    assert.equal(validThemeDraft(draft), false);
  }
});

test('storage restrictions and quota errors never throw into the planner', () => {
  const denied = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('quota'); }, removeItem() { throw new Error('denied'); } };
  assert.equal(readThemeDraft(denied), null);
  assert.equal(saveThemeDraft(sample(), denied), false);
  assert.equal(clearThemeDraft(denied), false);
});

test('an unsuccessful save preserves the previous final snapshot', () => {
  const storage = memoryStorage();
  saveThemeDraft(sample(), storage);
  const original = storage.getItem(THEME_ITINERARY_STORAGE_KEY);
  const invalid = sample();
  invalid.days[0].stops = [];
  assert.equal(saveThemeDraft(invalid, storage), false);
  assert.equal(storage.getItem(THEME_ITINERARY_STORAGE_KEY), original);
});

test('stores shared recommendation data once and restores each day list and selected tabs', () => {
  const storage = memoryStorage();
  const draft = sample();
  const second = structuredClone(draft.days[0]);
  second.date = '2027-06-02';
  draft.days.push(second);
  draft.itinerary.push({ ...structuredClone(draft.itinerary[0]), date: second.date, day: 2 });
  draft.dayFilters[second.date] = { district: '', theme: '' };
  const courses = [
    { id: 'single', title: '단일', district: '수영구', theme: '이색여행', description: 'unused '.repeat(1000), place_items: [{ name: '장소 A', image: 'a.jpg', fallback_image: 'course.jpg', address: '주소 A' }] },
    { id: 'multi', title: '복합', place_items: [{ name: '장소 B' }, { name: '장소 C' }] },
  ];
  draft.daySearches = {
    [draft.days[0].date]: { district: '수영구', theme: '이색여행', courses, hasSearched: true, activeCourseTab: 'multi', activeMultiCourseId: 'multi' },
    [second.date]: { district: '', theme: '', courses, hasSearched: true, activeCourseTab: 'single' },
  };
  assert.equal(saveThemeDraft(draft, storage), true);
  const raw = JSON.parse(storage.getItem(THEME_ITINERARY_STORAGE_KEY));
  assert.equal(raw.coursePool.length, 2);
  assert.equal(raw.coursePool[0].description, undefined);
  const loaded = readThemeDraft(storage);
  assert.equal(loaded.daySearches[draft.days[0].date].courses.length, 2);
  assert.equal(loaded.daySearches[draft.days[0].date].activeCourseTab, 'multi');
  assert.equal(loaded.daySearches[draft.days[0].date].activeMultiCourseId, 'multi');
  assert.equal(loaded.daySearches[second.date].activeCourseTab, 'single');
  assert.equal(loaded.daySearches[second.date].courses[0].place_items[0].fallback_image, 'course.jpg');
});

test('invalid cached lists do not discard a valid final itinerary', () => {
  const storage = memoryStorage();
  const draft = { ...sample(), version: 1, coursePool: [], daySearches: { '2027-06-01': { district: '수영구', theme: '', hasSearched: true, courseRefs: [999] } } };
  storage.setItem(THEME_ITINERARY_STORAGE_KEY, JSON.stringify(draft));
  const loaded = readThemeDraft(storage);
  assert.equal(loaded.itinerary.length, 1);
  assert.equal(loaded.daySearches['2027-06-01'].hasSearched, undefined);
  assert.equal(loaded.daySearches['2027-06-01'].district, '수영구');
});

test('recommendation cache persists immediately, without requiring a final itinerary', () => {
  const storage = memoryStorage();
  const entries = { '2027-06-01': { district: '수영구', theme: '', hasSearched: true, activeCourseTab: 'single', courses: [{ id: 'c', title: '추천 코스', place_items: [{ name: '장소', image: 'place.jpg' }] }] } };
  assert.equal(saveThemeSearchCache(entries, storage), true);
  assert.equal(storage.getItem(THEME_ITINERARY_STORAGE_KEY), null);
  assert.equal(readThemeSearchCache(storage)['2027-06-01'].courses[0].title, '추천 코스');
  assert.ok(storage.getItem(THEME_SEARCH_CACHE_KEY));
  clearThemeDraft(storage);
  assert.equal(storage.getItem(THEME_SEARCH_CACHE_KEY), null);
});

test('invalid recommendation-only caches are ignored without any network fallback', () => {
  const storage = memoryStorage();
  storage.setItem(THEME_SEARCH_CACHE_KEY, '{broken');
  assert.deepEqual(readThemeSearchCache(storage), {});
});
