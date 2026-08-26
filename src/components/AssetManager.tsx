import React, { useState } from 'react';
import { Project, ProjectAsset } from '../types';
import { Image, Plus, Upload, Trash2, Copy, Check, Sparkles } from 'lucide-react';

interface AssetManagerProps {
  project: Project;
  onAddAsset?: (asset: ProjectAsset) => void;
}

export const AssetManager: React.FC<AssetManagerProps> = ({ project }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const sampleIcons = [
    { name: 'عربة تسوق', emoji: '🛒', svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>` },
    { name: 'نجمة تقييم', emoji: '⭐', svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-amber-400 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>` },
    { name: 'قفل أمان', emoji: '🔒', svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>` },
    { name: 'رسالة ودعم', emoji: '💬', svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>` },
  ];

  const handleCopySvg = (svg: string, name: string) => {
    navigator.clipboard.writeText(svg);
    setCopiedKey(name);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 text-slate-100 p-6 overflow-y-auto space-y-6">
      <div className="max-w-4xl mx-auto w-full space-y-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
            <Image className="w-5 h-5" />
            <span>مدير الوسائط والأيقونات (Assets Hub)</span>
          </div>
          <p className="text-xs text-slate-400">
            أيقونات ورموز جاهزة لنسخها في كود مشروعك بضغطة زر واحدة.
          </p>
        </div>

        {/* Quick SVG Icons Library */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-white">مكتبة الأيقونات والرموز السريعة</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {sampleIcons.map((ic) => (
              <div
                key={ic.name}
                className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-between gap-3 text-center"
              >
                <span className="text-3xl">{ic.emoji}</span>
                <span className="text-xs font-semibold text-slate-200">{ic.name}</span>
                <button
                  onClick={() => handleCopySvg(ic.svg, ic.name)}
                  className="w-full py-1.5 bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1"
                >
                  {copiedKey === ic.name ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>نسخ SVG</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
