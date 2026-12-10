const relativeTimeFormat = new Intl.RelativeTimeFormat("uk", { numeric: "auto" });

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;

// "щойно", "5 хвилин тому", "2 години тому", "учора", "3 дні тому", "2 місяці тому"
export const formatPublishedAt = (publishedAt: string, now = Date.now()): string => {
  // How many seconds ago the vacancy was published
  const seconds = (now - Date.parse(publishedAt)) / 1000;

  // Intl formats a negative value as the past: -2 hours → "2 години тому"
  const ago = (unitSeconds: number, unit: Intl.RelativeTimeFormatUnit) =>
    relativeTimeFormat.format(-Math.floor(seconds / unitSeconds), unit);

  if (seconds < MINUTE) {
    return "щойно";
  }

  if (seconds < HOUR) {
    return ago(MINUTE, "minute");
  }

  if (seconds < DAY) {
    return ago(HOUR, "hour");
  }

  if (seconds < WEEK) {
    return ago(DAY, "day");
  }

  if (seconds < MONTH) {
    return ago(WEEK, "week");
  }

  if (seconds < YEAR) {
    return ago(MONTH, "month");
  }

  return ago(YEAR, "year");
};
