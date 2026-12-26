import type {
  BankCourse,
  CourseColor,
  DayCode,
  Meeting,
  Section,
} from '../types/schedule';
import {
  WEEK_DAYS,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  parseSeatInfo,
  resolveColorClasses,
} from './scheduleEngine';
import { ensureExportFontsReady } from './exportScheduleImage';
import { getAppTheme, type AppThemeId } from '../themes';

export interface InstructorExportEntry {
  course: BankCourse;
  courseKey: string;
  section: Section;
}

export interface ExportInstructorImageOptions {
  instructorName: string;
  collegeLabel: string;
  departmentLabel?: string;
  periodLabel?: string;
  totalCoursesCount: number;
  totalSectionsCount: number;
  openSectionsCount: number;
  teachingDaysCount: number;
  entries: InstructorExportEntry[];
  colorByCourseKey: Map<string, CourseColor>;
  darkMode?: boolean;
  accentTheme?: AppThemeId;
}

interface HexSet {
  bg: string;
  border: string;
  accent: string;
  text: string;
  subText: string;
}

const LIGHT_HEX: Record<string, HexSet> = {
  'bg-indigo-50 dark:bg-indigo-950/60': { bg: '#EEF2FF', border: '#A5B4FC', accent: '#4F46E5', text: '#1E1B4B', subText: '#3730A3' },
  'bg-emerald-50 dark:bg-emerald-950/60': { bg: '#ECFDF5', border: '#6EE7B7', accent: '#059669', text: '#064E3B', subText: '#065F46' },
  'bg-amber-50 dark:bg-amber-950/60': { bg: '#FFFBEB', border: '#FCD34D', accent: '#D97706', text: '#451A03', subText: '#92400E' },
  'bg-rose-50 dark:bg-rose-950/60': { bg: '#FFF1F2', border: '#FDA4AF', accent: '#E11D48', text: '#4C0519', subText: '#9F1239' },
  'bg-sky-50 dark:bg-sky-950/60': { bg: '#F0F9FF', border: '#7DD3FC', accent: '#0284C7', text: '#0C4A6E', subText: '#075985' },
  'bg-purple-50 dark:bg-purple-950/60': { bg: '#FAF5FF', border: '#D8B4FE', accent: '#9333EA', text: '#3B0764', subText: '#6B21A8' },
  'bg-teal-50 dark:bg-teal-950/60': { bg: '#F0FDFA', border: '#5EEAD4', accent: '#0D9488', text: '#134E4A', subText: '#115E59' },
  'bg-orange-50 dark:bg-orange-950/60': { bg: '#FFF7ED', border: '#FDBA74', accent: '#EA580C', text: '#431407', subText: '#9A3412' },
  'bg-cyan-50 dark:bg-cyan-950/60': { bg: '#ECFEFF', border: '#67E8F9', accent: '#0891B2', text: '#164E63', subText: '#155E75' },
  'bg-pink-50 dark:bg-pink-950/60': { bg: '#FDF2F8', border: '#F9A8D4', accent: '#DB2777', text: '#500724', subText: '#9D174D' },
  'bg-lime-50 dark:bg-lime-950/60': { bg: '#F7FEE7', border: '#BEF264', accent: '#65A30D', text: '#1A2E05', subText: '#3F6212' },
  'bg-violet-50 dark:bg-violet-950/60': { bg: '#F5F3FF', border: '#C4B5FD', accent: '#7C3AED', text: '#2E1065', subText: '#5B21B6' },
};

const DARK_HEX: Record<string, HexSet> = {
  'bg-indigo-50 dark:bg-indigo-950/60': { bg: '#1E1B4B', border: '#6366F1', accent: '#818CF8', text: '#E0E7FF', subText: '#A5B4FC' },
  'bg-emerald-50 dark:bg-emerald-950/60': { bg: '#064E3B', border: '#10B981', accent: '#34D399', text: '#D1FAE5', subText: '#6EE7B7' },
  'bg-amber-50 dark:bg-amber-950/60': { bg: '#451A03', border: '#F59E0B', accent: '#FBBF24', text: '#FEF3C7', subText: '#FCD34D' },
  'bg-rose-50 dark:bg-rose-950/60': { bg: '#4C0519', border: '#F43F5E', accent: '#FB7185', text: '#FFE4E6', subText: '#FDA4AF' },
  'bg-sky-50 dark:bg-sky-950/60': { bg: '#0C4A6E', border: '#0EA5E9', accent: '#38BDF8', text: '#E0F2FE', subText: '#7DD3FC' },
  'bg-purple-50 dark:bg-purple-950/60': { bg: '#3B0764', border: '#A855F7', accent: '#C084FC', text: '#F3E8FF', subText: '#D8B4FE' },
  'bg-teal-50 dark:bg-teal-950/60': { bg: '#134E4A', border: '#14B8A6', accent: '#2DD4BF', text: '#CCFBF1', subText: '#5EEAD4' },
  'bg-orange-50 dark:bg-orange-950/60': { bg: '#431407', border: '#F97316', accent: '#FB923C', text: '#FFEDD5', subText: '#FDBA74' },
  'bg-cyan-50 dark:bg-cyan-950/60': { bg: '#164E63', border: '#06B6D4', accent: '#22D3EE', text: '#CFFAFE', subText: '#67E8F9' },
  'bg-pink-50 dark:bg-pink-950/60': { bg: '#500724', border: '#EC4899', accent: '#F472B6', text: '#FCE7F3', subText: '#F9A8D4' },
  'bg-lime-50 dark:bg-lime-950/60': { bg: '#1A2E05', border: '#84CC16', accent: '#A3E635', text: '#ECFCCB', subText: '#BEF264' },
  'bg-violet-50 dark:bg-violet-950/60': { bg: '#2E1065', border: '#8B5CF6', accent: '#A78BFA', text: '#EDE9FE', subText: '#C4B5FD' },
};

const FONT_AR = '"Cairo", "Segoe UI", Tahoma, Arial, sans-serif';
const FONT_MONO = '"IBM Plex Mono", "Cairo", monospace';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function truncateText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  if (ctx.measureText(text).width <= maxW) return text;
  let out = text;
  while (out.length > 0 && ctx.measureText(out + '…').width > maxW) {
    out = out.slice(0, -1);
  }
  return out.length > 0 ? out + '…' : '…';
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxW: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(next).width <= maxW || !cur) {
      cur = next;
    } else {
      lines.push(cur);
      if (lines.length === maxLines - 1) {
        cur = w;
      } else if (lines.length >= maxLines) {
        return lines;
      } else {
        cur = w;
      }
    }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const trimmed = lines.slice(0, maxLines);
    trimmed[maxLines - 1] = truncateText(
      ctx,
      lines.slice(maxLines - 1).join(' '),
      maxW
    );
    return trimmed;
  }
  return lines.map((ln) => truncateText(ctx, ln, maxW));
}

function formatShortTime(totalMin: number): string {
  const h24 = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')}`;
}

function formatHourLabel(hour24: number): string {
  const period = hour24 >= 12 ? 'م' : 'ص';
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${h12}:00 ${period}`;
}

function getHexSet(color: CourseColor, darkMode: boolean): HexSet {
  const resolved = resolveColorClasses(color);
  const map = darkMode ? DARK_HEX : LIGHT_HEX;
  return map[resolved.bg] ?? Object.values(map)[0];
}

interface PositionedBlock {
  entry: InstructorExportEntry;
  meeting: Meeting;
  hex: HexSet;
  laneIndex: number;
  laneCount: number;
}

function assignOverlapLanes(blocks: Omit<PositionedBlock, 'laneIndex' | 'laneCount'>[]): PositionedBlock[] {
  if (blocks.length === 0) return [];
  const sorted = [...blocks].sort((a, b) =>
    a.meeting.startMin !== b.meeting.startMin
      ? a.meeting.startMin - b.meeting.startMin
      : a.meeting.endMin - b.meeting.endMin
  );
  const groups: (typeof sorted)[] = [];
  let current: typeof sorted = [];
  let currentEnd = -1;
  for (const b of sorted) {
    if (current.length === 0 || b.meeting.startMin < currentEnd) {
      current.push(b);
      currentEnd = Math.max(currentEnd, b.meeting.endMin);
    } else {
      groups.push(current);
      current = [b];
      currentEnd = b.meeting.endMin;
    }
  }
  if (current.length > 0) groups.push(current);

  const out: PositionedBlock[] = [];
  for (const group of groups) {
    const laneEnds: number[] = [];
    const placed: { item: (typeof sorted)[number]; lane: number }[] = [];
    for (const item of group) {
      let lane = laneEnds.findIndex((end) => end <= item.meeting.startMin);
      if (lane === -1) {
        lane = laneEnds.length;
        laneEnds.push(item.meeting.endMin);
      } else {
        laneEnds[lane] = item.meeting.endMin;
      }
      placed.push({ item, lane });
    }
    const laneCount = Math.max(1, laneEnds.length);
    for (const p of placed) {
      out.push({ ...p.item, laneIndex: p.lane, laneCount });
    }
  }
  return out;
}

function sanitizeFilePart(name: string): string {
  return name
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 48);
}

export async function exportInstructorScheduleToPng(
  options: ExportInstructorImageOptions
): Promise<void> {
  await ensureExportFontsReady();

  const {
    instructorName,
    collegeLabel,
    departmentLabel,
    periodLabel,
    totalCoursesCount,
    totalSectionsCount,
    openSectionsCount,
    teachingDaysCount,
    entries,
    colorByCourseKey,
    darkMode = false,
    accentTheme = 'teal',
  } = options;

  const themePalette = getAppTheme(accentTheme).exportPalette;
  const accentPrimary = darkMode ? themePalette.darkAccent : themePalette.accentPrimary;
  const canvasBg = darkMode ? '#0B1120' : '#F8FAFC';
  const cardBg = darkMode ? '#0F172A' : '#FFFFFF';
  const headerRowBg = darkMode ? '#1E293B' : themePalette.headerRowBg;
  const altRowBg = darkMode ? '#131D31' : '#F8FAFC';
  const borderStrong = darkMode ? '#334155' : themePalette.borderSoft;
  const borderSoft = darkMode ? '#1E293B' : '#E2E8F0';
  const titleText = darkMode ? '#F8FAFC' : '#0F172A';
  const bodyText = darkMode ? '#E2E8F0' : '#1E293B';
  const mutedText = darkMode ? '#94A3B8' : '#64748B';
  const seatOk = darkMode ? '#34D399' : '#047857';
  const seatFull = darkMode ? '#FB7185' : '#BE123C';
  const seatLow = darkMode ? '#FBBF24' : '#B45309';

  const WIDTH = 1400;
  const PAD = 40;
  const CONTENT_W = WIDTH - PAD * 2;
  const RIGHT = WIDTH - PAD;
  const LEFT = PAD;

  // Determine hour range
  let minStart = 8 * 60;
  let maxEnd = 15 * 60;
  let hasMeetings = false;
  for (const e of entries) {
    for (const m of e.section.meetings) {
      hasMeetings = true;
      if (m.startMin < minStart) minStart = m.startMin;
      if (m.endMin > maxEnd) maxEnd = m.endMin;
    }
  }
  const startHour = Math.max(7, Math.floor(minStart / 60));
  const endHour = Math.min(23, Math.max(startHour + 5, Math.ceil(maxEnd / 60)));
  const totalHours = endHour - startHour;
  const gridStartMin = startHour * 60;
  const PX_PER_HOUR = 82;
  const GRID_HEADER_H = 48;
  const GRID_BODY_H = hasMeetings ? totalHours * PX_PER_HOUR : 110;
  const TIME_COL_W = 104;
  const DAY_COL_W = (CONTENT_W - TIME_COL_W) / WEEK_DAYS.length;

  // Section table dimensions
  const HEADER_H = 112;
  const GAP = 24;
  const TABLE_TITLE_H = 46;
  const TABLE_HEAD_H = 40;
  const ROW_H = 48;
  const tableHeight = TABLE_TITLE_H + TABLE_HEAD_H + Math.max(1, entries.length) * ROW_H + 8;
  const FOOTER_H = 54;

  const HEIGHT =
    PAD + HEADER_H + GAP + GRID_HEADER_H + GRID_BODY_H + GAP + tableHeight + FOOTER_H + 16;

  const SCALE = 2;
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH * SCALE;
  canvas.height = HEIGHT * SCALE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('تعذر إنشاء الصورة.');
  ctx.scale(SCALE, SCALE);
  ctx.direction = 'rtl';
  ctx.textBaseline = 'middle';

  // Background
  ctx.fillStyle = canvasBg;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle top accent bar
  ctx.fillStyle = accentPrimary;
  ctx.fillRect(0, 0, WIDTH, 6);

  // --- Header Card ---
  let y = PAD;
  roundRect(ctx, LEFT, y, CONTENT_W, HEADER_H, 16);
  ctx.fillStyle = cardBg;
  ctx.fill();
  ctx.strokeStyle = borderStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Brand badge on right side
  const badgeSize = 54;
  const badgeX = RIGHT - 24 - badgeSize;
  const badgeY = y + (HEADER_H - badgeSize) / 2;
  roundRect(ctx, badgeX, badgeY, badgeSize, badgeSize, 13);
  ctx.fillStyle = darkMode ? themePalette.darkCrnBg : themePalette.accentPrimary;
  ctx.fill();
  ctx.fillStyle = darkMode ? themePalette.darkAccent : '#FFFFFF';
  ctx.font = `800 21px ${FONT_AR}`;
  ctx.textAlign = 'center';
  ctx.fillText('خُطّة', badgeX + badgeSize / 2, badgeY + badgeSize / 2 + 1);

  // Instructor Name & College
  const textRightX = badgeX - 18;
  ctx.textAlign = 'right';
  ctx.fillStyle = titleText;
  ctx.font = `800 28px ${FONT_AR}`;
  ctx.fillText(truncateText(ctx, instructorName, 640), textRightX, y + 40);

  const metaParts = [collegeLabel];
  if (departmentLabel) metaParts.push(departmentLabel);
  if (periodLabel) metaParts.push(`الفترة: ${periodLabel}`);
  ctx.fillStyle = darkMode ? themePalette.darkAccent : themePalette.accentPrimary;
  ctx.font = `600 15px ${FONT_AR}`;
  ctx.fillText(truncateText(ctx, metaParts.join('  ·  '), 640), textRightX, y + 76);

  // Summary Stats Cards on left side
  const stats = [
    { label: 'مفتوحة', value: `${openSectionsCount}/${totalSectionsCount}` },
    { label: 'أيام دوام', value: String(teachingDaysCount) },
    { label: 'شعب', value: String(totalSectionsCount) },
    { label: 'مقررات', value: String(totalCoursesCount) },
  ];
  const statW = 104;
  const statH = 66;
  const statGap = 10;
  let sx = LEFT + 24;
  const sy = y + (HEADER_H - statH) / 2;
  for (const st of stats) {
    roundRect(ctx, sx, sy, statW, statH, 12);
    ctx.fillStyle = altRowBg;
    ctx.fill();
    ctx.strokeStyle = borderSoft;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = titleText;
    ctx.font = `800 21px ${FONT_MONO}`;
    ctx.fillText(st.value, sx + statW / 2, sy + 24);
    ctx.fillStyle = mutedText;
    ctx.font = `600 12.5px ${FONT_AR}`;
    ctx.fillText(st.label, sx + statW / 2, sy + 48);
    sx += statW + statGap;
  }

  // --- Weekly Timetable Grid ---
  y += HEADER_H + GAP;
  const gridTotalH = GRID_HEADER_H + GRID_BODY_H;
  roundRect(ctx, LEFT, y, CONTENT_W, gridTotalH, 16);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = cardBg;
  ctx.fillRect(LEFT, y, CONTENT_W, gridTotalH);

  // Header row
  ctx.fillStyle = headerRowBg;
  ctx.fillRect(LEFT, y, CONTENT_W, GRID_HEADER_H);

  // Time column header (far right in RTL)
  const timeColX = RIGHT - TIME_COL_W;
  ctx.textAlign = 'center';
  ctx.fillStyle = mutedText;
  ctx.font = `700 13.5px ${FONT_AR}`;
  ctx.fillText('الوقت', timeColX + TIME_COL_W / 2, y + GRID_HEADER_H / 2);

  // Day column headers (right-to-left: الأحد first beside time column)
  WEEK_DAYS.forEach((day, idx) => {
    const colRight = timeColX - idx * DAY_COL_W;
    const colX = colRight - DAY_COL_W;
    ctx.strokeStyle = borderSoft;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(colRight, y);
    ctx.lineTo(colRight, y + gridTotalH);
    ctx.stroke();

    ctx.fillStyle = titleText;
    ctx.font = `700 15px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText(day.label, colX + DAY_COL_W / 2, y + GRID_HEADER_H / 2);
  });

  // Bottom border of header row
  ctx.strokeStyle = borderStrong;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(LEFT, y + GRID_HEADER_H);
  ctx.lineTo(RIGHT, y + GRID_HEADER_H);
  ctx.stroke();

  const bodyY = y + GRID_HEADER_H;

  if (!hasMeetings) {
    ctx.fillStyle = mutedText;
    ctx.font = `600 16px ${FONT_AR}`;
    ctx.textAlign = 'center';
    ctx.fillText('لا توجد محاضرات أسبوعية مجدولة ضمن الفترة المختارة', LEFT + CONTENT_W / 2, bodyY + GRID_BODY_H / 2);
  } else {
    // Hour grid lines & labels
    for (let i = 0; i <= totalHours; i++) {
      const ly = bodyY + i * PX_PER_HOUR;
      if (i < totalHours) {
        ctx.fillStyle = mutedText;
        ctx.font = `600 12.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.fillText(formatHourLabel(startHour + i), timeColX + TIME_COL_W / 2, ly + 18);
      }
      if (i > 0) {
        ctx.strokeStyle = borderSoft;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(LEFT, ly);
        ctx.lineTo(RIGHT, ly);
        ctx.stroke();
      }
    }

    // Group & place blocks with overlap lanes
    const blocksByDay = new Map<DayCode, PositionedBlock[]>();
    for (const day of WEEK_DAYS) {
      const raw: Omit<PositionedBlock, 'laneIndex' | 'laneCount'>[] = [];
      for (const entry of entries) {
        const color = colorByCourseKey.get(entry.courseKey) ?? entry.course.color;
        const hex = getHexSet(color, darkMode);
        for (const meeting of entry.section.meetings) {
          if (meeting.day !== day.code) continue;
          raw.push({ entry, meeting, hex });
        }
      }
      blocksByDay.set(day.code, assignOverlapLanes(raw));
    }

    WEEK_DAYS.forEach((day, dayIdx) => {
      const colRight = timeColX - dayIdx * DAY_COL_W;
      const dayBlocks = blocksByDay.get(day.code) ?? [];

      for (const block of dayBlocks) {
        const startOff = ((block.meeting.startMin - gridStartMin) / 60) * PX_PER_HOUR;
        const rawH = ((block.meeting.endMin - block.meeting.startMin) / 60) * PX_PER_HOUR;
        const bxGap = 4;
        const laneW = (DAY_COL_W - bxGap * 2) / block.laneCount;
        const bxRight = colRight - bxGap - block.laneIndex * laneW;
        const bw = laneW - (block.laneCount > 1 ? 3 : 0);
        const bx = bxRight - bw;
        const by = bodyY + startOff + 2;
        const bh = Math.max(44, rawH - 4);
        const isClosed = Boolean(block.entry.section.isClosed);

        roundRect(ctx, bx, by, bw, bh, 9);
        ctx.save();
        ctx.globalAlpha = isClosed ? 0.78 : 1;
        ctx.fillStyle = block.hex.bg;
        ctx.fill();
        ctx.strokeStyle = block.hex.border;
        ctx.lineWidth = 1.5;
        if (isClosed) ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Accent bar on right edge
        roundRect(ctx, bxRight - 4, by + 3, 4, bh - 6, 2);
        ctx.fillStyle = block.hex.accent;
        ctx.fill();

        const innerRight = bxRight - 10;
        const innerMaxW = Math.max(24, bw - 16);

        ctx.textAlign = 'right';
        ctx.fillStyle = block.hex.text;
        const titleFontSize = block.laneCount > 2 ? 11.5 : block.laneCount > 1 ? 12.5 : 13.5;
        ctx.font = `700 ${titleFontSize}px ${FONT_AR}`;
        const maxLines = bh >= 76 ? 2 : 1;
        const titleLines = wrapText(ctx, block.entry.course.title, innerMaxW, maxLines);
        const lineH = titleFontSize + 4;
        const startTextY = by + (bh >= 72 ? 18 : bh / 2 - (bh >= 52 ? 8 : 0));
        titleLines.forEach((ln, li) => {
          ctx.fillText(ln, innerRight, startTextY + li * lineH);
        });

        if (bh >= 50) {
          const footerY = by + bh - 14;
          ctx.fillStyle = block.hex.subText;
          ctx.font = `600 10.5px ${FONT_MONO}`;
          const timeText = `${formatShortTime(block.meeting.startMin)}-${formatShortTime(block.meeting.endMin)}`;
          if (innerMaxW > 105) {
            ctx.textAlign = 'right';
            ctx.fillText(timeText, innerRight, footerY);
            ctx.textAlign = 'left';
            ctx.fillText(
              isClosed ? `${block.entry.section.crn} •` : block.entry.section.crn,
              bx + 7,
              footerY
            );
          } else {
            ctx.textAlign = 'right';
            ctx.fillText(
              truncateText(ctx, block.entry.section.crn, innerMaxW),
              innerRight,
              footerY
            );
          }
        }
        ctx.restore();
      }
    });
  }

  ctx.restore();
  roundRect(ctx, LEFT, y, CONTENT_W, gridTotalH, 16);
  ctx.strokeStyle = borderStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // --- Sections Detail Table ---
  y += gridTotalH + GAP;
  roundRect(ctx, LEFT, y, CONTENT_W, tableHeight, 16);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = cardBg;
  ctx.fillRect(LEFT, y, CONTENT_W, tableHeight);

  // Table section header
  ctx.textAlign = 'right';
  ctx.fillStyle = titleText;
  ctx.font = `800 16px ${FONT_AR}`;
  ctx.fillText(`قائمة الشعب المقررة (${entries.length})`, RIGHT - 20, y + TABLE_TITLE_H / 2);

  const thY = y + TABLE_TITLE_H;
  ctx.fillStyle = headerRowBg;
  ctx.fillRect(LEFT, thY, CONTENT_W, TABLE_HEAD_H);

  // Column x-positions (RTL right-to-left)
  const cols = {
    courseRight: RIGHT - 24,
    courseW: 360,
    crnCenter: RIGHT - 445,
    statusCenter: RIGHT - 575,
    timeRight: RIGHT - 660,
    timeW: 370,
    finalRight: LEFT + 24 + 230,
  };

  ctx.fillStyle = mutedText;
  ctx.font = `700 12.5px ${FONT_AR}`;
  ctx.textAlign = 'right';
  ctx.fillText('المقرر', cols.courseRight, thY + TABLE_HEAD_H / 2);
  ctx.textAlign = 'center';
  ctx.fillText('رقم الشعبة', cols.crnCenter, thY + TABLE_HEAD_H / 2);
  ctx.fillText('المقاعد', cols.statusCenter, thY + TABLE_HEAD_H / 2);
  ctx.textAlign = 'right';
  ctx.fillText('الأوقات الأسبوعية', cols.timeRight, thY + TABLE_HEAD_H / 2);
  ctx.fillText('الاختبار النهائي', cols.finalRight, thY + TABLE_HEAD_H / 2);

  entries.forEach((entry, idx) => {
    const ry = thY + TABLE_HEAD_H + idx * ROW_H;
    if (idx % 2 === 1) {
      ctx.fillStyle = altRowBg;
      ctx.fillRect(LEFT, ry, CONTENT_W, ROW_H);
    }
    ctx.strokeStyle = borderSoft;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(LEFT, ry);
    ctx.lineTo(RIGHT, ry);
    ctx.stroke();

    const midY = ry + ROW_H / 2;
    const color = colorByCourseKey.get(entry.courseKey) ?? entry.course.color;
    const hex = getHexSet(color, darkMode);

    // Color dot
    ctx.beginPath();
    ctx.arc(cols.courseRight - 5, midY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = hex.accent;
    ctx.fill();

    // Course title & code
    ctx.textAlign = 'right';
    ctx.fillStyle = bodyText;
    ctx.font = `700 13.5px ${FONT_AR}`;
    ctx.fillText(
      truncateText(ctx, `${entry.course.title} (${entry.course.code})`, cols.courseW - 22),
      cols.courseRight - 18,
      midY
    );

    // CRN
    ctx.textAlign = 'center';
    ctx.fillStyle = titleText;
    ctx.font = `700 13px ${FONT_MONO}`;
    ctx.fillText(entry.section.crn, cols.crnCenter, midY);

    // Seat Status
    const seat = parseSeatInfo(entry.section.status, entry.section.isClosed);
    ctx.font = `700 12.5px ${FONT_AR}`;
    if (entry.section.isClosed) {
      ctx.fillStyle = seatFull;
      ctx.fillText('مغلقة', cols.statusCenter, midY);
    } else if (seat) {
      ctx.fillStyle = seat.remaining <= 5 ? seatLow : seatOk;
      ctx.fillText(`${seat.remaining}/${seat.capacity}`, cols.statusCenter, midY);
    } else {
      ctx.fillStyle = seatOk;
      ctx.fillText('مفتوحة', cols.statusCenter, midY);
    }

    // Weekly time
    const compact = formatCompactMeetings(entry.section.meetings) || 'بدون وقت أسبوعي';
    ctx.textAlign = 'right';
    ctx.fillStyle = mutedText;
    ctx.font = `600 12px ${FONT_AR}`;
    ctx.fillText(truncateText(ctx, compact, cols.timeW), cols.timeRight, midY);

    // Final exam
    const finalExam = entry.section.finals[0];
    const finalStr = finalExam
      ? `${finalExam.date ? `${formatReadableDate(finalExam.date)} · ` : ''}${formatMinutes(finalExam.startMin)}`
      : '—';
    ctx.fillStyle = mutedText;
    ctx.font = `600 12px ${FONT_AR}`;
    ctx.fillText(truncateText(ctx, finalStr, 230), cols.finalRight, midY);
  });

  ctx.restore();
  roundRect(ctx, LEFT, y, CONTENT_W, tableHeight, 16);
  ctx.strokeStyle = borderStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // --- Footer ---
  const footY = y + tableHeight + 30;
  ctx.fillStyle = mutedText;
  ctx.font = `600 13px ${FONT_AR}`;
  ctx.textAlign = 'center';
  const todayStr = new Date().toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  ctx.fillText(`خُطّة — جدول المحاضر  ·  ${todayStr}`, WIDTH / 2, footY);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png', 1.0)
  );
  if (!blob) throw new Error('تعذر توليد ملف الصورة.');

  const fileName = `khutta-instructor-${sanitizeFilePart(instructorName) || 'schedule'}.png`;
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
