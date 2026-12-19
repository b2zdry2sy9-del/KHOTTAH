import type { CourseColor, GeneratedSchedule } from '../types/schedule';
import {
  WEEK_DAYS,
  dayLabel,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  parseSeatInfo,
  resolveColorClasses,
} from './scheduleEngine';

interface HexColorSet {
  bg: string;
  border: string;
  accent: string;
  text: string;
  subText: string;
}

const HEX_PALETTE: Record<string, HexColorSet> = {
  'bg-indigo-50 dark:bg-indigo-950/60': {
    bg: '#EEF2FF',
    border: '#A5B4FC',
    accent: '#4F46E5',
    text: '#1E1B4B',
    subText: '#3730A3',
  },
  'bg-emerald-50 dark:bg-emerald-950/60': {
    bg: '#ECFDF5',
    border: '#6EE7B7',
    accent: '#059669',
    text: '#064E3B',
    subText: '#065F46',
  },
  'bg-amber-50 dark:bg-amber-950/60': {
    bg: '#FFFBEB',
    border: '#FCD34D',
    accent: '#D97706',
    text: '#451A03',
    subText: '#92400E',
  },
  'bg-rose-50 dark:bg-rose-950/60': {
    bg: '#FFF1F2',
    border: '#FDA4AF',
    accent: '#E11D48',
    text: '#4C0519',
    subText: '#9F1239',
  },
  'bg-sky-50 dark:bg-sky-950/60': {
    bg: '#F0F9FF',
    border: '#7DD3FC',
    accent: '#0284C7',
    text: '#0C4A6E',
    subText: '#075985',
  },
  'bg-purple-50 dark:bg-purple-950/60': {
    bg: '#FAF5FF',
    border: '#D8B4FE',
    accent: '#9333EA',
    text: '#3B0764',
    subText: '#6B21A8',
  },
  'bg-teal-50 dark:bg-teal-950/60': {
    bg: '#F0FDFA',
    border: '#5EEAD4',
    accent: '#0D9488',
    text: '#134E4A',
    subText: '#115E59',
  },
  'bg-orange-50 dark:bg-orange-950/60': {
    bg: '#FFF7ED',
    border: '#FDBA74',
    accent: '#EA580C',
    text: '#431407',
    subText: '#9A3412',
  },
  'bg-cyan-50 dark:bg-cyan-950/60': {
    bg: '#ECFEFF',
    border: '#67E8F9',
    accent: '#0891B2',
    text: '#083344',
    subText: '#155E75',
  },
  'bg-pink-50 dark:bg-pink-950/60': {
    bg: '#FDF2F8',
    border: '#F9A8D4',
    accent: '#DB2777',
    text: '#500724',
    subText: '#9D174D',
  },
  'bg-lime-50 dark:bg-lime-950/60': {
    bg: '#F7FEE7',
    border: '#BEF264',
    accent: '#65A30D',
    text: '#1A2E05',
    subText: '#3F6212',
  },
  'bg-violet-50 dark:bg-violet-950/60': {
    bg: '#F5F3FF',
    border: '#C4B5FD',
    accent: '#7C3AED',
    text: '#2E1065',
    subText: '#5B21B6',
  },
};

function getHexColors(color: CourseColor): HexColorSet {
  const resolved = resolveColorClasses(color);
  return (
    HEX_PALETTE[resolved.bg] ??
    HEX_PALETTE['bg-indigo-50 dark:bg-indigo-950/60']
  );
}

const DAY_ORDER: Record<string, number> = {
  S: 0,
  U: 1,
  M: 2,
  T: 3,
  W: 4,
  R: 5,
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines?: number
): string[] {
  const clean = text.trim();
  if (!clean) return [];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        // Single long word fallback
        let sliced = word;
        while (sliced.length > 1 && ctx.measureText(`${sliced}…`).width > maxWidth) {
          sliced = sliced.slice(0, -1);
        }
        lines.push(`${sliced}…`);
        current = '';
      }
      if (maxLines && lines.length >= maxLines) {
        break;
      }
    }
  }

  if (current && (!maxLines || lines.length < maxLines)) {
    lines.push(current);
  } else if (current && maxLines && lines.length === maxLines) {
    let last = lines[maxLines - 1];
    while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1);
    }
    lines[maxLines - 1] = `${last}…`;
  }

  return lines;
}

function truncateLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let s = text;
  while (s.length > 1 && ctx.measureText(`${s}…`).width > maxWidth) {
    s = s.slice(0, -1);
  }
  return `${s}…`;
}

export interface ExportScheduleImageOptions {
  schedule: GeneratedSchedule;
  scheduleNumber: number;
  totalSchedules: number;
  offDays: string[];
}

export async function exportScheduleToPng(
  options: ExportScheduleImageOptions
): Promise<void> {
  const { schedule, scheduleNumber, totalSchedules, offDays } = options;

  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with fallback fonts
    }
  }

  const FONT_AR = '"Cairo", "Segoe UI", Tahoma, Arial, sans-serif';
  const FONT_MONO = '"IBM Plex Mono", "Cairo", monospace';

  const WIDTH = 1400;
  const PADDING = 40;
  const CONTENT_W = WIDTH - PADDING * 2; // 1320
  const RIGHT_EDGE = WIDTH - PADDING; // 1360
  const LEFT_EDGE = PADDING; // 40

  // Grid metrics
  const startHour = Math.max(
    7,
    Math.min(8, Math.floor(schedule.earliestStart / 60))
  );
  const endHour = Math.min(
    23,
    Math.max(15, Math.ceil(schedule.latestEnd / 60))
  );
  const totalHours = Math.max(8, endHour - startHour);
  const gridStartMin = startHour * 60;
  const gridEndMin = endHour * 60;
  const PX_PER_HOUR = 84;
  const GRID_HEADER_H = 48;
  const GRID_BODY_H = totalHours * PX_PER_HOUR;
  const TIME_COL_W = 100;
  const DAY_COL_W = (CONTENT_W - TIME_COL_W) / WEEK_DAYS.length; // 244

  // Prepare sorted table rows (chronological finals or original order)
  const items = [...schedule.items].sort((a, b) => {
    const fa = a.section.finals[0];
    const fb = b.section.finals[0];
    if (!fa && !fb) return a.courseCode.localeCompare(b.courseCode);
    if (!fa) return 1;
    if (!fb) return -1;
    if (fa.date && fb.date && fa.date !== fb.date) {
      return fa.date.localeCompare(fb.date);
    }
    const dayDiff = (DAY_ORDER[fa.day] ?? 9) - (DAY_ORDER[fb.day] ?? 9);
    if (dayDiff !== 0) return dayDiff;
    return fa.startMin - fb.startMin;
  });

  // Detect same-day exams
  const examDateCounts = new Map<string, number>();
  for (const item of items) {
    const f = item.section.finals[0];
    if (!f) continue;
    const key = f.date?.trim()
      ? `date:${f.date.trim()}`
      : f.day
      ? `day:${f.day}`
      : '';
    if (key) examDateCounts.set(key, (examDateCounts.get(key) ?? 0) + 1);
  }
  const hasSameDayFinals = Array.from(examDateCounts.values()).some(
    (cnt) => cnt > 1
  );

  // Measure canvas context for dynamic table row heights
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) {
    throw new Error('تعذر إنشاء لوحة الرسم لتصدير الصورة.');
  }
  mCtx.direction = 'rtl';

  // Table column widths (Right to Left, summing to CONTENT_W = 1320)
  const COL_COURSE_W = 280;
  const COL_CRN_W = 150;
  const COL_INFO_W = 220;
  const COL_MEETINGS_W = 360;
  const COL_FINAL_W = 310;

  interface MeasuredRow {
    item: (typeof items)[number];
    courseTitleLines: string[];
    meetingsLines: string[];
    instructorLine: string;
    seatLabel: string;
    seatTone: 'ok' | 'low' | 'full' | 'none';
    finalLine1: string;
    finalLine2: string;
    isFinalClash: boolean;
    rowHeight: number;
  }

  const measuredRows: MeasuredRow[] = items.map((item) => {
    mCtx.font = `700 14px ${FONT_AR}`;
    const courseTitleLines = wrapLines(
      mCtx,
      item.courseTitle,
      COL_COURSE_W - 38,
      2
    );

    mCtx.font = `600 13px ${FONT_AR}`;
    const meetingsStr = formatCompactMeetings(item.section.meetings);
    const meetingsLines = wrapLines(mCtx, meetingsStr, COL_MEETINGS_W - 28, 3);

    const seat = parseSeatInfo(item.section.status, item.section.isClosed);
    let seatLabel = '';
    let seatTone: MeasuredRow['seatTone'] = 'none';
    if (seat) {
      seatLabel = `المقاعد: ${seat.remaining} من ${seat.capacity}`;
      seatTone =
        seat.remaining === 0 ? 'full' : seat.remaining <= 5 ? 'low' : 'ok';
    } else if (item.section.isClosed) {
      seatLabel = 'الحالة: مغلقة';
      seatTone = 'full';
    } else {
      seatLabel = 'الحالة: مفتوحة';
      seatTone = 'ok';
    }

    const instructorClean = item.section.instructor?.trim();
    mCtx.font = `700 13.5px ${FONT_AR}`;
    const instructorLine = instructorClean
      ? truncateLine(mCtx, instructorClean, COL_INFO_W - 24)
      : 'المحاضر غير محدد';

    const final = item.section.finals[0];
    const finalKey = final
      ? final.date?.trim()
        ? `date:${final.date.trim()}`
        : final.day
        ? `day:${final.day}`
        : ''
      : '';
    const isFinalClash = Boolean(
      finalKey && (examDateCounts.get(finalKey) ?? 0) > 1
    );

    let finalLine1 = 'غير محدد';
    let finalLine2 = '';
    if (final) {
      finalLine1 = `${dayLabel(final.day)}${
        final.date ? ` · ${formatReadableDate(final.date)}` : ''
      }`;
      finalLine2 = `${formatMinutes(final.startMin)} – ${formatMinutes(
        final.endMin
      )}`;
    }

    const altCrnsText =
      item.altCrns && item.altCrns.length > 0
        ? `بدائل: ${item.altCrns.join('، ')}`
        : '';

    const maxLinesHeight = Math.max(
      courseTitleLines.length * 20 + 22,
      meetingsLines.length * 20 + 8,
      altCrnsText ? 68 : 54
    );
    const rowHeight = Math.max(altCrnsText ? 82 : 68, maxLinesHeight + 22);

    return {
      item,
      courseTitleLines,
      meetingsLines,
      instructorLine,
      seatLabel,
      seatTone,
      finalLine1,
      finalLine2,
      isFinalClash,
      rowHeight,
    };
  });

  // Layout vertical flow
  const HEADER_H = 88;
  const GAP_1 = 22;
  const GRID_TOTAL_H = GRID_HEADER_H + GRID_BODY_H;
  const GAP_2 = 28;
  const SECTION_TITLE_H = 38;
  const WARNING_H = hasSameDayFinals ? 44 : 0;
  const TABLE_HEADER_H = 44;
  const TABLE_ROWS_H = measuredRows.reduce((acc, r) => acc + r.rowHeight, 0);
  const FOOTER_GAP = 24;
  const FOOTER_H = 40;

  const TOTAL_HEIGHT =
    PADDING +
    HEADER_H +
    GAP_1 +
    GRID_TOTAL_H +
    GAP_2 +
    SECTION_TITLE_H +
    WARNING_H +
    TABLE_HEADER_H +
    TABLE_ROWS_H +
    FOOTER_GAP +
    FOOTER_H +
    PADDING;

  const SCALE = 2;
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH * SCALE;
  canvas.height = TOTAL_HEIGHT * SCALE;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('تعذر تهيئة سياق الرسم.');
  }

  ctx.scale(SCALE, SCALE);
  ctx.direction = 'rtl';
  ctx.textBaseline = 'middle';

  // 1. Pure crisp white canvas background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, WIDTH, TOTAL_HEIGHT);

  let cursorY = PADDING;

  // 2. Top Header
  // Brand icon square (top right) matching KhuttaLogo & favicon
  const brandBoxSize = 52;
  const brandBoxX = RIGHT_EDGE - brandBoxSize;
  const brandBoxY = cursorY + 8;
  ctx.save();
  ctx.translate(brandBoxX, brandBoxY);
  ctx.scale(brandBoxSize / 64, brandBoxSize / 64);

  const brandGrad = ctx.createLinearGradient(6, 4, 58, 60);
  brandGrad.addColorStop(0, '#0D9488');
  brandGrad.addColorStop(1, '#0F766E');
  ctx.fillStyle = brandGrad;
  drawRoundedRect(ctx, 2, 2, 60, 60, 16);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  drawRoundedRect(ctx, 13, 14, 38, 36, 7);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(13, 24);
  ctx.lineTo(51, 24);
  ctx.moveTo(23, 10);
  ctx.lineTo(23, 17);
  ctx.moveTo(41, 10);
  ctx.lineTo(41, 17);
  ctx.stroke();

  // Conflict-free slot blocks inside emblem (white + warm gold)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  drawRoundedRect(ctx, 19, 30, 10, 6, 2);
  ctx.fill();

  ctx.fillStyle = '#FBBF24';
  drawRoundedRect(ctx, 34, 30, 11, 6, 2);
  ctx.fill();
  drawRoundedRect(ctx, 19, 39, 17, 5.5, 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  drawRoundedRect(ctx, 39, 39, 6, 5.5, 2);
  ctx.fill();
  ctx.restore();

  // Brand Title & Subtitle
  const titleX = brandBoxX - 16;
  ctx.fillStyle = '#0F172A';
  ctx.font = `800 24px ${FONT_AR}`;
  ctx.textAlign = 'right';
  ctx.fillText('خُطّة — منظم الجداول لطلاب كلية الشريعة', titleX, cursorY + 22);

  const offDaysText =
    offDays.length > 0
      ? ` · أيام الإجازة: ${offDays.map((d) => dayLabel(d)).join('، ')}`
      : '';
  ctx.fillStyle = '#475569';
  ctx.font = `600 13.5px ${FONT_AR}`;
  ctx.fillText(
    `عدد المقررات: ${items.length} · أيام الدوام: ${schedule.daysUsed.length} · أوقات المحاضرات: ${formatMinutes(
      schedule.earliestStart
    )} – ${formatMinutes(schedule.latestEnd)}${offDaysText}`,
    titleX,
    cursorY + 52
  );

  // Left-side summary badges (sharp clean cards)
  const statCards = [
    {
      label: 'رقم الخطة',
      value: `${scheduleNumber} / ${totalSchedules}`,
    },
    {
      label: 'إجمالي الفراغات',
      value: `${schedule.totalGapMin} دقيقة`,
    },
  ];
  let cardCursorX = LEFT_EDGE;
  for (const card of statCards) {
    const cardW = 144;
    const cardH = 56;
    const cardY = cursorY + 6;
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, cardCursorX, cardY, cardW, cardH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748B';
    ctx.font = `600 11.5px ${FONT_AR}`;
    ctx.fillText(card.label, cardCursorX + cardW / 2, cardY + 19);

    ctx.fillStyle = '#0F172A';
    ctx.font = `700 14.5px ${FONT_AR}`;
    ctx.fillText(card.value, cardCursorX + cardW / 2, cardY + 40);

    cardCursorX += cardW + 12;
  }

  // Subtle divider under header
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(LEFT_EDGE, cursorY + HEADER_H - 6);
  ctx.lineTo(RIGHT_EDGE, cursorY + HEADER_H - 6);
  ctx.stroke();

  cursorY += HEADER_H + GAP_1;

  // 3. Weekly Timetable Grid Card
  const gridTop = cursorY;
  const gridLeft = LEFT_EDGE;

  // Outer card background + clip for clean rounded corners
  ctx.save();
  drawRoundedRect(ctx, gridLeft, gridTop, CONTENT_W, GRID_TOTAL_H, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();

  // Header row background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(gridLeft, gridTop, CONTENT_W, GRID_HEADER_H);

  // Day columns background (shade offDays softly)
  const timeColRight = RIGHT_EDGE;
  const timeColLeft = timeColRight - TIME_COL_W;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(timeColLeft, gridTop + GRID_HEADER_H, TIME_COL_W, GRID_BODY_H);

  // Header label: الوقت
  ctx.fillStyle = '#475569';
  ctx.font = `700 13.5px ${FONT_AR}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    'الوقت',
    timeColLeft + TIME_COL_W / 2,
    gridTop + GRID_HEADER_H / 2
  );

  // Draw 5 day columns (Right to Left: Sunday is closest to time column)
  WEEK_DAYS.forEach((day, idx) => {
    const colRight = timeColLeft - idx * DAY_COL_W;
    const colLeft = colRight - DAY_COL_W;
    const isOff = offDays.includes(day.code);

    if (isOff) {
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(colLeft, gridTop, DAY_COL_W, GRID_TOTAL_H);
    }

    // Header text
    ctx.fillStyle = isOff ? '#64748B' : '#0F172A';
    ctx.font = `700 14.5px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      isOff ? `${day.label} (أوف)` : day.label,
      colLeft + DAY_COL_W / 2,
      gridTop + GRID_HEADER_H / 2
    );

    // Vertical divider on the right edge of this day column
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(colRight, gridTop);
    ctx.lineTo(colRight, gridTop + GRID_TOTAL_H);
    ctx.stroke();
  });

  // Header bottom border
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(gridLeft, gridTop + GRID_HEADER_H);
  ctx.lineTo(RIGHT_EDGE, gridTop + GRID_HEADER_H);
  ctx.stroke();

  // Horizontal hour lines & time labels
  const bodyTop = gridTop + GRID_HEADER_H;
  for (let i = 0; i < totalHours; i++) {
    const h = startHour + i;
    const y = bodyTop + i * PX_PER_HOUR;

    // Horizontal line across whole grid
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gridLeft, y);
    ctx.lineTo(RIGHT_EDGE, y);
    ctx.stroke();

    // Half-hour subtle dashed guide
    const halfY = y + PX_PER_HOUR / 2;
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#F1F5F9';
    ctx.beginPath();
    ctx.moveTo(gridLeft, halfY);
    ctx.lineTo(timeColLeft, halfY);
    ctx.stroke();
    ctx.restore();

    // Hour label in time column
    ctx.fillStyle = '#334155';
    ctx.font = `700 13px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText(formatMinutes(h * 60), timeColLeft + TIME_COL_W / 2, y + 18);
  }

  // Lecture blocks inside each day column
  WEEK_DAYS.forEach((day, dayIdx) => {
    const colRight = timeColLeft - dayIdx * DAY_COL_W;
    const colLeft = colRight - DAY_COL_W;

    const dayBlocks = items.flatMap((item) =>
      item.section.meetings
        .filter((m) => m.day === day.code)
        .map((m) => ({ item, meeting: m }))
    );

    for (const { item, meeting } of dayBlocks) {
      const clampedStart = Math.max(meeting.startMin, gridStartMin);
      const clampedEnd = Math.min(meeting.endMin, gridEndMin);
      if (clampedEnd <= clampedStart) continue;

      const topOffset = ((clampedStart - gridStartMin) / 60) * PX_PER_HOUR;
      const rawHeight = ((clampedEnd - clampedStart) / 60) * PX_PER_HOUR;
      const blockH = Math.max(54, rawHeight - 4);
      const blockY = bodyTop + topOffset + 2;
      const blockX = colLeft + 6;
      const blockW = DAY_COL_W - 12;

      const hex = getHexColors(item.color);

      // Block background & border
      ctx.fillStyle = hex.bg;
      ctx.strokeStyle = hex.border;
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, blockX, blockY, blockW, blockH, 8);
      ctx.fill();
      ctx.stroke();

      // Right accent bar inside block (RTL side)
      ctx.fillStyle = hex.accent;
      drawRoundedRect(ctx, blockX + blockW - 5, blockY + 2, 5, blockH - 4, 3);
      ctx.fill();

      // Text inside block
      const textRightX = blockX + blockW - 14;
      const textMaxW = blockW - 22;

      ctx.textAlign = 'right';
      ctx.fillStyle = hex.text;
      ctx.font = `700 13.5px ${FONT_AR}`;
      const titleText = truncateLine(ctx, item.courseTitle, textMaxW);
      ctx.fillText(titleText, textRightX, blockY + 17);

      if (blockH >= 64) {
        ctx.fillStyle = hex.subText;
        ctx.font = `600 11.5px ${FONT_AR}`;
        const altSuffix =
          item.altCrns && item.altCrns.length > 0
            ? ` (+${item.altCrns.length})`
            : '';
        const metaText = `${item.courseCode} · CRN ${item.section.crn}${altSuffix}`;
        ctx.fillText(truncateLine(ctx, metaText, textMaxW), textRightX, blockY + 35);

        ctx.fillStyle = hex.text;
        ctx.font = `700 12px ${FONT_AR}`;
        const timeStr = `${formatMinutes(meeting.startMin)} – ${formatMinutes(
          meeting.endMin
        )}`;
        ctx.fillText(timeStr, textRightX, blockY + blockH - 14);
      } else {
        // Compact 2-line layout for shorter blocks
        ctx.fillStyle = hex.subText;
        ctx.font = `700 11.5px ${FONT_AR}`;
        const timeStr = `${item.courseCode} · ${formatMinutes(
          meeting.startMin
        )}–${formatMinutes(meeting.endMin)}`;
        ctx.fillText(truncateLine(ctx, timeStr, textMaxW), textRightX, blockY + blockH - 14);
      }
    }
  });

  ctx.restore();

  // Outer crisp border around the whole grid card
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, gridLeft, gridTop, CONTENT_W, GRID_TOTAL_H, 12);
  ctx.stroke();

  cursorY += GRID_TOTAL_H + GAP_2;

  // 4. Courses, CRNs, and Finals Summary Table
  ctx.textAlign = 'right';
  ctx.fillStyle = '#0F172A';
  ctx.font = `800 18px ${FONT_AR}`;
  ctx.fillText(
    'تفاصيل المقررات وأرقام التسجيل (CRN) والاختبارات النهائية',
    RIGHT_EDGE,
    cursorY + 15
  );

  ctx.textAlign = 'left';
  ctx.fillStyle = '#475569';
  ctx.font = `600 13px ${FONT_AR}`;
  ctx.fillText(
    `إجمالي الشعب المختارة: ${items.length}`,
    LEFT_EDGE,
    cursorY + 15
  );

  cursorY += SECTION_TITLE_H;

  if (hasSameDayFinals) {
    ctx.fillStyle = '#FFFBEB';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, LEFT_EDGE, cursorY, CONTENT_W, 34, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#92400E';
    ctx.font = `700 12.5px ${FONT_AR}`;
    ctx.fillText(
      'تنبيه: يوجد أكثر من اختبار نهائي في نفس اليوم ضمن هذا الجدول (مُميّز باللون الكهرماني بالأسفل).',
      RIGHT_EDGE - 14,
      cursorY + 17
    );
    cursorY += WARNING_H;
  }

  const tableTop = cursorY;
  const tableTotalH = TABLE_HEADER_H + TABLE_ROWS_H;

  ctx.save();
  drawRoundedRect(ctx, LEFT_EDGE, tableTop, CONTENT_W, tableTotalH, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();

  // Column x boundaries (right to left)
  const colStarts = {
    courseRight: RIGHT_EDGE,
    courseLeft: RIGHT_EDGE - COL_COURSE_W,
    crnRight: RIGHT_EDGE - COL_COURSE_W,
    crnLeft: RIGHT_EDGE - COL_COURSE_W - COL_CRN_W,
    infoRight: RIGHT_EDGE - COL_COURSE_W - COL_CRN_W,
    infoLeft: RIGHT_EDGE - COL_COURSE_W - COL_CRN_W - COL_INFO_W,
    meetingsRight: RIGHT_EDGE - COL_COURSE_W - COL_CRN_W - COL_INFO_W,
    meetingsLeft:
      RIGHT_EDGE - COL_COURSE_W - COL_CRN_W - COL_INFO_W - COL_MEETINGS_W,
    finalRight:
      RIGHT_EDGE - COL_COURSE_W - COL_CRN_W - COL_INFO_W - COL_MEETINGS_W,
    finalLeft: LEFT_EDGE,
  };

  // Table header background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(LEFT_EDGE, tableTop, CONTENT_W, TABLE_HEADER_H);

  ctx.fillStyle = '#334155';
  ctx.font = `700 13.5px ${FONT_AR}`;
  ctx.textAlign = 'right';
  const headerMidY = tableTop + TABLE_HEADER_H / 2;
  ctx.fillText('المقرر', colStarts.courseRight - 16, headerMidY);
  ctx.fillText('الشعبة والمرجع', colStarts.crnRight - 14, headerMidY);
  ctx.fillText('المقاعد والمحاضر', colStarts.infoRight - 14, headerMidY);
  ctx.fillText('أوقات المحاضرات', colStarts.meetingsRight - 14, headerMidY);
  ctx.fillText('الاختبار النهائي', colStarts.finalRight - 14, headerMidY);

  // Header bottom border
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(LEFT_EDGE, tableTop + TABLE_HEADER_H);
  ctx.lineTo(RIGHT_EDGE, tableTop + TABLE_HEADER_H);
  ctx.stroke();

  let rowY = tableTop + TABLE_HEADER_H;
  measuredRows.forEach((row, idx) => {
    const { item, rowHeight } = row;
    const hex = getHexColors(item.color);

    // Subtle alternating clean white / ultra-light tint
    if (idx % 2 === 1) {
      ctx.fillStyle = '#FCFDFF';
      ctx.fillRect(LEFT_EDGE, rowY, CONTENT_W, rowHeight);
    }

    const rowTop = rowY;
    const rowMidY = rowTop + rowHeight / 2;

    // 1. Course column (colored vertical bar + title + code)
    ctx.fillStyle = hex.accent;
    drawRoundedRect(ctx, colStarts.courseRight - 14, rowTop + 12, 6, rowHeight - 24, 3);
    ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 14px ${FONT_AR}`;
    const titleStartY =
      row.courseTitleLines.length === 1 ? rowMidY - 10 : rowMidY - 18;
    row.courseTitleLines.forEach((line, lIdx) => {
      ctx.fillText(line, colStarts.courseRight - 28, titleStartY + lIdx * 20);
    });

    ctx.fillStyle = '#475569';
    ctx.font = `600 12px ${FONT_AR}`;
    ctx.fillText(
      `رمز المقرر: ${item.courseCode}`,
      colStarts.courseRight - 28,
      titleStartY + row.courseTitleLines.length * 20 + 2
    );

    // 2. CRN & Section column
    const badgeW = 114;
    const badgeH = 28;
    const badgeX = colStarts.crnRight - 14 - badgeW;
    const hasAlts = Boolean(item.altCrns && item.altCrns.length > 0);
    const badgeY = hasAlts ? rowMidY - 28 : rowMidY - 22;
    ctx.fillStyle = '#F0FDFA';
    ctx.strokeStyle = '#99F6E4';
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#115E59';
    ctx.font = `700 14px ${FONT_MONO}`;
    ctx.fillText(item.section.crn, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#475569';
    ctx.font = `600 12px ${FONT_AR}`;
    ctx.fillText(
      `شعبة ${item.section.section || '-'}`,
      colStarts.crnRight - 16,
      hasAlts ? rowMidY + 11 : rowMidY + 18
    );

    if (item.altCrns && item.altCrns.length > 0) {
      ctx.fillStyle = '#0F766E';
      ctx.font = `600 11px ${FONT_AR}`;
      const altsLine = truncateLine(
        ctx,
        `+${item.altCrns.length} ${item.altCrns.length === 1 ? 'بديل' : 'بدائل'}: ${item.altCrns.join('، ')}`,
        COL_CRN_W - 24
      );
      ctx.fillText(altsLine, colStarts.crnRight - 16, rowMidY + 28);
    }

    // 3. Seats & Instructor column
    ctx.textAlign = 'right';
    ctx.fillStyle =
      row.seatTone === 'full'
        ? '#BE123C'
        : row.seatTone === 'low'
        ? '#B45309'
        : row.seatTone === 'ok'
        ? '#047857'
        : '#334155';
    ctx.font = `700 12.5px ${FONT_AR}`;
    ctx.fillText(row.seatLabel, colStarts.infoRight - 14, rowMidY - 10);

    ctx.fillStyle = item.section.instructor?.trim() ? '#0F172A' : '#64748B';
    ctx.font = `700 13.5px ${FONT_AR}`;
    ctx.fillText(row.instructorLine, colStarts.infoRight - 14, rowMidY + 13);

    // 4. Meetings column
    ctx.textAlign = 'right';
    ctx.fillStyle = '#1E293B';
    ctx.font = `600 13px ${FONT_AR}`;
    const meetTotalH = row.meetingsLines.length * 20;
    const meetStartY = rowMidY - meetTotalH / 2 + 10;
    row.meetingsLines.forEach((line, lIdx) => {
      ctx.fillText(line, colStarts.meetingsRight - 14, meetStartY + lIdx * 20);
    });

    // 5. Final Exam column
    if (row.isFinalClash) {
      ctx.fillStyle = '#FFFBEB';
      ctx.fillRect(colStarts.finalLeft, rowTop, COL_FINAL_W, rowHeight);
    }

    ctx.textAlign = 'right';
    if (row.finalLine2) {
      ctx.fillStyle = row.isFinalClash ? '#92400E' : '#0F172A';
      ctx.font = `700 13px ${FONT_AR}`;
      ctx.fillText(row.finalLine1, colStarts.finalRight - 14, rowMidY - 10);

      ctx.fillStyle = row.isFinalClash ? '#B45309' : '#0F766E';
      ctx.font = `700 12.5px ${FONT_AR}`;
      ctx.fillText(row.finalLine2, colStarts.finalRight - 14, rowMidY + 12);
    } else {
      ctx.fillStyle = '#64748B';
      ctx.font = `600 12.5px ${FONT_AR}`;
      ctx.fillText(row.finalLine1, colStarts.finalRight - 14, rowMidY);
    }

    // Bottom row divider
    if (idx < measuredRows.length - 1) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(LEFT_EDGE, rowTop + rowHeight);
      ctx.lineTo(RIGHT_EDGE, rowTop + rowHeight);
      ctx.stroke();
    }

    rowY += rowHeight;
  });

  // Vertical column separators inside table (drawn once across full table height)
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  for (const xLine of [
    colStarts.courseLeft,
    colStarts.crnLeft,
    colStarts.infoLeft,
    colStarts.meetingsLeft,
  ]) {
    ctx.beginPath();
    ctx.moveTo(xLine, tableTop);
    ctx.lineTo(xLine, tableTop + tableTotalH);
    ctx.stroke();
  }

  ctx.restore();

  // Outer border of summary table
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, LEFT_EDGE, tableTop, CONTENT_W, tableTotalH, 12);
  ctx.stroke();

  // 5. Footer Strip
  const footerY = tableTop + tableTotalH + FOOTER_GAP + 14;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#64748B';
  ctx.font = `600 12.5px ${FONT_AR}`;
  ctx.fillText(
    'تم إنشاء هذه الصورة عبر أداة خُطّة · يرجى مطابقة الأرقام المرجعية عند التسجيل في نظام بانر',
    RIGHT_EDGE,
    footerY
  );

  const crnList = items.map((i) => i.section.crn).join(' · ');
  ctx.textAlign = 'left';
  ctx.fillStyle = '#334155';
  ctx.font = `700 12.5px ${FONT_MONO}`;
  ctx.fillText(`CRNs: ${crnList}`, LEFT_EDGE, footerY);

  // Convert to PNG blob and download
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png', 1.0)
  );
  if (!blob) {
    throw new Error('تعذر توليد ملف الصورة.');
  }

  const url = URL.createObjectURL(blob);
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = `khutta-schedule-${scheduleNumber}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
