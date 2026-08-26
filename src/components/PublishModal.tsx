import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { exportProjectAsZip, exportSingleHtml, publishProjectOnline, checkSlugAvailability } from '../utils/storage';
import confetti from 'canvas-confetti';
import {
  Share2,
  Globe,
  Download,
  Copy,
  Check,
  Smartphone,
  ExternalLink,
  ShieldCheck,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';

interface PublishModalProps {
  project: Project;
  onClose: () => void;
  onUpdateStatus: (status: 'draft' | 'published', url?: string) => void;
}

export const PublishModal: React.FC<PublishModalProps> = ({
  project,
  onClose,
  onUpdateStatus,
}) => {
  const initialSlug =
    (project.publishedUrl && project.publishedUrl.startsWith('/site/')
      ? project.publishedUrl.replace('/site/', '')
      : '') ||
    project.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') ||
    'my-site';

  const [slug, setSlug] = useState(initialSlug);
  const [isSlugChecking, setIsSlugChecking] = useState(false);
  const [slugStatus, setSlugStatus] = useState<{ available: boolean; reason?: string } | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState(
    project.publishedUrl
      ? `${window.location.origin}${project.publishedUrl}`
      : `${window.location.origin}/site/${slug}`
  );
  const [isPublished, setIsPublished] = useState(project.status === 'published');
  const [copiedLink, setCopiedLink] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);

  // Check slug availability on change
  useEffect(() => {
    if (!slug.trim() || isPublished) return;
    const timer = setTimeout(async () => {
      setIsSlugChecking(true);
      const res = await checkSlugAvailability(slug, project.id);
      setSlugStatus(res);
      setIsSlugChecking(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [slug, project.id, isPublished]);

  const handlePublish = async () => {
    if (!slug.trim()) return;
    setIsPublishing(true);
    setPublishError(null);

    const result = await publishProjectOnline(
      project.id,
      slug,
      project.name,
      project.files,
      project.settings
    );

    if (result.success) {
      const fullUrl = `${window.location.origin}${result.url}`;
      setPublishedUrl(fullUrl);
      setIsPublished(true);
      onUpdateStatus('published', result.url);

      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
        });
      } catch (e) {}
    } else {
      setPublishError(result.error || 'حصل خطأ أثناء نشر الموقع، جرّب اسم رابط تاني.');
    }

    setIsPublishing(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(publishedUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
            <Share2 className="w-4 h-4" />
            <span>نشر الموقع كصفحة مستقلة</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            انشر موقعك على رابط عام فوري بدون واجهة المنصة، أو نزّل الكود المصدري كملف ZIP نظيف 100%.
          </p>
        </div>

        {/* Publish URL Section */}
        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">رابط الموقع المستقل (Custom URL)</label>
            {isSlugChecking && (
              <span className="flex items-center gap-1 text-[10px] text-slate-400">
                <Loader2 className="w-3 h-3 animate-spin" /> بنفحص الرابط...
              </span>
            )}
          </div>

          <div className="flex items-center gap-2" dir="ltr">
            <span className="text-slate-500 text-xs font-mono">{window.location.origin}/site/</span>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              disabled={isPublished || isPublishing}
              placeholder="my-cool-site"
              className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-mono focus:outline-none focus:border-emerald-500 disabled:opacity-60"
            />
          </div>

          {slugStatus && !slugStatus.available && !isPublished && (
            <p className="text-[11px] text-rose-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              {slugStatus.reason || 'الاسم ده محجوز أو غير صالح.'}
            </p>
          )}

          {publishError && (
            <p className="text-[11px] text-rose-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              {publishError}
            </p>
          )}

          {!isPublished ? (
            <button
              onClick={handlePublish}
              disabled={isPublishing || (slugStatus !== null && !slugStatus.available)}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-500/10 cursor-pointer"
            >
              {isPublishing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>جاري نشر الموقع المستقل...</span>
                </>
              ) : (
                <>
                  <Globe className="w-3.5 h-3.5" />
                  <span>نشر الموقع الآن 🚀</span>
                </>
              )}
            </button>
          ) : (
            <div className="space-y-3 pt-1">
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-emerald-300 truncate">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-semibold">الموقع منشور ومتاح أونلاين:</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-semibold transition cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedLink ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                </div>
                <div className="text-xs text-emerald-200 font-mono underline truncate" dir="ltr">
                  {publishedUrl}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={publishedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>فتح الموقع المستقل في تاب جديدة</span>
                </a>
                <button
                  onClick={() => setIsPublished(false)}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-xl transition font-medium"
                >
                  تعديل الرابط
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Clean Export Section */}
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-300">تصدير الكود النظيف (ملكية كاملة للمستخدم)</div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => exportProjectAsZip(project)}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-2 text-xs text-slate-200 transition group cursor-pointer"
            >
              <Download className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
              <span className="font-semibold">تنزيل ملف ZIP كامل</span>
              <span className="text-[10px] text-slate-500">كود نظيف جاهز لأي استضافة</span>
            </button>

            <button
              onClick={() => exportSingleHtml(project)}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-2 text-xs text-slate-200 transition group cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition" />
              <span className="font-semibold">تنزيل Single HTML</span>
              <span className="text-[10px] text-slate-500">يعمل بدون سيرفر مباشرة</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
