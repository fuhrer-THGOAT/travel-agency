/**
 * Parse a date string (YYYY-MM-DD or full ISO 8601) and return a Date object
 * interpreted in local-timezone-neutral way (avoids UTC-offset shifting the day).
 * @param {string} str
 * @returns {Date|null}
 */
const parseDate = (str) => {
  if (!str) return null;
  const s = String(str);
  // If it looks like a plain date "YYYY-MM-DD", construct explicitly to avoid
  // UTC midnight shifting the displayed day in negative-offset timezones.
  const plain = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!plain) return null;
  return new Date(Number(plain[1]), Number(plain[2]) - 1, Number(plain[3]));
};

/**
 * Format a date string (YYYY-MM-DD or ISO 8601) to MM/DD/YYYY.
 * @param {string|null} dateStr
 * @returns {string}
 */
export const formatDate = (dateStr) => {
  const d = parseDate(dateStr);
  if (!d) return '—';
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};

/**
 * Format a date + optional time to "MM/DD/YYYY HH:mm".
 * @param {string|null} dateStr  - YYYY-MM-DD or ISO 8601
 * @param {string|null} timeStr  - HH:mm or HH:mm:ss (optional)
 * @returns {string}
 */
export const formatDateTime = (dateStr, timeStr) => {
  const date = formatDate(dateStr);
  if (!timeStr) return date;
  // Keep only HH:mm even if the API returns HH:mm:ss
  const time = String(timeStr).slice(0, 5);
  return `${date} ${time}`;
};

/**
 * Format a circuit's date range as:
 * "Du MM/DD/YYYY Au MM/DD/YYYY à HH:mm"
 * - end_date is shown without time
 * - start_time is shown after the end date (it's the departure time)
 * @param {string|null} startDate
 * @param {string|null} endDate
 * @param {string|null} startTime  - HH:mm or HH:mm:ss
 * @returns {string}
 */
export const formatTourDateRange = (startDate, endDate, startTime) => {
  const start = formatDate(startDate);
  const end = endDate ? formatDate(endDate) : '—';
  const time = startTime ? ` à ${String(startTime).slice(0, 5)}` : '';
  return `Du ${start} Au ${end}${time}`;
};
