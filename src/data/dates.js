const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** 'YYYY-MM' → months since year 0 (January 2025 → 2025 * 12). */
const toMonthIndex = (ym) => {
  const [year, month] = ym.split('-').map(Number);
  return year * 12 + (month - 1);
};

const formatMonth = (ym) => {
  const index = toMonthIndex(ym);
  return `${MONTHS[index % 12]} ${Math.floor(index / 12)}`;
};

/** { start: '2022-11', end: '2025-02' } → 'Nov 2022 — Feb 2025'; no end → '… — Present'. */
export function formatPeriod({ start, end }) {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : 'Present'}`;
}

/**
 * Whole years worked across all jobs, leaving out gaps between them.
 * A finished job counts up to the start of its end month and the current job up to today,
 * so the figure can only ever understate, never overstate.
 */
export function yearsWorked(jobs, today = new Date()) {
  const now = today.getFullYear() * 12 + today.getMonth() + (today.getDate() - 1) / 31;
  const months = jobs.reduce(
    (sum, { start, end }) => sum + Math.max(0, (end ? toMonthIndex(end) : now) - toMonthIndex(start)),
    0
  );
  return Math.floor(months / 12);
}
