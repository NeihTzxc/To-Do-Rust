import assert from 'node:assert/strict';
import test from 'node:test';
import { formatDate, formatTime, parseDisplayDate, parseDisplayTime } from '../src/utils/dateTimeFormat.ts';

test('date display format round trips and rejects invalid calendar days', () => {
  const date = new Date(2028, 1, 29);
  assert.equal(formatDate(date, 'dd-mm-yyyy'), '29-02-2028');
  assert.equal(formatDate(date, 'yyyy-mm-dd'), '2028-02-29');
  assert.equal(parseDisplayDate('29-02-2028', 'dd-mm-yyyy'), '2028-02-29');
  assert.equal(parseDisplayDate('2028-02-29', 'yyyy-mm-dd'), '2028-02-29');
  assert.equal(parseDisplayDate('29-02-2027', 'dd-mm-yyyy'), null);
});

test('12 hour and 24 hour entry preserve noon and midnight', () => {
  assert.equal(formatTime(new Date(2026, 0, 1, 0, 5), '12h'), '12:05 AM');
  assert.equal(formatTime(new Date(2026, 0, 1, 12, 30), '12h'), '12:30 PM');
  assert.equal(parseDisplayTime('12:05 AM', '12h'), '00:05');
  assert.equal(parseDisplayTime('12:30 PM', '12h'), '12:30');
  assert.equal(parseDisplayTime('23:45', '24h'), '23:45');
  assert.equal(parseDisplayTime('24:00', '24h'), null);
});
