/**
 * Day names for formatting
 */
const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

/**
 * Short day names
 */
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Month names for formatting
 */
const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/**
 * Formats a date string (YYYY-MM-DD) to "Mon, Dec 9" format
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const dayName = SHORT_DAYS[date.getDay()];
  const month = MONTHS[date.getMonth()];
  const day = date.getDate();

  return `${dayName}, ${month} ${day}`;
}

/**
 * Gets the full day name from a date string
 */
export function getDayOfWeek(dateString: string): string {
  const date = new Date(dateString);
  return DAYS[date.getDay()];
}

/**
 * Checks if a date string represents today
 */
export function isToday(dateString: string): boolean {
  const today = new Date();
  const date = new Date(dateString);

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

/**
 * Formats a time string from "HH:MM:SS" to "HH:MM AM/PM"
 */
export function formatTime(timeString: string): string {
  const [hours, minutes] = timeString.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;

  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

/**
 * Gets "Today" or the day name for display
 */
export function getDisplayDayName(dateString: string): string {
  if (isToday(dateString)) {
    return 'Today';
  }
  return getDayOfWeek(dateString);
}
