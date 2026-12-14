import { formatPeriod, yearsWorked } from './dates';

const jobs = [{ start: '2022-11', end: '2025-02' }, { start: '2025-04' }];

test('formats a date range, with "Present" for the current job', () => {
  expect(formatPeriod({ start: '2022-11', end: '2025-02' })).toBe('Nov 2022 — Feb 2025');
  expect(formatPeriod({ start: '2025-04' })).toBe('Apr 2025 — Present');
});

test('counts whole years worked, leaving out the gap between jobs', () => {
  // 27 months at the first job + ~20 at the current one = 3 years 11 months
  expect(yearsWorked(jobs, new Date(2026, 11, 14))).toBe(3);
  // 48 months on 1 January 2027
  expect(yearsWorked(jobs, new Date(2027, 0, 1))).toBe(4);
});
