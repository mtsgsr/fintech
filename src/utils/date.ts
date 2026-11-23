/**
 * Formats a Date object as `YYYY-MM-DD` using local calendar components.
 */
export function formatISODate(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Returns the `YYYY-MM-DD` string for `days` days before `now`.
 */
export function getDaysAgoISO(days: number, now: Date = new Date()): string {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
  return formatISODate(date);
}

export interface MonthRange {
  start: string;
  end: string;
  label: string;
}

/**
 * Computes the first day, last day, and English month name for the month offset
 * by `offsetMonths` relative to `now`.
 *
 * Uses day `1` explicitly when constructing the target month to avoid the
 * JavaScript `Date.setMonth()` overflow bug on the 29th to 31st.
 */
export function getMonthRange(
  offsetMonths: number,
  now: Date = new Date(),
  locale = "en-US"
): MonthRange {
  const firstDay = new Date(now.getFullYear(), now.getMonth() + offsetMonths, 1);
  const lastDay = new Date(
    firstDay.getFullYear(),
    firstDay.getMonth() + 1,
    0
  );
  const rawLabel = new Intl.DateTimeFormat(locale, { month: "long" }).format(
    firstDay
  );
  const label = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);

  return {
    start: formatISODate(firstDay),
    end: formatISODate(lastDay),
    label,
  };
}

/**
 * Formats a `YYYY-MM-DD` or `YYYY-MM-DD HH:mm:ss` string into a readable date.
 */
export function formatDisplayDate(
  dateStr: string,
  locale = "en-US"
): string {
  const isoDate = dateStr.split(" ")[0];
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return dateStr;

  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

/**
 * Formats a `YYYY-MM-DD` string for chart X-axis labels.
 */
export function formatShortChartDate(
  isoDate: string,
  locale = "en-US"
): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;

  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
  }).format(date);
}
