import type { FinalExam, GeneratedScheduleItem } from '../types/schedule';
import {
  dayLabel,
  formatHijriDate,
  formatMinutes,
  formatReadableDate,
} from './scheduleEngine';

export type CalendarReminderPreset =
  | 'day_and_hours'
  | 'day'
  | 'hours'
  | 'none';

export const CALENDAR_REMINDER_OPTIONS: {
  id: CalendarReminderPreset;
  label: string;
}[] = [
  { id: 'day_and_hours', label: 'قبل يوم وساعتين (موصى به)' },
  { id: 'day', label: 'قبل يوم واحد (24 ساعة)' },
  { id: 'hours', label: 'قبل ساعتين' },
  { id: 'none', label: 'بدون تنبيه' },
];

const RIYADH_TIMEZONE_BLOCK = [
  'BEGIN:VTIMEZONE',
  'TZID:Asia/Riyadh',
  'BEGIN:STANDARD',
  'DTSTART:19700101T000000',
  'TZOFFSETFROM:+0300',
  'TZOFFSETTO:+0300',
  'TZNAME:+03',
  'END:STANDARD',
  'END:VTIMEZONE',
];

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

// RFC 5545 line folding at 75 octets without splitting multi-byte UTF-8 Arabic characters
function foldIcsLine(line: string): string {
  const encoder = new TextEncoder();
  const maxBytes = 75;
  if (encoder.encode(line).length <= maxBytes) {
    return line;
  }

  const parts: string[] = [];
  let current = '';
  let currentBytes = 0;

  for (const ch of line) {
    const chBytes = encoder.encode(ch).length;
    const limit = parts.length === 0 ? maxBytes : maxBytes - 1;
    if (currentBytes + chBytes > limit && current.length > 0) {
      parts.push(current);
      current = ` ${ch}`;
      currentBytes = 1 + chBytes;
    } else {
      current += ch;
      currentBytes += chBytes;
    }
  }
  if (current.length > 0) {
    parts.push(current);
  }
  return parts.join('\r\n');
}

function pad2(n: number): string {
  return String(Math.floor(n)).padStart(2, '0');
}

function formatUtcTimestamp(date: Date): string {
  return (
    `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}` +
    `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`
  );
}

function formatLocalDateTime(isoDate: string, totalMinutes: number): string | null {
  const match = isoDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const baseMs = Date.UTC(year, month - 1, day, 0, 0, 0) + totalMinutes * 60 * 1000;
  const shifted = new Date(baseMs);
  return (
    `${shifted.getUTCFullYear()}${pad2(shifted.getUTCMonth() + 1)}${pad2(shifted.getUTCDate())}` +
    `T${pad2(shifted.getUTCHours())}${pad2(shifted.getUTCMinutes())}00`
  );
}

function buildAlarms(
  summary: string,
  preset: CalendarReminderPreset
): string[] {
  const makeAlarm = (trigger: string, text: string) => [
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(text)}`,
    `TRIGGER:${trigger}`,
    'END:VALARM',
  ];

  switch (preset) {
    case 'day_and_hours':
      return [
        ...makeAlarm('-P1D', `غداً: ${summary}`),
        ...makeAlarm('-PT2H', `بعد ساعتين: ${summary}`),
      ];
    case 'day':
      return makeAlarm('-P1D', `غداً: ${summary}`);
    case 'hours':
      return makeAlarm('-PT2H', `بعد ساعتين: ${summary}`);
    case 'none':
    default:
      return [];
  }
}

function sanitizeUidToken(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '') || 'exam';
}

function buildEventLines(
  item: GeneratedScheduleItem,
  finalExam: FinalExam,
  dtStamp: string,
  reminderPreset: CalendarReminderPreset,
  index: number
): string[] | null {
  const dateStr = finalExam.date?.trim() || '';
  const dtStart = formatLocalDateTime(dateStr, finalExam.startMin);
  const safeEndMin =
    finalExam.endMin > finalExam.startMin
      ? finalExam.endMin
      : finalExam.startMin + 90;
  const dtEnd = formatLocalDateTime(dateStr, safeEndMin);
  if (!dtStart || !dtEnd) return null;

  const summary = `اختبار نهائي: ${item.courseTitle}`;
  const hijri = formatHijriDate(dateStr);
  const gregorian = formatReadableDate(dateStr);
  const dayText = finalExam.day ? dayLabel(finalExam.day) : '';

  const descLines = [
    `المقرر: ${item.courseTitle} (${item.courseCode})`,
    `الرقم المرجعي (CRN): ${item.section.crn}`,
    item.section.instructor ? `المحاضر: ${item.section.instructor}` : null,
    `التاريخ الميلادي: ${dayText ? `${dayText}، ` : ''}${gregorian}`,
    hijri ? `التاريخ الهجري: ${hijri}` : null,
    `الوقت: ${formatMinutes(finalExam.startMin)} - ${formatMinutes(safeEndMin)}`,
    'تنبيه: يُرجى مطابقة الموعد والقاعة مع نظام بانر الرسمي قبل الاختبار.',
    'تم التصدير من منصة خُطّة — منظم الجداول لطلاب كلية الشريعة',
  ].filter((line): line is string => Boolean(line));

  const uid = `khutta-final-${sanitizeUidToken(item.courseCode)}-${sanitizeUidToken(item.section.crn)}-${sanitizeUidToken(dateStr)}-${index}@khutta.app`;

  return [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=Asia/Riyadh:${dtStart}`,
    `DTEND;TZID=Asia/Riyadh:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(descLines.join('\n'))}`,
    'STATUS:CONFIRMED',
    ...buildAlarms(summary, reminderPreset),
    'END:VEVENT',
  ];
}

export function buildFinalsIcsContent(
  items: GeneratedScheduleItem[],
  reminderPreset: CalendarReminderPreset = 'day_and_hours'
): { ics: string; count: number; skipped: number } {
  const dtStamp = formatUtcTimestamp(new Date());
  const eventBlocks: string[] = [];
  let count = 0;
  let skipped = 0;

  for (const item of items) {
    if (!item.section.finals || item.section.finals.length === 0) {
      skipped += 1;
      continue;
    }
    let addedForCourse = false;
    item.section.finals.forEach((finalExam, idx) => {
      const eventLines = buildEventLines(
        item,
        finalExam,
        dtStamp,
        reminderPreset,
        idx
      );
      if (eventLines) {
        eventBlocks.push(...eventLines);
        count += 1;
        addedForCourse = true;
      }
    });
    if (!addedForCourse) {
      skipped += 1;
    }
  }

  const allLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Khutta//Sharia Finals Calendar//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText('الاختبارات النهائية — خُطّة')}`,
    'X-WR-TIMEZONE:Asia/Riyadh',
    ...RIYADH_TIMEZONE_BLOCK,
    ...eventBlocks,
    'END:VCALENDAR',
  ];

  const folded = allLines.map(foldIcsLine).join('\r\n') + '\r\n';
  return { ics: folded, count, skipped };
}

export function downloadFinalsCalendarIcs(
  items: GeneratedScheduleItem[],
  reminderPreset: CalendarReminderPreset = 'day_and_hours',
  filename = 'khutta-finals.ics'
): { count: number; skipped: number } {
  const { ics, count, skipped } = buildFinalsIcsContent(items, reminderPreset);
  if (count === 0) {
    return { count: 0, skipped };
  }

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return { count, skipped };
}
