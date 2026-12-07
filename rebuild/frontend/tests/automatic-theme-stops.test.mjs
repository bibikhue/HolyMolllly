import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseAutomaticStops, courseThemeStops } from '../src/pages/visitors/automaticThemeStops.js';
import { buildThemeDaySchedule } from '../src/pages/visitors/themeSchedule.js';
const day = { start_time: '09:00', arrival_by: '18:00' };
const single = (id, district = '수영구') => ({ id, title: `코스 ${id}`, district, place_items: [{ name: `장소 ${id}`, address: `부산 ${district}` }] });
const multi = (id, count) => ({ id, title: `복합 ${id}`, place_items: Array.from({ length: count }, (_, index) => ({ name: `${id}-${index}`, address: '부산 수영구' })) });

test('combines four singles with 60–90 minute stays, meals, and 30 minute transfers', () => {
  const stops = chooseAutomaticStops(day, Array.from({ length: 10 }, (_, i) => single(i)));
  assert.equal(stops.length, 4);
  assert.deepEqual(stops.map((stop) => stop.visit_minutes), [90, 60, 90, 90]);
  assert.ok(stops.every((stop) => stop.source_course_title === `코스 ${stop.source_course_id}` && stop.address === '부산 수영구'));
  const plan = buildThemeDaySchedule(day, stops);
  assert.deepEqual(plan.schedule.map((stop) => stop.arrival), ['09:00', '11:00', '14:30', '16:30']);
  assert.equal(plan.finish_time, '18:00');
  assert.deepEqual(plan.schedule.map((stop) => stop.travel_minutes), [0, 30, 30, 30]);
  assert.deepEqual(plan.breaks, [{ name: '점심시간', start_time: '12:00', end_time: '14:00' }]);
});
test('prefers a full cluster of singles in the same district', () => {
  const stops = chooseAutomaticStops(day, [single('other', '해운대구'), ...Array.from({ length: 5 }, (_, i) => single(i))]);
  assert.equal(stops.length, 4);
  assert.ok(stops.every((stop) => stop.district === '수영구'));
});
test('supplements a sparse district while keeping its courses together', () => {
  const stops = chooseAutomaticStops(day, [single('a', '해운대구'), single('b'), single('c'), single('d', '남구')]);
  assert.deepEqual(stops.map((stop) => stop.source_course_id), ['b', 'c', 'a', 'd']);
});
test('uses only one complete compound route without mixing another route or single fallback', () => {
  const stops = chooseAutomaticStops(day, [multi('m1', 3), multi('m2', 2), single('s')]);
  assert.equal(stops.length, 1);
  assert.ok(stops.every((stop) => stop.source_course_id === 'm1' && stop.source_course_type === 'multi'));
  assert.equal(stops[0].name, '복합 m1');
  assert.deepEqual(stops[0].place_details.map((place) => place.name), ['m1-0', 'm1-1', 'm1-2']);
});
test('a compound course occupies one stop even when it contains more than eight places', () => {
  const stops = courseThemeStops(multi('whole', 10));
  assert.equal(stops.length, 1);
  assert.equal(stops[0].place_details.length, 10);
  assert.equal(stops[0].visit_minutes, 90);
});
test('uses the course location for a whole compound course; accepts coordinates for singles', () => {
  const stops = courseThemeStops({ id: 'group', title: '복합', address: '대표 주소', place_items: [{ name: 'A' }, { name: 'B' }] });
  assert.equal(stops.length, 1);
  assert.equal(stops[0].address, '대표 주소');
  assert.deepEqual(stops[0].place_details.map((place) => place.address), ['', '']);
  assert.equal(chooseAutomaticStops(day, [{ id: 'coords', title: '좌표', place_items: [{ name: 'A', latitude: 35.1, longitude: 129.1 }] }])[0].name, 'A');
});
test('skips duplicate IDs and place names', () => {
  const a = single('a');
  const b = { ...single('b'), place_items: a.place_items };
  assert.deepEqual(chooseAutomaticStops(day, [a, a, b, single('c')]).map((stop) => stop.source_course_id), ['a', 'c']);
});
test('rejects short or meal-only days, invalid times and missing candidates', () => {
  for (const range of [{ start_time: '09:00', arrival_by: '09:45' }, { start_time: '12:00', arrival_by: '14:00' }, { start_time: '18:00', arrival_by: '19:00' }, { start_time: '10:00', arrival_by: '09:00' }]) assert.equal(chooseAutomaticStops(range, [single('a')]), null);
  assert.equal(chooseAutomaticStops(day, []), null);
});
test('reserves dinner for travel as well as visits, and handles starting during lunch', () => {
  const stops = [single('a'), single('b')].flatMap(courseThemeStops);
  const plan = buildThemeDaySchedule({ start_time: '17:00', arrival_by: '22:00' }, stops, { fitVisits: true });
  assert.deepEqual(plan.schedule.map((stop) => stop.arrival), ['17:00', '19:30']);
  assert.deepEqual(plan.schedule.map((stop) => stop.visit_minutes), [60, 90]);
  assert.deepEqual(plan.breaks, [{ name: '저녁시간', start_time: '18:00', end_time: '19:00' }]);
  const lunch = buildThemeDaySchedule({ start_time: '12:30', arrival_by: '16:00' }, [stops[0]]);
  assert.equal(lunch.schedule[0].arrival, '14:00');
  assert.equal(lunch.breaks[0].start_time, '12:30');
});
test('respects edited stay durations and rejects overfilled final timetables', () => {
  const stops = [single('a'), single('b')].flatMap(courseThemeStops);
  stops[0].visit_minutes = 120;
  const plan = buildThemeDaySchedule(day, stops);
  assert.equal(plan.schedule[0].visit_minutes, 120);
  assert.equal(plan.schedule[1].arrival, '14:00');
  assert.equal(buildThemeDaySchedule({ start_time: '09:00', arrival_by: '11:00' }, stops), null);
});

test('a compound route can win even when enough singles are available', () => {
  const stops = chooseAutomaticStops(day, [...Array.from({ length: 10 }, (_, i) => single(i)), multi('full-day', 4)]);
  assert.equal(stops.length, 1);
  assert.equal(stops[0].place_details.length, 4);
  assert.ok(stops.every((stop) => stop.source_course_id === 'full-day'));
});
test('mixes similarly suitable types across dates instead of always choosing singles', () => {
  const courses = [...Array.from({ length: 10 }, (_, i) => single(i)), multi('route', 3)];
  const first = chooseAutomaticStops(day, courses);
  assert.equal(first[0].source_course_type, 'single');
  const second = chooseAutomaticStops(day, courses, { previousDays: [{ stops: first }] });
  assert.equal(second[0].source_course_type, 'multi');
  const third = chooseAutomaticStops(day, courses, { previousDays: [{ stops: first }, { stops: second }] });
  assert.equal(third[0].source_course_type, 'single');
});
test('does not force a much shorter or scattered route just for type balance', () => {
  const singles = Array.from({ length: 10 }, (_, i) => single(i));
  const previousDays = [{ stops: courseThemeStops(single('previous')) }];
  assert.equal(chooseAutomaticStops(day, [...singles, multi('short', 2)], { previousDays })[0].source_course_type, 'single');
  const scattered = multi('scattered', 3);
  scattered.place_items.forEach((place, index) => { place.address = `부산 ${['수영구', '기장군', '강서구'][index]}`; });
  assert.equal(chooseAutomaticStops(day, [...singles, scattered], { previousDays })[0].source_course_type, 'single');
});
test('compares all compound routes and keeps exactly one complete source route', () => {
  const stops = chooseAutomaticStops(day, [multi('short', 2), multi('better', 4)]);
  assert.equal(stops.length, 1);
  assert.equal(stops[0].place_details.length, 4);
  assert.ok(stops.every((stop) => stop.source_course_id === 'better'));
});

test('calculates one course-wide stay instead of separate visits and transfers for compound places', () => {
  const stops = chooseAutomaticStops(day, [...Array.from({ length: 10 }, (_, i) => single(i)), multi('five', 5)], { previousDays: [{ stops: courseThemeStops(single('previous')) }] });
  assert.equal(stops.length, 1);
  assert.equal(stops[0].source_course_id, 'five');
  assert.equal(stops[0].place_details.length, 5);
  const plan = buildThemeDaySchedule(day, stops);
  assert.equal(plan.schedule.length, 1);
  assert.equal(plan.schedule[0].name, '복합 five');
  assert.equal(plan.schedule[0].travel_minutes, 0);
  assert.equal(plan.finish_time, '10:30');
  const edited = buildThemeDaySchedule(day, [{ ...stops[0], visit_minutes: 120 }]);
  assert.equal(edited.finish_time, '11:00');
  assert.equal(edited.schedule[0].place_details.length, 5);
});
