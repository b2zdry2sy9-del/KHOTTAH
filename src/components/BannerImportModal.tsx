import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  FileText,
  Image as ImageIcon,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Code2,
  Download,
} from 'lucide-react';
import type { ScrapedSectionInput } from '../types/schedule';
import { dayLabel, formatMinutes } from '../utils/scheduleEngine';
import { parseJsonResponse } from '../utils/apiClient';

interface BannerImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMergeSections: (
    items: ScrapedSectionInput[],
    options?: { addToSchedule?: boolean }
  ) => {
    addedSectionsCount: number;
    updatedSectionsCount: number;
    addedCoursesCount: number;
    addedToScheduleCount?: number;
  };
  onImportFullBackup?: (jsonData: unknown) => boolean;
  onExportBackup?: () => void;
  ownerToken?: string | null;
}

export const BannerImportModal: React.FC<BannerImportModalProps> = ({
  isOpen,
  onClose,
  onMergeSections,
  onImportFullBackup,
  onExportBackup,
  ownerToken,
}) => {
  const [activeTab, setActiveTab] = useState<'vision' | 'json'>('vision');
  const [addToSchedule, setAddToSchedule] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [extractedPreview, setExtractedPreview] = useState<ScrapedSectionInput[] | null>(
    null
  );
  const [jsonText, setJsonText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    setSelectedFile(file);
    setStatusMsg(null);
    setExtractedPreview(null);

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const commaIdx = result.indexOf(',');
        resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
      };
      reader.onerror = () => reject(new Error('تعذر قراءة الملف.'));
      reader.readAsDataURL(file);
    });

  const handleExtractFromVision = async () => {
    if (!selectedFile || loading) return;
    setLoading(true);
    setStatusMsg(null);

    try {
      const fileBase64 = await fileToBase64(selectedFile);
      const res = await fetch('/api/ai/extract-banner', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(ownerToken ? { Authorization: `Bearer ${ownerToken}` } : {}),
        },
        body: JSON.stringify({
          fileBase64,
          mimeType: selectedFile.type,
          fileName: selectedFile.name,
        }),
      });

      const data = await parseJsonResponse<{ sections?: ScrapedSectionInput[] }>(
        res,
        'تعذر قراءة البيانات من الملف.'
      );

      const sections = (data.sections || []) as ScrapedSectionInput[];
      if (sections.length === 0) {
        throw new Error(
          'لم يتم العثور على شعب دراسية واضحة في هذا الملف. تأكد من وضوح الصورة أو الجدول.'
        );
      }

      const mergeResult = onMergeSections(sections, { addToSchedule });
      setExtractedPreview(sections);
      const parts: string[] = [];
      if (mergeResult.addedSectionsCount > 0) {
        const destLabel =
          mergeResult.addedCoursesCount > 0
            ? addToSchedule
              ? ` (${mergeResult.addedCoursesCount} مقرر جديد أُضيف للمخزن والجدول)`
              : ` (${mergeResult.addedCoursesCount} مقرر جديد حُفظ في المخزن فقط)`
            : '';
        parts.push(`إضافة ${mergeResult.addedSectionsCount} شعبة جديدة${destLabel}`);
      }
      if (mergeResult.updatedSectionsCount > 0) {
        parts.push(
          `تحديث بيانات ${mergeResult.updatedSectionsCount} شعبة موجودة مسبقاً حسب الرقم المرجعي`
        );
      }
      setStatusMsg({
        type: 'success',
        text:
          parts.length > 0
            ? `تم بنجاح: ${parts.join('، و')}.`
            : `تم فحص ${sections.length} شعبة.`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'حدث خطأ أثناء تحليل الصورة أو ملف PDF.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleImportJson = () => {
    setStatusMsg(null);
    const trimmed = jsonText.trim();
    if (!trimmed) {
      setStatusMsg({ type: 'error', text: 'يرجى لصق بيانات JSON أولاً.' });
      return;
    }

    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        const mergeResult = onMergeSections(parsed as ScrapedSectionInput[], {
          addToSchedule,
        });
        const parts: string[] = [];
        if (mergeResult.addedSectionsCount > 0) {
          const destLabel =
            mergeResult.addedCoursesCount > 0
              ? addToSchedule
                ? ` (${mergeResult.addedCoursesCount} مقرر جديد أُضيف للمخزن والجدول)`
                : ` (${mergeResult.addedCoursesCount} مقرر جديد حُفظ في المخزن فقط)`
              : '';
          parts.push(`إضافة ${mergeResult.addedSectionsCount} شعبة${destLabel}`);
        }
        if (mergeResult.updatedSectionsCount > 0) {
          parts.push(
            `تحديث ${mergeResult.updatedSectionsCount} شعبة موجودة مسبقاً حسب الرقم المرجعي`
          );
        }
        setStatusMsg({
          type: 'success',
          text:
            parts.length > 0
              ? `تم بنجاح: ${parts.join('، و')}.`
              : 'تمت معالجة البيانات بنجاح.',
        });
        setJsonText('');
        return;
      }

      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.courseBank)) {
        if (onImportFullBackup && onImportFullBackup(parsed)) {
          setStatusMsg({
            type: 'success',
            text: 'تم استيراد نسخة خُطّة الكاملة واسترجاع المقررات والقيود بنجاح.',
          });
          setJsonText('');
          return;
        }
      }

      throw new Error('صيغة JSON غير متوافقة مع بيانات الشعب أو نسخة خُطّة.');
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text:
          err instanceof Error ? err.message : 'صيغة JSON غير صالحة، تأكد من النسخ الكامل.',
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="banner-import-title"
    >
      <div className="w-full max-w-2xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2
            id="banner-import-title"
            className="text-base font-bold text-slate-900 dark:text-slate-100"
          >
            استيراد الشعب من نظام بانر
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pt-4">
          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 gap-1">
            <button
              type="button"
              onClick={() => {
                setActiveTab('vision');
                setStatusMsg(null);
              }}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'vision'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>استيراد من صورة / PDF</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('json');
                setStatusMsg(null);
              }}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'json'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>لصق JSON / نسخة احتياطية</span>
            </button>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          {activeTab === 'vision' ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                ارفع لقطة شاشة (Screenshot) من صفحة الشعب أو جدول الاختبارات النهائية في
                نظام بانر، أو ملف PDF، وسيقوم الذكاء الاصطناعي باستخراج الشعب وأوقات
                المحاضرات والاختبارات ودمجها مباشرة في مخزن المقررات.
              </p>

              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const dropped = e.dataTransfer.files?.[0] ?? null;
                  handleFileChange(dropped);
                }}
                className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50 dark:bg-slate-950 p-6 text-center cursor-pointer transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,application/pdf"
                  className="hidden"
                  onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                />
                {selectedFile ? (
                  <div className="space-y-3">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="معاينة الصورة المرفوعة"
                        className="max-h-48 mx-auto rounded-lg border border-slate-200 dark:border-slate-800 object-contain"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                        <FileText className="w-6 h-6" />
                      </div>
                    )}
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {selectedFile.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {(selectedFile.size / 1024).toFixed(0)} كيلوبايت · اضغط لتغيير الملف
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center mx-auto">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      اضغط لاختيار صورة أو ملف PDF أو اسحبه هنا
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <ImageIcon className="w-3.5 h-3.5" /> PNG / JPG / WEBP
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" /> PDF
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addToSchedule}
                  onChange={(e) => setAddToSchedule(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-indigo-600 rounded shrink-0 cursor-pointer"
                />
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    إضافة المقررات الجديدة إلى الجدول مباشرة
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    عند تركه غير مفعّل تُحفظ المقررات الجديدة في المخزن فقط (لتختار منها
                    لاحقاً عبر «إضافة مقرر»)، مع تحديث شعب المقررات المضافة في جدولك
                    تلقائياً.
                  </div>
                </div>
              </label>

              <button
                type="button"
                disabled={!selectedFile || loading}
                onClick={() => void handleExtractFromVision()}
                className="w-full h-11 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>جاري استخراج الشعب بالذكاء الاصطناعي...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>تحليل ودمج الشعب في المخزن</span>
                  </>
                )}
              </button>

              {extractedPreview && extractedPreview.length > 0 && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2 max-h-52 overflow-y-auto">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    الشعب المستخرجة ({extractedPreview.length})
                  </div>
                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {extractedPreview.map((item, i) => (
                      <div key={i} className="py-2 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {item.course} — {item.title}
                          </span>
                          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            CRN {item.crn}
                          </span>
                        </div>
                        <div className="text-slate-600 dark:text-slate-400 flex flex-wrap gap-x-3 gap-y-0.5 tabular-nums">
                          {item.meetings.map((m, mi) =>
                            typeof m === 'string' ? (
                              <span key={mi}>{m}</span>
                            ) : (
                              <span key={mi}>
                                {m.type === 'FINAL' ? 'فاينل: ' : ''}
                                {dayLabel(m.day)}
                                {m.type === 'FINAL' && m.date ? ` (${m.date})` : ''}{' '}
                                {formatMinutes(m.startMin)}–{formatMinutes(m.endMin)}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                الصق هنا مصفوفة JSON المستخرجة من نظام بانر (بصيغة crn / course / title /
                meetings) أو ملف النسخة الاحتياطية الكامل بصيغة JSON.
              </p>
              <textarea
                rows={7}
                dir="ltr"
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                placeholder='[{"crn": "23322", "course": "1358", "title": "فقه الأسرة 1", "meetings": [{"type": "CLASS", "day": "M", "startMin": 560, "endMin": 610}]}]'
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
              />
              <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addToSchedule}
                  onChange={(e) => setAddToSchedule(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-indigo-600 rounded shrink-0 cursor-pointer"
                />
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    إضافة المقررات الجديدة إلى الجدول مباشرة
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    عند تركه غير مفعّل تُحفظ المقررات الجديدة في المخزن فقط، مع تحديث شعب
                    المقررات المضافة في جدولك تلقائياً.
                  </div>
                </div>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleImportJson}
                  className="flex-1 h-11 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  استيراد ودمج البيانات
                </button>
                {onExportBackup && (
                  <button
                    type="button"
                    onClick={onExportBackup}
                    className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>تصدير نسخة احتياطية</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {statusMsg && (
            <div
              className={`flex items-start gap-2 rounded-lg border p-3 text-xs leading-relaxed ${
                statusMsg.type === 'success'
                  ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                  : 'border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
              }`}
            >
              {statusMsg.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
