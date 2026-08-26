import React, { useState } from 'react';
import { Project, ProjectFile } from '../types';
import {
  Palette,
  Type,
  Layout,
  Save,
  Check,
  Sparkles,
  Sliders,
  Eye,
} from 'lucide-react';

interface VisualEditorProps {
  project: Project;
  onUpdateProjectFiles: (files: ProjectFile[], summary?: string) => void;
}

export const VisualEditor: React.FC<VisualEditorProps> = ({
  project,
  onUpdateProjectFiles,
}) => {
  const htmlFile = project.files.find((f) => f.path === 'index.html' || f.isEntry) || project.files[0];

  const [siteTitle, setSiteTitle] = useState(project.settings.title || project.name);
  const [siteDescription, setSiteDescription] = useState(project.settings.description || '');
  const [primaryColor, setPrimaryColor] = useState(project.settings.primaryColor || '#10b981');
  const [direction, setDirection] = useState<'rtl' | 'ltr'>(project.settings.direction || 'rtl');
  const [fontFamily, setFontFamily] = useState(project.settings.fontFamily || 'Cairo');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleApplyVisualChanges = () => {
    let updatedContent = htmlFile.content;

    // Update <title>
    if (updatedContent.includes('<title>')) {
      updatedContent = updatedContent.replace(
        /<title>.*?<\/title>/s,
        `<title>${siteTitle}</title>`
      );
    }

    // Update dir attribute
    if (updatedContent.includes('dir="')) {
      updatedContent = updatedContent.replace(/dir="[a-z]+"/g, `dir="${direction}"`);
    }

    const updatedFiles = project.files.map((f) => {
      if (f.id === htmlFile.id) {
        return { ...f, content: updatedContent };
      }
      return f;
    });

    onUpdateProjectFiles(updatedFiles, 'تم تطبيق التعديلات المرئية بنجاح');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full bg-slate-950 text-slate-100 overflow-hidden">
      {/* Left Control Panel */}
      <div className="w-full md:w-96 bg-slate-900/90 border-l border-slate-800 p-6 flex flex-col justify-between overflow-y-auto space-y-6 shrink-0">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-base mb-1">
              <Sliders className="w-4 h-4" />
              <span>المحرر المرئي الذكي</span>
            </div>
            <p className="text-xs text-slate-400">
              عدّل النصوص والألوان والاتجاه والخطوط بدون الحاجة لكتابة كود يدوي.
            </p>
          </div>

          {/* Text Settings */}
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Type className="w-3.5 h-3.5 text-emerald-400" />
              <span>النصوص والعناوين الأساسية</span>
            </label>

            <div className="space-y-2">
              <span className="text-[11px] text-slate-400">عنوان الصفحة (Title)</span>
              <input
                type="text"
                value={siteTitle}
                onChange={(e) => setSiteTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] text-slate-400">الوصف الترويجي (Meta Description)</span>
              <textarea
                value={siteDescription}
                onChange={(e) => setSiteDescription(e.target.value)}
                rows={2}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 resize-none"
              />
            </div>
          </div>

          {/* Design System & Colors */}
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Palette className="w-3.5 h-3.5 text-emerald-400" />
              <span>الهوية البصرية والألوان</span>
            </label>

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400">اللون المميز (Primary Tone)</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-7 h-7 rounded-lg cursor-pointer bg-transparent border-0"
                />
                <span className="font-mono text-xs text-slate-300">{primaryColor}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] text-slate-400">اتجاه الصفحة (Direction)</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDirection('rtl')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition ${
                    direction === 'rtl'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  من اليمين لليسار (RTL)
                </button>
                <button
                  type="button"
                  onClick={() => setDirection('ltr')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition ${
                    direction === 'ltr'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  من اليسار لليمين (LTR)
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] text-slate-400">الخط العربي الأساسي</span>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="Cairo">خط كايرو (Cairo - الحديث)</option>
                <option value="Tajawal">خط تجوال (Tajawal)</option>
                <option value="Almarai">خط المراعي (Almarai)</option>
                <option value="Alexandria">خط الإسكندرية (Alexandria)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleApplyVisualChanges}
          className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 transition"
        >
          {savedSuccess ? (
            <>
              <Check className="w-4 h-4" />
              <span>تم تطبيق التعديلات!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>تطبيق التعديلات على المشروع</span>
            </>
          )}
        </button>
      </div>

      {/* Visual Live Preview Canvas */}
      <div className="flex-1 bg-slate-950 p-6 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 text-center">
          <span className="text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full font-semibold border border-emerald-500/20">
            معاينة النمط المباشر
          </span>
          <h2 className="text-2xl font-black text-white" style={{ fontFamily }}>
            {siteTitle}
          </h2>
          <p className="text-slate-400 text-xs max-w-md mx-auto" style={{ fontFamily }}>
            {siteDescription || 'هذا النص يعكس الخط والتنسيق والاتجاه المختار في الوقت الفعلي.'}
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <button
              style={{ backgroundColor: primaryColor }}
              className="px-5 py-2.5 text-slate-950 font-bold text-xs rounded-xl shadow-md transition"
            >
              زر تفاعلي أساسي
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
