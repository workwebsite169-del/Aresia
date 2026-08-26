import React, { useState, useEffect, useRef } from 'react';
import { Project, DevicePreviewMode } from '../types';
import { buildSandboxHtml } from '../utils/storage';
import {
  RotateCw,
  ExternalLink,
  Terminal,
  AlertTriangle,
  Smartphone,
  Tablet,
  Monitor,
  Maximize2,
  Minimize2,
  Sparkles,
  Send,
  Loader2,
} from 'lucide-react';

interface LivePreviewProps {
  project: Project;
  previewMode: DevicePreviewMode;
  setPreviewMode: (mode: DevicePreviewMode) => void;
  onQuickAiEdit?: (instruction: string) => Promise<void>;
  isAiProcessing?: boolean;
}

export const LivePreview: React.FC<LivePreviewProps> = ({
  project,
  previewMode,
  setPreviewMode,
  onQuickAiEdit,
  isAiProcessing,
}) => {
  const [key, setKey] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [showConsole, setShowConsole] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [quickPrompt, setQuickPrompt] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const sandboxHtml = buildSandboxHtml(project);

  const handleRefresh = () => {
    setKey((prev) => prev + 1);
    setLogs([]);
    setErrors([]);
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'ASTREA_SANDBOX_LOG') {
        setLogs((prev) => [...prev.slice(-30), `[LOG] ${event.data.payload.message}`]);
      } else if (event.data?.type === 'ASTREA_SANDBOX_ERROR') {
        setErrors((prev) => [
          ...prev.slice(-10),
          `[Error]: ${event.data.payload.message} (Line ${event.data.payload.line})`,
        ]);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const openInNewTab = () => {
    const blob = new Blob([sandboxHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPrompt.trim() || !onQuickAiEdit || isAiProcessing) return;
    const text = quickPrompt;
    setQuickPrompt('');
    await onQuickAiEdit(text);
  };

  const getContainerStyles = () => {
    switch (previewMode) {
      case 'mobile':
        return 'w-[380px] h-[720px] max-h-[95%] rounded-3xl border-8 border-slate-800 shadow-2xl overflow-hidden';
      case 'tablet':
        return 'w-[768px] h-[95%] rounded-2xl border-4 border-slate-800 shadow-2xl overflow-hidden';
      case 'desktop':
      default:
        return 'w-full h-full rounded-none border-0';
    }
  };

  return (
    <div ref={containerRef} className="flex-1 flex flex-col h-full bg-slate-950 relative overflow-hidden">
      {/* Top Preview Control Bar */}
      <div className="h-11 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 px-4 flex items-center justify-between shrink-0">
        {/* Responsive Device Controls */}
        <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl p-0.5">
          <button
            onClick={() => setPreviewMode('desktop')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              previewMode === 'desktop'
                ? 'bg-slate-800 text-emerald-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="معاينة شاشة كمبيوتر"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">كمبيوتر</span>
          </button>

          <button
            onClick={() => setPreviewMode('tablet')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              previewMode === 'tablet'
                ? 'bg-slate-800 text-emerald-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="معاينة شاشة تابلت"
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">تابلت</span>
          </button>

          <button
            onClick={() => setPreviewMode('mobile')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              previewMode === 'mobile'
                ? 'bg-slate-800 text-emerald-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="معاينة شاشة موبايل"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">موبايل</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {errors.length > 0 && (
            <button
              onClick={() => setShowConsole(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 text-xs font-bold animate-pulse"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              <span>{errors.length} تنبيه</span>
            </button>
          )}

          <button
            onClick={() => setShowConsole(!showConsole)}
            title="الكود وسجل التشغيل"
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition border ${
              showConsole
                ? 'bg-slate-800 text-emerald-400 border-slate-700'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">سجل الأوامر</span>
          </button>

          <button
            onClick={handleRefresh}
            title="تحديث المعاينة"
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={toggleFullscreen}
            title="ملء الشاشة"
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={openInNewTab}
            title="فتح الموقع في تاب جديدة كاملة"
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Preview Viewport Frame */}
      <div className="flex-1 bg-slate-950 flex items-center justify-center p-2 sm:p-4 overflow-hidden relative">
        <div className={`transition-all duration-300 bg-white flex flex-col relative ${getContainerStyles()}`}>
          {previewMode === 'mobile' && (
            <div className="h-6 bg-slate-900 flex justify-between items-center px-4 text-[10px] text-slate-400 shrink-0 select-none ltr">
              <span>09:41</span>
              <div className="w-16 h-3 bg-slate-950 rounded-full mx-auto"></div>
              <span>100%</span>
            </div>
          )}

          <iframe
            key={key}
            ref={iframeRef}
            srcDoc={sandboxHtml}
            title="Astréa Live Preview"
            sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
            className="w-full h-full border-0 bg-slate-950"
          />
        </div>
      </div>

      {/* Quick "Edit with AI" Bar at Bottom */}
      {onQuickAiEdit && (
        <div className="bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3 shrink-0">
          <form onSubmit={handleQuickSubmit} className="flex-1 flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                disabled={isAiProcessing}
                placeholder="عايز تغيّر إيه؟ (مثلاً: 'خليه أسود وهادي'، 'كبر اللوجو'، 'ضيف سلة مشتريات'، 'غير اسم المطعم لـ SAVORA')..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pr-9 pl-4 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
              />
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 absolute right-3 top-2.5 pointer-events-none" />
            </div>

            <button
              type="submit"
              disabled={isAiProcessing || !quickPrompt.trim()}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold rounded-xl text-xs transition flex items-center gap-1.5 shrink-0 shadow-md shadow-emerald-500/10"
            >
              {isAiProcessing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>الموقع بيتبني...</span>
                </>
              ) : (
                <>
                  <span>عدّل الموقع</span>
                  <Send className="w-3 h-3 rotate-180" />
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* Embedded Console Drawer */}
      {showConsole && (
        <div className="h-44 bg-slate-950 border-t border-slate-800 p-3 flex flex-col font-mono text-xs text-slate-300 overflow-hidden shrink-0">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800 text-slate-400 text-[11px]">
            <span className="flex items-center gap-1.5 font-bold text-slate-200">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>سجل الأوامر ورسائل تشغيل المعاينة</span>
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setLogs([]);
                  setErrors([]);
                }}
                className="text-xs text-slate-400 hover:text-white"
              >
                مسح السجل
              </button>
              <button
                onClick={() => setShowConsole(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                إغلاق
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto pt-2 space-y-1 text-left ltr">
            {errors.map((err, i) => (
              <div key={'err_' + i} className="text-rose-400 flex items-center gap-2">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span>{err}</span>
              </div>
            ))}
            {logs.map((lg, i) => (
              <div key={'log_' + i} className="text-slate-400">
                {lg}
              </div>
            ))}
            {logs.length === 0 && errors.length === 0 && (
              <div className="text-slate-600 italic">كل الأوامر شغالة تمام وبدون أي أخطاء.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
