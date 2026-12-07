export const GROUP_RETENTION_MONTHS = 6;
export const GROUP_RETENTION_MS = 180 * 24 * 60 * 60 * 1000;

/**
 * Returns a Date representing 6 calendar months ago from the supplied timestamp.
 */
export function getSixMonthsAgoDate(now: Date = new Date()): Date {
  const cutoff = new Date(now.getTime());
  cutoff.setMonth(cutoff.getMonth() - GROUP_RETENTION_MONTHS);
  return cutoff;
}

/**
 * Returns true if the group was posted within the last 6 months and has not expired.
 */
export function isGroupActiveWithin6Months(
  group: { createdAt?: string; updatedAt?: string },
  now: Date = new Date()
): boolean {
  const anchor = group.createdAt || group.updatedAt;
  if (!anchor) return false;
  const parsed = new Date(anchor);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getTime() >= getSixMonthsAgoDate(now).getTime();
}

/**
 * Formats how many weeks ago a group link was posted (used across cards and detail views).
 */
export function formatPostedWeeksAgo(
  createdAt?: string,
  now: Date = new Date()
): string {
  if (!createdAt) return 'Posted this week';
  const parsed = new Date(createdAt);
  if (Number.isNaN(parsed.getTime())) return 'Posted recently';

  const diffMs = Math.max(0, now.getTime() - parsed.getTime());
  const weeks = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000));

  if (weeks === 0) return 'Posted this week';
  if (weeks === 1) return 'Posted 1 week ago';
  return `Posted ${weeks} weeks ago`;
}
