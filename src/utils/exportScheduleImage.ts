import type { CourseColor, GeneratedSchedule } from '../types/schedule';
import {
  WEEK_DAYS,
  dayLabel,
  formatCompactMeetings,
  formatHijriDate,
  formatMinutes,
  formatReadableDate,
  formatShortGregorianDate,
  parseSeatInfo,
  resolveColorClasses,
} from './scheduleEngine';

import type { AppThemeId } from '../themes';
import { getAppTheme } from '../themes';

export type ExportTheme = 'light' | 'dark' | 'emerald';
export type ExportFormat = 'landscape' | 'wallpaper';

interface HexColorSet {
  bg: string;
  border: string;
  accent: string;
  text: string;
  subText: string;
}

interface ThemeTokens {
  canvasBg: string;
  canvasBgEnd?: string;
  cardBg: string;
  headerRowBg: string;
  altRowBg: string;
  offDayBg: string;
  borderStrong: string;
  borderSoft: string;
  dashLine: string;
  titleText: string;
  bodyText: string;
  mutedText: string;
  timeText: string;
  crnBg: string;
  crnBorder: string;
  crnText: string;
  accentPrimary: string;
  accentGold: string;
  accentSoftText: string;
  statBg: string;
  statBorder: string;
  warnBg: string;
  warnBorder: string;
  warnText: string;
  warnSubText: string;
  seatFull: string;
  seatLow: string;
  seatOk: string;
  seatNone: string;
  palette: Record<string, HexColorSet>;
}

const LIGHT_HEX_PALETTE: Record<string, HexColorSet> = {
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

const DARK_HEX_PALETTE: Record<string, HexColorSet> = {
  'bg-indigo-50 dark:bg-indigo-950/60': {
    bg: '#1E1B4B',
    border: '#6366F1',
    accent: '#818CF8',
    text: '#EEF2FF',
    subText: '#C7D2FE',
  },
  'bg-emerald-50 dark:bg-emerald-950/60': {
    bg: '#063B2D',
    border: '#10B981',
    accent: '#34D399',
    text: '#ECFDF5',
    subText: '#A7F3D0',
  },
  'bg-amber-50 dark:bg-amber-950/60': {
    bg: '#3B2306',
    border: '#D97706',
    accent: '#FBBF24',
    text: '#FEF3C7',
    subText: '#FDE68A',
  },
  'bg-rose-50 dark:bg-rose-950/60': {
    bg: '#3F0E1D',
    border: '#E11D48',
    accent: '#FB7185',
    text: '#FFE4E6',
    subText: '#FECDD3',
  },
  'bg-sky-50 dark:bg-sky-950/60': {
    bg: '#0B2E45',
    border: '#0EA5E9',
    accent: '#38BDF8',
    text: '#E0F2FE',
    subText: '#BAE6FD',
  },
  'bg-purple-50 dark:bg-purple-950/60': {
    bg: '#2E1049',
    border: '#A855F7',
    accent: '#C084FC',
    text: '#F3E8FF',
    subText: '#E9D5FF',
  },
  'bg-teal-50 dark:bg-teal-950/60': {
    bg: '#0B3534',
    border: '#14B8A6',
    accent: '#2DD4BF',
    text: '#CCFBF1',
    subText: '#99F6E4',
  },
  'bg-orange-50 dark:bg-orange-950/60': {
    bg: '#3C1B09',
    border: '#EA580C',
    accent: '#FB923C',
    text: '#FFEDD5',
    subText: '#FED7AA',
  },
  'bg-cyan-50 dark:bg-cyan-950/60': {
    bg: '#083344',
    border: '#06B6D4',
    accent: '#22D3EE',
    text: '#CFFAFE',
    subText: '#A5F3FC',
  },
  'bg-pink-50 dark:bg-pink-950/60': {
    bg: '#400E26',
    border: '#EC4899',
    accent: '#F472B6',
    text: '#FCE7F3',
    subText: '#FBCFE8',
  },
  'bg-lime-50 dark:bg-lime-950/60': {
    bg: '#1E2F09',
    border: '#84CC16',
    accent: '#A3E635',
    text: '#ECFCCB',
    subText: '#D9F99D',
  },
  'bg-violet-50 dark:bg-violet-950/60': {
    bg: '#27134D',
    border: '#8B5CF6',
    accent: '#A78BFA',
    text: '#EDE9FE',
    subText: '#DDD6FE',
  },
};

function getThemeTokens(
  theme: ExportTheme,
  accentTheme: AppThemeId = 'teal'
): ThemeTokens {
  const accent = getAppTheme(accentTheme).exportPalette;
  if (theme === 'dark') {
    return {
      canvasBg: '#0B1120',
      canvasBgEnd: '#0F172A',
      cardBg: '#111827',
      headerRowBg: '#162033',
      altRowBg: '#131C2E',
      offDayBg: '#0D1526',
      borderStrong: '#334155',
      borderSoft: '#1E293B',
      dashLine: '#172033',
      titleText: '#F8FAFC',
      bodyText: '#E2E8F0',
      mutedText: '#94A3B8',
      timeText: '#CBD5E1',
      crnBg: accent.darkCrnBg,
      crnBorder: accent.darkCrnBorder,
      crnText: accent.darkCrnText,
      accentPrimary: accent.darkAccent,
      accentGold: '#FBBF24',
      accentSoftText: accent.darkCrnText,
      statBg: '#162033',
      statBorder: '#334155',
      warnBg: '#3B2306',
      warnBorder: '#D97706',
      warnText: '#FDE68A',
      warnSubText: '#FBBF24',
      seatFull: '#FB7185',
      seatLow: '#FBBF24',
      seatOk: '#34D399',
      seatNone: '#94A3B8',
      palette: DARK_HEX_PALETTE,
    };
  }
  if (theme === 'emerald') {
    return {
      canvasBg: accent.canvasBg,
      canvasBgEnd: accent.canvasBgEnd,
      cardBg: '#FFFFFF',
      headerRowBg: accent.headerRowBg,
      altRowBg: accent.altRowBg,
      offDayBg: accent.offDayBg,
      borderStrong: accent.borderStrong,
      borderSoft: accent.borderSoft,
      dashLine: accent.dashLine,
      titleText: accent.titleText,
      bodyText: accent.bodyText,
      mutedText: accent.mutedText,
      timeText: accent.timeText,
      crnBg: accent.crnBg,
      crnBorder: accent.crnBorder,
      crnText: accent.crnText,
      accentPrimary: accent.accentPrimary,
      accentGold: accent.accentGold,
      accentSoftText: accent.accentSoftText,
      statBg: '#FFFFFF',
      statBorder: accent.statBorder,
      warnBg: '#FFFBEB',
      warnBorder: '#F59E0B',
      warnText: '#92400E',
      warnSubText: '#B45309',
      seatFull: '#BE123C',
      seatLow: '#B45309',
      seatOk: '#047857',
      seatNone: accent.mutedText,
      palette: LIGHT_HEX_PALETTE,
    };
  }
  // Classic Light
  return {
    canvasBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    headerRowBg: '#F8FAFC',
    altRowBg: '#FCFDFF',
    offDayBg: '#F1F5F9',
    borderStrong: '#94A3B8',
    borderSoft: '#E2E8F0',
    dashLine: '#F1F5F9',
    titleText: '#0F172A',
    bodyText: '#1E293B',
    mutedText: '#475569',
    timeText: '#334155',
    crnBg: accent.lightCrnBg,
    crnBorder: accent.lightCrnBorder,
    crnText: accent.lightCrnText,
    accentPrimary: accent.accentPrimary,
    accentGold: '#FBBF24',
    accentSoftText: accent.accentPrimary,
    statBg: '#F8FAFC',
    statBorder: '#CBD5E1',
    warnBg: '#FFFBEB',
    warnBorder: '#F59E0B',
    warnText: '#92400E',
    warnSubText: '#B45309',
    seatFull: '#BE123C',
    seatLow: '#B45309',
    seatOk: '#047857',
    seatNone: '#334155',
    palette: LIGHT_HEX_PALETTE,
  };
}

function getHexColors(color: CourseColor, tokens: ThemeTokens): HexColorSet {
  const resolved = resolveColorClasses(color);
  return (
    tokens.palette[resolved.bg] ??
    tokens.palette['bg-indigo-50 dark:bg-indigo-950/60']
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
        let sliced = word;
        while (
          sliced.length > 1 &&
          ctx.measureText(`${sliced}…`).width > maxWidth
        ) {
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

function drawKhuttaLogoMark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  startColor = '#0D9488',
  endColor = '#0F766E'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 64, size / 64);

  const brandGrad = ctx.createLinearGradient(6, 4, 58, 60);
  brandGrad.addColorStop(0, startColor);
  brandGrad.addColorStop(1, endColor);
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
}

function formatShortTime(totalMin: number): string {
  const h24 = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')}`;
}

function sortScheduleItemsByFinal(schedule: GeneratedSchedule) {
  return [...schedule.items].sort((a, b) => {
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
}

function fillCanvasBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  tokens: ThemeTokens
) {
  if (tokens.canvasBgEnd) {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, tokens.canvasBg);
    grad.addColorStop(1, tokens.canvasBgEnd);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = tokens.canvasBg;
  }
  ctx.fillRect(0, 0, width, height);
}

export interface ExportScheduleImageOptions {
  schedule: GeneratedSchedule;
  scheduleNumber: number;
  totalSchedules: number;
  offDays: string[];
  theme?: ExportTheme;
  accentTheme?: AppThemeId;
  format?: ExportFormat;
  showFinalsOnWallpaper?: boolean;
  showCrnsOnWallpaper?: boolean;
  scheduleLabel?: string;
  showLabelOnExport?: boolean;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(13, 148, 136, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const FONT_AR = '"Cairo", "Segoe UI", Tahoma, Arial, sans-serif';
const FONT_MONO = '"IBM Plex Mono", "Cairo", monospace';

function renderLandscapeCanvas(
  options: ExportScheduleImageOptions,
  targetCanvas?: HTMLCanvasElement
): HTMLCanvasElement {
  const {
    schedule,
    scheduleNumber,
    totalSchedules,
    offDays,
    theme = 'light',
    accentTheme = 'teal',
    scheduleLabel,
    showLabelOnExport = true,
  } = options;
  const accentOption = getAppTheme(accentTheme);
  const tokens = getThemeTokens(theme, accentTheme);
  const resolvedLabel = showLabelOnExport
    ? (scheduleLabel ?? schedule.label ?? '').trim()
    : '';

  const WIDTH = 1400;
  const PADDING = 40;
  const CONTENT_W = WIDTH - PADDING * 2;
  const RIGHT_EDGE = WIDTH - PADDING;
  const LEFT_EDGE = PADDING;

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
  const DAY_COL_W = (CONTENT_W - TIME_COL_W) / WEEK_DAYS.length;

  const items = sortScheduleItemsByFinal(schedule);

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

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) {
    throw new Error('تعذر إنشاء لوحة الرسم لتصدير الصورة.');
  }
  mCtx.direction = 'rtl';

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
  const canvas = targetCanvas ?? document.createElement('canvas');
  canvas.width = WIDTH * SCALE;
  canvas.height = TOTAL_HEIGHT * SCALE;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('تعذر تهيئة سياق الرسم.');
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(SCALE, SCALE);
  ctx.direction = 'rtl';
  ctx.textBaseline = 'middle';

  // 1. Background
  fillCanvasBackground(ctx, WIDTH, TOTAL_HEIGHT, tokens);

  let cursorY = PADDING;

  // Branded subtle top accent strip
  if (theme === 'emerald') {
    const topBar = ctx.createLinearGradient(0, 0, WIDTH, 0);
    topBar.addColorStop(0, accentOption.swatchEnd);
    topBar.addColorStop(0.85, accentOption.swatchStart);
    topBar.addColorStop(1, tokens.accentGold);
    ctx.fillStyle = topBar;
    ctx.fillRect(0, 0, WIDTH, 7);
  }

  // 2. Header
  const brandBoxSize = 52;
  const brandBoxX = RIGHT_EDGE - brandBoxSize;
  const brandBoxY = cursorY + 8;
  drawKhuttaLogoMark(
    ctx,
    brandBoxX,
    brandBoxY,
    brandBoxSize,
    accentOption.swatchStart,
    accentOption.swatchEnd
  );

  const titleX = brandBoxX - 16;
  ctx.fillStyle = tokens.titleText;
  ctx.font = `800 24px ${FONT_AR}`;
  ctx.textAlign = 'right';
  ctx.fillText(
    resolvedLabel ? resolvedLabel : 'خُطّة — منظم الجداول الجامعية',
    titleX,
    cursorY + 22
  );

  const offDaysText =
    offDays.length > 0
      ? ` · أيام الإجازة: ${offDays.map((d) => dayLabel(d)).join('، ')}`
      : '';
  ctx.fillStyle = tokens.mutedText;
  ctx.font = `600 13.5px ${FONT_AR}`;
  const labelPrefix = resolvedLabel ? 'خُطّة · ' : '';
  ctx.fillText(
    `${labelPrefix}عدد المقررات: ${items.length} · أيام الدوام: ${schedule.daysUsed.length} · أوقات المحاضرات: ${formatMinutes(
      schedule.earliestStart
    )} – ${formatMinutes(schedule.latestEnd)}${offDaysText}`,
    titleX,
    cursorY + 52
  );

  const statCards = [
    { label: 'رقم الخطة', value: `${scheduleNumber} / ${totalSchedules}` },
    { label: 'إجمالي الفراغات', value: `${schedule.totalGapMin} دقيقة` },
  ];
  let cardCursorX = LEFT_EDGE;
  for (const card of statCards) {
    const cardW = 144;
    const cardH = 56;
    const cardY = cursorY + 6;
    ctx.fillStyle = tokens.statBg;
    ctx.strokeStyle = tokens.statBorder;
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, cardCursorX, cardY, cardW, cardH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = tokens.mutedText;
    ctx.font = `600 11.5px ${FONT_AR}`;
    ctx.fillText(card.label, cardCursorX + cardW / 2, cardY + 19);

    ctx.fillStyle = tokens.titleText;
    ctx.font = `700 14.5px ${FONT_AR}`;
    ctx.fillText(card.value, cardCursorX + cardW / 2, cardY + 40);

    cardCursorX += cardW + 12;
  }

  ctx.strokeStyle = tokens.borderSoft;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(LEFT_EDGE, cursorY + HEADER_H - 6);
  ctx.lineTo(RIGHT_EDGE, cursorY + HEADER_H - 6);
  ctx.stroke();

  cursorY += HEADER_H + GAP_1;

  // 3. Weekly Grid Card
  const gridTop = cursorY;
  const gridLeft = LEFT_EDGE;

  ctx.save();
  drawRoundedRect(ctx, gridLeft, gridTop, CONTENT_W, GRID_TOTAL_H, 12);
  ctx.fillStyle = tokens.cardBg;
  ctx.fill();
  ctx.clip();

  ctx.fillStyle = tokens.headerRowBg;
  ctx.fillRect(gridLeft, gridTop, CONTENT_W, GRID_HEADER_H);

  const timeColRight = RIGHT_EDGE;
  const timeColLeft = timeColRight - TIME_COL_W;

  ctx.fillStyle = tokens.headerRowBg;
  ctx.fillRect(timeColLeft, gridTop + GRID_HEADER_H, TIME_COL_W, GRID_BODY_H);

  ctx.fillStyle = tokens.mutedText;
  ctx.font = `700 13.5px ${FONT_AR}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    'الوقت',
    timeColLeft + TIME_COL_W / 2,
    gridTop + GRID_HEADER_H / 2
  );

  WEEK_DAYS.forEach((day, idx) => {
    const colRight = timeColLeft - idx * DAY_COL_W;
    const colLeft = colRight - DAY_COL_W;
    const isOff = offDays.includes(day.code);

    if (isOff) {
      ctx.fillStyle = tokens.offDayBg;
      ctx.fillRect(colLeft, gridTop, DAY_COL_W, GRID_TOTAL_H);
    }

    ctx.fillStyle = isOff ? tokens.mutedText : tokens.titleText;
    ctx.font = `700 14.5px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      isOff ? `${day.label} (أوف)` : day.label,
      colLeft + DAY_COL_W / 2,
      gridTop + GRID_HEADER_H / 2
    );

    ctx.strokeStyle = tokens.borderSoft;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(colRight, gridTop);
    ctx.lineTo(colRight, gridTop + GRID_TOTAL_H);
    ctx.stroke();
  });

  ctx.strokeStyle = tokens.borderStrong;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(gridLeft, gridTop + GRID_HEADER_H);
  ctx.lineTo(RIGHT_EDGE, gridTop + GRID_HEADER_H);
  ctx.stroke();

  const bodyTop = gridTop + GRID_HEADER_H;
  for (let i = 0; i < totalHours; i++) {
    const h = startHour + i;
    const y = bodyTop + i * PX_PER_HOUR;

    ctx.strokeStyle = tokens.borderSoft;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gridLeft, y);
    ctx.lineTo(RIGHT_EDGE, y);
    ctx.stroke();

    const halfY = y + PX_PER_HOUR / 2;
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = tokens.dashLine;
    ctx.beginPath();
    ctx.moveTo(gridLeft, halfY);
    ctx.lineTo(timeColLeft, halfY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = tokens.timeText;
    ctx.font = `700 13px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText(formatMinutes(h * 60), timeColLeft + TIME_COL_W / 2, y + 18);
  }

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

      const hex = getHexColors(item.color, tokens);

      ctx.fillStyle = hex.bg;
      ctx.strokeStyle = hex.border;
      ctx.lineWidth = 1.4;
      drawRoundedRect(ctx, blockX, blockY, blockW, blockH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hex.accent;
      drawRoundedRect(ctx, blockX + blockW - 5, blockY + 2, 5, blockH - 4, 3);
      ctx.fill();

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
        ctx.fillText(
          truncateLine(ctx, metaText, textMaxW),
          textRightX,
          blockY + 35
        );

        ctx.fillStyle = hex.text;
        ctx.font = `700 12px ${FONT_AR}`;
        const timeStr = `${formatMinutes(meeting.startMin)} – ${formatMinutes(
          meeting.endMin
        )}`;
        ctx.fillText(timeStr, textRightX, blockY + blockH - 14);
      } else {
        ctx.fillStyle = hex.subText;
        ctx.font = `700 11.5px ${FONT_AR}`;
        const timeStr = `${item.courseCode} · ${formatMinutes(
          meeting.startMin
        )}–${formatMinutes(meeting.endMin)}`;
        ctx.fillText(
          truncateLine(ctx, timeStr, textMaxW),
          textRightX,
          blockY + blockH - 14
        );
      }
    }
  });

  ctx.restore();

  ctx.strokeStyle = tokens.borderStrong;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, gridLeft, gridTop, CONTENT_W, GRID_TOTAL_H, 12);
  ctx.stroke();

  cursorY += GRID_TOTAL_H + GAP_2;

  // 4. Summary Table
  ctx.textAlign = 'right';
  ctx.fillStyle = tokens.titleText;
  ctx.font = `800 18px ${FONT_AR}`;
  ctx.fillText(
    'تفاصيل المقررات وأرقام التسجيل (CRN) والاختبارات النهائية',
    RIGHT_EDGE,
    cursorY + 15
  );

  ctx.textAlign = 'left';
  ctx.fillStyle = tokens.mutedText;
  ctx.font = `600 13px ${FONT_AR}`;
  ctx.fillText(
    `إجمالي الشعب المختارة: ${items.length}`,
    LEFT_EDGE,
    cursorY + 15
  );

  cursorY += SECTION_TITLE_H;

  if (hasSameDayFinals) {
    ctx.fillStyle = tokens.warnBg;
    ctx.strokeStyle = tokens.warnBorder;
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, LEFT_EDGE, cursorY, CONTENT_W, 34, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = tokens.warnText;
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
  ctx.fillStyle = tokens.cardBg;
  ctx.fill();
  ctx.clip();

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

  ctx.fillStyle = tokens.headerRowBg;
  ctx.fillRect(LEFT_EDGE, tableTop, CONTENT_W, TABLE_HEADER_H);

  ctx.fillStyle = tokens.timeText;
  ctx.font = `700 13.5px ${FONT_AR}`;
  ctx.textAlign = 'right';
  const headerMidY = tableTop + TABLE_HEADER_H / 2;
  ctx.fillText('المقرر', colStarts.courseRight - 16, headerMidY);
  ctx.fillText('الشعبة والمرجع', colStarts.crnRight - 14, headerMidY);
  ctx.fillText('المقاعد والمحاضر', colStarts.infoRight - 14, headerMidY);
  ctx.fillText('أوقات المحاضرات', colStarts.meetingsRight - 14, headerMidY);
  ctx.fillText('الاختبار النهائي', colStarts.finalRight - 14, headerMidY);

  ctx.strokeStyle = tokens.borderStrong;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(LEFT_EDGE, tableTop + TABLE_HEADER_H);
  ctx.lineTo(RIGHT_EDGE, tableTop + TABLE_HEADER_H);
  ctx.stroke();

  let rowY = tableTop + TABLE_HEADER_H;
  measuredRows.forEach((row, idx) => {
    const { item, rowHeight } = row;
    const hex = getHexColors(item.color, tokens);

    if (idx % 2 === 1) {
      ctx.fillStyle = tokens.altRowBg;
      ctx.fillRect(LEFT_EDGE, rowY, CONTENT_W, rowHeight);
    }

    const rowTop = rowY;
    const rowMidY = rowTop + rowHeight / 2;

    ctx.fillStyle = hex.accent;
    drawRoundedRect(
      ctx,
      colStarts.courseRight - 14,
      rowTop + 12,
      6,
      rowHeight - 24,
      3
    );
    ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = tokens.titleText;
    ctx.font = `700 14px ${FONT_AR}`;
    const titleStartY =
      row.courseTitleLines.length === 1 ? rowMidY - 10 : rowMidY - 18;
    row.courseTitleLines.forEach((line, lIdx) => {
      ctx.fillText(line, colStarts.courseRight - 28, titleStartY + lIdx * 20);
    });

    ctx.fillStyle = tokens.mutedText;
    ctx.font = `600 12px ${FONT_AR}`;
    ctx.fillText(
      `رمز المقرر: ${item.courseCode}`,
      colStarts.courseRight - 28,
      titleStartY + row.courseTitleLines.length * 20 + 2
    );

    const badgeW = 114;
    const badgeH = 28;
    const badgeX = colStarts.crnRight - 14 - badgeW;
    const hasAlts = Boolean(item.altCrns && item.altCrns.length > 0);
    const badgeY = hasAlts ? rowMidY - 28 : rowMidY - 22;
    ctx.fillStyle = tokens.crnBg;
    ctx.strokeStyle = tokens.crnBorder;
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = tokens.crnText;
    ctx.font = `700 14px ${FONT_MONO}`;
    ctx.fillText(item.section.crn, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);

    ctx.textAlign = 'right';
    ctx.fillStyle = tokens.mutedText;
    ctx.font = `600 12px ${FONT_AR}`;
    ctx.fillText(
      `شعبة ${item.section.section || '-'}`,
      colStarts.crnRight - 16,
      hasAlts ? rowMidY + 11 : rowMidY + 18
    );

    if (item.altCrns && item.altCrns.length > 0) {
      ctx.fillStyle = tokens.accentPrimary;
      ctx.font = `600 11px ${FONT_AR}`;
      const altsLine = truncateLine(
        ctx,
        `+${item.altCrns.length} ${
          item.altCrns.length === 1 ? 'بديل' : 'بدائل'
        }: ${item.altCrns.join('، ')}`,
        COL_CRN_W - 24
      );
      ctx.fillText(altsLine, colStarts.crnRight - 16, rowMidY + 28);
    }

    ctx.textAlign = 'right';
    ctx.fillStyle =
      row.seatTone === 'full'
        ? tokens.seatFull
        : row.seatTone === 'low'
        ? tokens.seatLow
        : row.seatTone === 'ok'
        ? tokens.seatOk
        : tokens.seatNone;
    ctx.font = `700 12.5px ${FONT_AR}`;
    ctx.fillText(row.seatLabel, colStarts.infoRight - 14, rowMidY - 10);

    ctx.fillStyle = item.section.instructor?.trim()
      ? tokens.titleText
      : tokens.mutedText;
    ctx.font = `700 13.5px ${FONT_AR}`;
    ctx.fillText(row.instructorLine, colStarts.infoRight - 14, rowMidY + 13);

    ctx.textAlign = 'right';
    ctx.fillStyle = tokens.bodyText;
    ctx.font = `600 13px ${FONT_AR}`;
    const meetTotalH = row.meetingsLines.length * 20;
    const meetStartY = rowMidY - meetTotalH / 2 + 10;
    row.meetingsLines.forEach((line, lIdx) => {
      ctx.fillText(line, colStarts.meetingsRight - 14, meetStartY + lIdx * 20);
    });

    if (row.isFinalClash) {
      ctx.fillStyle = tokens.warnBg;
      ctx.fillRect(colStarts.finalLeft, rowTop, COL_FINAL_W, rowHeight);
    }

    ctx.textAlign = 'right';
    if (row.finalLine2) {
      ctx.fillStyle = row.isFinalClash ? tokens.warnText : tokens.titleText;
      ctx.font = `700 13px ${FONT_AR}`;
      ctx.fillText(row.finalLine1, colStarts.finalRight - 14, rowMidY - 10);

      ctx.fillStyle = row.isFinalClash
        ? tokens.warnSubText
        : tokens.accentSoftText;
      ctx.font = `700 12.5px ${FONT_AR}`;
      ctx.fillText(row.finalLine2, colStarts.finalRight - 14, rowMidY + 12);
    } else {
      ctx.fillStyle = tokens.mutedText;
      ctx.font = `600 12.5px ${FONT_AR}`;
      ctx.fillText(row.finalLine1, colStarts.finalRight - 14, rowMidY);
    }

    if (idx < measuredRows.length - 1) {
      ctx.strokeStyle = tokens.borderSoft;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(LEFT_EDGE, rowTop + rowHeight);
      ctx.lineTo(RIGHT_EDGE, rowTop + rowHeight);
      ctx.stroke();
    }

    rowY += rowHeight;
  });

  ctx.strokeStyle = tokens.borderSoft;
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

  ctx.strokeStyle = tokens.borderStrong;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, LEFT_EDGE, tableTop, CONTENT_W, tableTotalH, 12);
  ctx.stroke();

  // 5. Footer
  const footerY = tableTop + tableTotalH + FOOTER_GAP + 14;
  ctx.textAlign = 'right';
  ctx.fillStyle = tokens.mutedText;
  ctx.font = `600 12.5px ${FONT_AR}`;
  ctx.fillText(
    'تم إنشاء هذه الصورة عبر أداة خُطّة · يرجى مطابقة الأرقام المرجعية عند التسجيل في نظام بانر',
    RIGHT_EDGE,
    footerY
  );

  const crnList = items.map((i) => i.section.crn).join(' · ');
  ctx.textAlign = 'left';
  ctx.fillStyle = tokens.timeText;
  ctx.font = `700 12.5px ${FONT_MONO}`;
  ctx.fillText(`CRNs: ${crnList}`, LEFT_EDGE, footerY);

  return canvas;
}

function renderWallpaperCanvas(
  options: ExportScheduleImageOptions,
  targetCanvas?: HTMLCanvasElement
): HTMLCanvasElement {
  const {
    schedule,
    offDays,
    theme = 'dark',
    accentTheme = 'teal',
    showFinalsOnWallpaper = true,
    showCrnsOnWallpaper = false,
    scheduleLabel,
    showLabelOnExport = true,
  } = options;
  const accentOption = getAppTheme(accentTheme);
  const tokens = getThemeTokens(theme, accentTheme);
  const resolvedLabel = showLabelOnExport
    ? (scheduleLabel ?? schedule.label ?? '').trim()
    : '';

  // Modern phone lock-screen resolution (iPhone 14/15/16 class 1170 x 2532)
  const WIDTH = 1170;
  const HEIGHT = 2532;
  const PAD_X = 48;
  const CONTENT_W = WIDTH - PAD_X * 2;
  const RIGHT_EDGE = WIDTH - PAD_X;
  const LEFT_EDGE = PAD_X;

  const canvas = targetCanvas ?? document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('تعذر تهيئة سياق الرسم.');
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.direction = 'rtl';
  ctx.textBaseline = 'middle';

  // Background gradient
  fillCanvasBackground(ctx, WIDTH, HEIGHT, tokens);

  // Subtle decorative glow in top-left/bottom-right for dark & branded wallpapers
  if (theme === 'dark') {
    const glow = ctx.createRadialGradient(
      WIDTH * 0.2,
      HEIGHT * 0.14,
      20,
      WIDTH * 0.2,
      HEIGHT * 0.14,
      580
    );
    glow.addColorStop(0, hexToRgba(accentOption.swatchStart, 0.22));
    glow.addColorStop(1, 'rgba(11, 17, 32, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WIDTH, 900);
  } else if (theme === 'emerald') {
    const glow = ctx.createRadialGradient(
      WIDTH * 0.8,
      HEIGHT * 0.1,
      20,
      WIDTH * 0.8,
      HEIGHT * 0.1,
      560
    );
    glow.addColorStop(0, hexToRgba(accentOption.swatchEnd, 0.16));
    glow.addColorStop(1, hexToRgba(tokens.canvasBg, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WIDTH, 860);
  }

  // Reserve generous safe top area for lock-screen clock & date widgets
  let cursorY = 620;

  // Compact Brand Header directly below clock safe zone
  const logoSize = 56;
  drawKhuttaLogoMark(
    ctx,
    RIGHT_EDGE - logoSize,
    cursorY,
    logoSize,
    accentOption.swatchStart,
    accentOption.swatchEnd
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = tokens.titleText;
  ctx.font = `800 34px ${FONT_AR}`;
  ctx.fillText('خُطّة', RIGHT_EDGE - logoSize - 18, cursorY + 18);

  ctx.fillStyle = tokens.mutedText;
  ctx.font = `600 20px ${FONT_AR}`;
  ctx.fillText(
    truncateLine(
      ctx,
      resolvedLabel || 'جدولي الدراسي — منظم الجداول الجامعية',
      CONTENT_W - logoSize - 240
    ),
    RIGHT_EDGE - logoSize - 18,
    cursorY + 50
  );

  // Compact pill on left side with days/courses summary
  const pillText = `${schedule.items.length} مقررات · ${schedule.daysUsed.length} أيام`;
  ctx.font = `700 20px ${FONT_AR}`;
  const pillW = Math.max(185, ctx.measureText(pillText).width + 36);
  const pillH = 44;
  ctx.fillStyle = tokens.crnBg;
  ctx.strokeStyle = tokens.crnBorder;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, LEFT_EDGE, cursorY + 8, pillW, pillH, 14);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = tokens.crnText;
  ctx.fillText(pillText, LEFT_EDGE + pillW / 2, cursorY + 30);

  cursorY += 86;

  // Subtle gold/teal divider line
  const dividerGrad = ctx.createLinearGradient(LEFT_EDGE, 0, RIGHT_EDGE, 0);
  dividerGrad.addColorStop(0, theme === 'dark' ? '#1E293B' : '#CBD5E1');
  dividerGrad.addColorStop(0.7, tokens.accentPrimary);
  dividerGrad.addColorStop(1, tokens.accentGold);
  ctx.fillStyle = dividerGrad;
  ctx.fillRect(LEFT_EDGE, cursorY, CONTENT_W, 3);
  cursorY += 26;

  const items = sortScheduleItemsByFinal(schedule);
  const unscheduledItems = items.filter((i) => i.section.meetings.length === 0);
  const scheduledFinals = showFinalsOnWallpaper
    ? items.filter((i) => i.section.finals.length > 0)
    : [];

  // Calculate remaining vertical budget before bottom safe margin (170px for flashlight/camera)
  const BOTTOM_SAFE = 165;
  const UNSCHED_H =
    unscheduledItems.length > 0
      ? 48 + Math.ceil(unscheduledItems.length / 2) * 56 + 18
      : 0;
  const FINALS_ROWS = Math.min(scheduledFinals.length, 6);
  const FINALS_CARD_H =
    FINALS_ROWS > 0 ? 52 + Math.ceil(FINALS_ROWS / 2) * 76 + 16 : 0;
  const FINALS_GAP = FINALS_CARD_H > 0 ? 22 : 0;
  const FOOTER_TEXT_H = 38;

  const availForGrid =
    HEIGHT -
    BOTTOM_SAFE -
    FOOTER_TEXT_H -
    FINALS_CARD_H -
    FINALS_GAP -
    UNSCHED_H -
    cursorY;

  const GRID_HEADER_H = 60;
  const startHour = Math.max(
    7,
    Math.min(8, Math.floor(schedule.earliestStart / 60))
  );
  const endHour = Math.min(
    23,
    Math.max(14, Math.ceil(schedule.latestEnd / 60))
  );
  const totalHours = Math.max(7, endHour - startHour);
  const gridStartMin = startHour * 60;
  const gridEndMin = endHour * 60;

  const gridTotalH = Math.max(660, Math.min(1180, availForGrid - 10));
  const gridBodyH = gridTotalH - GRID_HEADER_H;
  const pxPerHour = gridBodyH / totalHours;

  const TIME_COL_W = 86;
  const DAY_COL_W = (CONTENT_W - TIME_COL_W) / WEEK_DAYS.length;

  // Weekly Timetable Card
  ctx.save();
  drawRoundedRect(ctx, LEFT_EDGE, cursorY, CONTENT_W, gridTotalH, 24);
  ctx.fillStyle = tokens.cardBg;
  ctx.fill();
  ctx.clip();

  // Header Row
  ctx.fillStyle = tokens.headerRowBg;
  ctx.fillRect(LEFT_EDGE, cursorY, CONTENT_W, GRID_HEADER_H);

  const timeColRight = RIGHT_EDGE;
  const timeColLeft = timeColRight - TIME_COL_W;

  ctx.fillStyle = tokens.mutedText;
  ctx.font = `700 20px ${FONT_AR}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    'الوقت',
    timeColLeft + TIME_COL_W / 2,
    cursorY + GRID_HEADER_H / 2
  );

  WEEK_DAYS.forEach((day, idx) => {
    const colRight = timeColLeft - idx * DAY_COL_W;
    const colLeft = colRight - DAY_COL_W;
    const isOff = offDays.includes(day.code);

    if (isOff) {
      ctx.fillStyle = tokens.offDayBg;
      ctx.fillRect(colLeft, cursorY, DAY_COL_W, gridTotalH);
    }

    ctx.fillStyle = isOff ? tokens.mutedText : tokens.titleText;
    ctx.font = `800 23px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      isOff ? `${day.short} (أوف)` : day.label,
      colLeft + DAY_COL_W / 2,
      cursorY + GRID_HEADER_H / 2
    );

    ctx.strokeStyle = tokens.borderSoft;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(colRight, cursorY);
    ctx.lineTo(colRight, cursorY + gridTotalH);
    ctx.stroke();
  });

  ctx.strokeStyle = tokens.borderStrong;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(LEFT_EDGE, cursorY + GRID_HEADER_H);
  ctx.lineTo(RIGHT_EDGE, cursorY + GRID_HEADER_H);
  ctx.stroke();

  const bodyTop = cursorY + GRID_HEADER_H;
  for (let i = 0; i < totalHours; i++) {
    const h = startHour + i;
    const y = bodyTop + i * pxPerHour;

    ctx.strokeStyle = tokens.borderSoft;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(LEFT_EDGE, y);
    ctx.lineTo(RIGHT_EDGE, y);
    ctx.stroke();

    const h12 = h % 12 === 0 ? 12 : h % 12;
    const period = h >= 12 ? 'م' : 'ص';
    ctx.fillStyle = tokens.timeText;
    ctx.font = `700 21px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${h12} ${period}`, timeColLeft + TIME_COL_W / 2, y + 22);
  }

  // Class blocks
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

      const topOffset = ((clampedStart - gridStartMin) / 60) * pxPerHour;
      const rawH = ((clampedEnd - clampedStart) / 60) * pxPerHour;
      const blockH = Math.max(54, rawH - 6);
      const blockY = bodyTop + topOffset + 3;
      const blockX = colLeft + 7;
      const blockW = DAY_COL_W - 14;

      const hex = getHexColors(item.color, tokens);

      ctx.fillStyle = hex.bg;
      ctx.strokeStyle = hex.border;
      ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, blockX, blockY, blockW, blockH, 14);
      ctx.fill();
      ctx.stroke();

      // Right vertical accent stripe
      ctx.fillStyle = hex.accent;
      drawRoundedRect(ctx, blockX + blockW - 7, blockY + 5, 5, blockH - 10, 3);
      ctx.fill();

      const textRightX = blockX + blockW - 16;
      const textMaxW = blockW - 24;

      ctx.textAlign = 'right';
      ctx.fillStyle = hex.text;
      ctx.font = `800 20px ${FONT_AR}`;

      if (blockH >= 88) {
        const titleLines = wrapLines(ctx, item.courseTitle, textMaxW, 2);
        titleLines.forEach((line, idx) => {
          ctx.fillText(line, textRightX, blockY + 24 + idx * 24);
        });
        if (showCrnsOnWallpaper && blockH >= 112) {
          ctx.fillStyle = hex.subText;
          ctx.font = `600 16px ${FONT_MONO}`;
          ctx.fillText(item.section.crn, textRightX, blockY + blockH - 42);
        }
        ctx.fillStyle = hex.subText;
        ctx.font = `700 17px ${FONT_MONO}`;
        ctx.fillText(
          `${formatShortTime(meeting.startMin)}–${formatShortTime(meeting.endMin)}`,
          textRightX,
          blockY + blockH - 18
        );
      } else {
        ctx.fillText(
          truncateLine(ctx, item.courseTitle, textMaxW),
          textRightX,
          blockY + 20
        );
        ctx.fillStyle = hex.subText;
        ctx.font = `700 16px ${FONT_MONO}`;
        ctx.fillText(
          `${formatShortTime(meeting.startMin)}–${formatShortTime(meeting.endMin)}`,
          textRightX,
          blockY + blockH - 15
        );
      }
    }
  });

  ctx.restore();

  // Crisp outer border
  ctx.strokeStyle = tokens.borderStrong;
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, LEFT_EDGE, cursorY, CONTENT_W, gridTotalH, 24);
  ctx.stroke();

  cursorY += gridTotalH + 22;

  // Unscheduled / Online courses strip (e.g., أساسيات الذكاء الاصطناعي)
  if (unscheduledItems.length > 0) {
    ctx.textAlign = 'right';
    ctx.fillStyle = tokens.mutedText;
    ctx.font = `700 19px ${FONT_AR}`;
    ctx.fillText('مقررات بدون أوقات محاضرات ثابتة', RIGHT_EDGE, cursorY + 14);
    cursorY += 36;

    const pillGap = 14;
    const cols = unscheduledItems.length === 1 ? 1 : 2;
    const chipW = (CONTENT_W - pillGap * (cols - 1)) / cols;
    const chipH = 52;

    unscheduledItems.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const chipX = RIGHT_EDGE - chipW - col * (chipW + pillGap);
      const chipY = cursorY + row * (chipH + 10);
      const hex = getHexColors(item.color, tokens);

      ctx.fillStyle = hex.bg;
      ctx.strokeStyle = hex.border;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, chipX, chipY, chipW, chipH, 14);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'right';
      ctx.fillStyle = hex.text;
      ctx.font = `700 19px ${FONT_AR}`;
      const crnSuffix = showCrnsOnWallpaper ? ` · ${item.section.crn}` : '';
      ctx.fillText(
        truncateLine(ctx, `${item.courseTitle}${crnSuffix}`, chipW - 32),
        chipX + chipW - 18,
        chipY + chipH / 2
      );
    });

    cursorY +=
      Math.ceil(unscheduledItems.length / cols) * (chipH + 10) + 12;
  }

  // Optional Mini Finals Strip on Wallpaper
  if (FINALS_ROWS > 0) {
    ctx.textAlign = 'right';
    ctx.fillStyle = tokens.titleText;
    ctx.font = `800 22px ${FONT_AR}`;
    ctx.fillText('الاختبارات النهائية', RIGHT_EDGE, cursorY + 16);
    cursorY += 40;

    const gap = 14;
    const cardW = (CONTENT_W - gap) / 2;
    const cardH = 66;
    const shownFinals = scheduledFinals.slice(0, 6);

    shownFinals.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = RIGHT_EDGE - cardW - col * (cardW + gap);
      const cy = cursorY + row * (cardH + 10);
      const final = item.section.finals[0];
      const hex = getHexColors(item.color, tokens);

      ctx.fillStyle = hex.bg;
      ctx.strokeStyle = hex.border;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, cx, cy, cardW, cardH, 14);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'right';
      ctx.fillStyle = hex.text;
      ctx.font = `800 18px ${FONT_AR}`;
      ctx.fillText(
        truncateLine(ctx, item.courseTitle, cardW - 28),
        cx + cardW - 16,
        cy + 22
      );

      const dateStr = final?.date
        ? `${dayLabel(final.day)} ${formatShortGregorianDate(final.date)}`
        : dayLabel(final?.day || '');
      const hijriShort = final?.date ? formatHijriDate(final.date) : '';
      const timeStr = final
        ? `${formatShortTime(final.startMin)}–${formatShortTime(final.endMin)}`
        : '';
      const meta = hijriShort
        ? `${dateStr} · ${hijriShort} · ${timeStr}`
        : `${dateStr} · ${timeStr}`;

      ctx.fillStyle = hex.subText;
      ctx.font = `600 14.5px ${FONT_AR}`;
      ctx.fillText(
        truncateLine(ctx, meta, cardW - 28),
        cx + cardW - 16,
        cy + 47
      );
    });
  }

  // Quiet bottom mark above iPhone home indicator / flashlight buttons
  ctx.textAlign = 'center';
  ctx.fillStyle = tokens.mutedText;
  ctx.font = `600 18px ${FONT_AR}`;
  ctx.fillText('خُطّة — منظم الجداول الجامعية', WIDTH / 2, HEIGHT - 150);

  return canvas;
}

export async function ensureExportFontsReady(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with fallback fonts
    }
  }
}

export function renderScheduleToCanvas(
  options: ExportScheduleImageOptions,
  targetCanvas?: HTMLCanvasElement
): HTMLCanvasElement {
  const format = options.format ?? 'landscape';
  if (format === 'wallpaper') {
    return renderWallpaperCanvas(options, targetCanvas);
  }
  return renderLandscapeCanvas(options, targetCanvas);
}

export async function exportScheduleToPng(
  options: ExportScheduleImageOptions
): Promise<void> {
  await ensureExportFontsReady();

  const canvas = renderScheduleToCanvas(options);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png', 1.0)
  );
  if (!blob) {
    throw new Error('تعذر توليد ملف الصورة.');
  }

  const format = options.format ?? 'landscape';
  const theme = options.theme ?? 'light';
  const fileName =
    format === 'wallpaper'
      ? `khutta-wallpaper-${options.scheduleNumber}-${theme}.png`
      : `khutta-schedule-${options.scheduleNumber}-${theme}.png`;

  const url = URL.createObjectURL(blob);
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
