export type AppThemeId = 'teal' | 'navy' | 'violet' | 'burgundy' | 'stone';

export const APP_THEME_STORAGE_KEY = 'khutta_accent_theme_v1';

export interface AppThemeExportPalette {
  // Branded light theme (used when export theme === 'emerald')
  canvasBg: string;
  canvasBgEnd: string;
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
  statBorder: string;
  // Subtle accents for classic light & dark export modes
  lightCrnBg: string;
  lightCrnBorder: string;
  lightCrnText: string;
  darkCrnBg: string;
  darkCrnBorder: string;
  darkCrnText: string;
  darkAccent: string;
}

export interface AppThemeOption {
  id: AppThemeId;
  label: string;
  exportLabel: string;
  desc: string;
  swatchStart: string;
  swatchEnd: string;
  swatchBgClass: string;
  swatchBorderClass: string;
  themeColor: string;
  exportPalette: AppThemeExportPalette;
}

export const APP_THEMES: AppThemeOption[] = [
  {
    id: 'teal',
    label: 'زمردي',
    exportLabel: 'زمردي أكاديمي',
    desc: 'هوية خُطّة الأساسية',
    swatchStart: '#0D9488',
    swatchEnd: '#0F766E',
    swatchBgClass: 'bg-teal-50',
    swatchBorderClass: 'border-teal-400',
    themeColor: '#0f766e',
    exportPalette: {
      canvasBg: '#ECF7F5',
      canvasBgEnd: '#F8FCFB',
      headerRowBg: '#E6F5F3',
      altRowBg: '#F4FBFA',
      offDayBg: '#EDF4F3',
      borderStrong: '#5FAEA5',
      borderSoft: '#CBE8E4',
      dashLine: '#E8F4F2',
      titleText: '#0B3532',
      bodyText: '#134E4A',
      mutedText: '#3E6F6B',
      timeText: '#115E59',
      crnBg: '#E6F7F5',
      crnBorder: '#5EEAD4',
      crnText: '#0F766E',
      accentPrimary: '#0F766E',
      accentGold: '#D97706',
      accentSoftText: '#0F766E',
      statBorder: '#99D5CD',
      lightCrnBg: '#F0FDFA',
      lightCrnBorder: '#99F6E4',
      lightCrnText: '#115E59',
      darkCrnBg: '#0B3534',
      darkCrnBorder: '#0F766E',
      darkCrnText: '#5EEAD4',
      darkAccent: '#2DD4BF',
    },
  },
  {
    id: 'navy',
    label: 'كحلي',
    exportLabel: 'كحلي رسمي',
    desc: 'أزرق ملكي واضح وهادئ',
    swatchStart: '#2563EB',
    swatchEnd: '#1E40AF',
    swatchBgClass: 'bg-blue-50',
    swatchBorderClass: 'border-blue-400',
    themeColor: '#1d4ed8',
    exportPalette: {
      canvasBg: '#EFF6FF',
      canvasBgEnd: '#F8FBFF',
      headerRowBg: '#E5F0FF',
      altRowBg: '#F4F8FF',
      offDayBg: '#ECF2FA',
      borderStrong: '#6091E6',
      borderSoft: '#C7DCFC',
      dashLine: '#E6EFFD',
      titleText: '#172554',
      bodyText: '#1E3A8A',
      mutedText: '#3B5998',
      timeText: '#1E40AF',
      crnBg: '#E8F1FF',
      crnBorder: '#93C5FD',
      crnText: '#1D4ED8',
      accentPrimary: '#1D4ED8',
      accentGold: '#D97706',
      accentSoftText: '#1E40AF',
      statBorder: '#93C5FD',
      lightCrnBg: '#EFF6FF',
      lightCrnBorder: '#BFDBFE',
      lightCrnText: '#1E40AF',
      darkCrnBg: '#172554',
      darkCrnBorder: '#1D4ED8',
      darkCrnText: '#93C5FD',
      darkAccent: '#60A5FA',
    },
  },
  {
    id: 'violet',
    label: 'بنفسجي',
    exportLabel: 'بنفسجي هادئ',
    desc: 'درجة متزنة ومريحة للعين',
    swatchStart: '#7C3AED',
    swatchEnd: '#5B21B6',
    swatchBgClass: 'bg-violet-50',
    swatchBorderClass: 'border-violet-400',
    themeColor: '#6d28d9',
    exportPalette: {
      canvasBg: '#F5F3FF',
      canvasBgEnd: '#FAF8FF',
      headerRowBg: '#ECE7FE',
      altRowBg: '#F7F5FF',
      offDayBg: '#F1EEFA',
      borderStrong: '#9A7CF0',
      borderSoft: '#D7CCFB',
      dashLine: '#ECE8FC',
      titleText: '#2E1065',
      bodyText: '#4C1D95',
      mutedText: '#62479E',
      timeText: '#5B21B6',
      crnBg: '#EFEAFE',
      crnBorder: '#C4B5FD',
      crnText: '#6D28D9',
      accentPrimary: '#6D28D9',
      accentGold: '#D97706',
      accentSoftText: '#6D28D9',
      statBorder: '#C4B5FD',
      lightCrnBg: '#F5F3FF',
      lightCrnBorder: '#DDD6FE',
      lightCrnText: '#5B21B6',
      darkCrnBg: '#2E1065',
      darkCrnBorder: '#6D28D9',
      darkCrnText: '#C4B5FD',
      darkAccent: '#A78BFA',
    },
  },
  {
    id: 'burgundy',
    label: 'عنابي',
    exportLabel: 'عنابي أنيق',
    desc: 'طابع أكاديمي كلاسيكي دافئ',
    swatchStart: '#BE123C',
    swatchEnd: '#881337',
    swatchBgClass: 'bg-rose-50',
    swatchBorderClass: 'border-rose-400',
    themeColor: '#9f1239',
    exportPalette: {
      canvasBg: '#FFF1F4',
      canvasBgEnd: '#FFF8FA',
      headerRowBg: '#FCE7EC',
      altRowBg: '#FFF6F8',
      offDayBg: '#F7ECEF',
      borderStrong: '#D6718B',
      borderSoft: '#F3C6D2',
      dashLine: '#F9E6EB',
      titleText: '#4C0519',
      bodyText: '#881337',
      mutedText: '#8C3F56',
      timeText: '#9F1239',
      crnBg: '#FDECF0',
      crnBorder: '#FDA4AF',
      crnText: '#9F1239',
      accentPrimary: '#9F1239',
      accentGold: '#D97706',
      accentSoftText: '#9F1239',
      statBorder: '#F4A6BA',
      lightCrnBg: '#FFF1F2',
      lightCrnBorder: '#FECDD3',
      lightCrnText: '#9F1239',
      darkCrnBg: '#4C0519',
      darkCrnBorder: '#9F1239',
      darkCrnText: '#FDA4AF',
      darkAccent: '#FB7185',
    },
  },
  {
    id: 'stone',
    label: 'حجري',
    exportLabel: 'حجري هادئ',
    desc: 'محايد أنيق بتركيز عالٍ',
    swatchStart: '#57534E',
    swatchEnd: '#292524',
    swatchBgClass: 'bg-stone-100',
    swatchBorderClass: 'border-stone-400',
    themeColor: '#44403c',
    exportPalette: {
      canvasBg: '#F5F5F4',
      canvasBgEnd: '#FAFAF9',
      headerRowBg: '#ECEBE9',
      altRowBg: '#F8F8F7',
      offDayBg: '#EFEEEC',
      borderStrong: '#98918B',
      borderSoft: '#D6D3D1',
      dashLine: '#ECEAE7',
      titleText: '#1C1917',
      bodyText: '#292524',
      mutedText: '#57534E',
      timeText: '#44403C',
      crnBg: '#EFEEEC',
      crnBorder: '#C7C2BD',
      crnText: '#44403C',
      accentPrimary: '#44403C',
      accentGold: '#B45309',
      accentSoftText: '#44403C',
      statBorder: '#C7C2BD',
      lightCrnBg: '#F5F5F4',
      lightCrnBorder: '#D6D3D1',
      lightCrnText: '#44403C',
      darkCrnBg: '#292524',
      darkCrnBorder: '#57534E',
      darkCrnText: '#D6D3D1',
      darkAccent: '#A8A29E',
    },
  },
];

export function isValidAppThemeId(value: unknown): value is AppThemeId {
  return APP_THEMES.some((t) => t.id === value);
}

export function getAppTheme(id: AppThemeId): AppThemeOption {
  return APP_THEMES.find((t) => t.id === id) ?? APP_THEMES[0];
}

export function getDefaultThemeForCampus(campus: 'male' | 'female'): AppThemeId {
  return campus === 'female' ? 'violet' : 'teal';
}

export function getCampusThemeStorageKey(campus: 'male' | 'female'): string {
  return `${APP_THEME_STORAGE_KEY}_${campus}`;
}

export function loadSavedAppThemeForCampus(campus: 'male' | 'female'): AppThemeId {
  try {
    const campusRaw = localStorage.getItem(getCampusThemeStorageKey(campus));
    if (isValidAppThemeId(campusRaw)) {
      return campusRaw;
    }
    if (campus === 'male') {
      const legacyRaw = localStorage.getItem(APP_THEME_STORAGE_KEY);
      if (isValidAppThemeId(legacyRaw)) {
        return legacyRaw;
      }
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultThemeForCampus(campus);
}

export function saveAppThemeForCampus(
  campus: 'male' | 'female',
  themeId: AppThemeId
): void {
  try {
    localStorage.setItem(getCampusThemeStorageKey(campus), themeId);
    if (campus === 'male') {
      localStorage.setItem(APP_THEME_STORAGE_KEY, themeId);
    }
  } catch {
    // ignore storage errors
  }
}

export function loadSavedAppTheme(): AppThemeId {
  try {
    const campusRaw = localStorage.getItem('khutta_campus_v1');
    const campus: 'male' | 'female' = campusRaw === 'female' ? 'female' : 'male';
    return loadSavedAppThemeForCampus(campus);
  } catch {
    // ignore storage errors
  }
  return 'teal';
}

export function applyAppTheme(themeId: AppThemeId): void {
  if (typeof document === 'undefined') return;
  const option = getAppTheme(themeId);
  if (themeId === 'teal') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = themeId;
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', option.themeColor);
  }
}
