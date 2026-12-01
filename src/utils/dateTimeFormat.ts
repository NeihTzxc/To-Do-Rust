export type DateFormat = 'dd-mm-yyyy' | 'yyyy-mm-dd';
export type TimeFormat = '24h' | '12h';

export function formatDate(date: Date, format: DateFormat = 'dd-mm-yyyy'): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return format === 'dd-mm-yyyy' ? `${day}-${month}-${year}` : `${year}-${month}-${day}`;
}

export function parseDisplayDate(value: string, format: DateFormat): string | null {
  const match = value.trim().match(/^(\d{1,4})-(\d{1,2})-(\d{1,4})$/);
  if (!match) return null;
  const year = Number(format === 'dd-mm-yyyy' ? match[3] : match[1]);
  const month = Number(match[2]);
  const day = Number(format === 'dd-mm-yyyy' ? match[1] : match[3]);
  const date = new Date(year, month - 1, day);
  if (year < 1000 || date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function formatTime(date: Date, format: TimeFormat = '24h'): string {
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  if (format === '12h') return `${String(hours % 12 || 12).padStart(2, '0')}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
  return `${String(hours).padStart(2, '0')}:${minutes}`;
}

export function parseDisplayTime(value: string, format: TimeFormat): string | null {
  const match = value.trim().match(/^(\d{1,2}):(\d{1,2})(?:\s*(AM|PM))?$/i);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3]?.toUpperCase();
  if (minute > 59 || (period && (hour < 1 || hour > 12)) || (!period && hour > 23)) return null;
  if (period) hour = (hour % 12) + (period === 'PM' ? 12 : 0);
  else if (format === '12h') return null;
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}
