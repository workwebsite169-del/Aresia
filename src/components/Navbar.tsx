import React from 'react';
import {
  Project,
  SaveStatus,
  DevicePreviewMode,
  WorkspaceTab,
} from '../types';
import {
  Monitor,
  Tablet,
  Smartphone,
  Sparkles,
  Download,
  Share2,
  FolderOpen,
  Code,
  Eye,
  Settings,
  History,
  Layers,
  Database,
  Gamepad2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Home,
} from 'lucide-react';

interface NavbarProps {
  project: Project;
  activeTab: WorkspaceTab;
  setActiveTab: (tab: WorkspaceTab) => void;
  previewMode: DevicePreviewMode;
  setPreviewMode: (mode: DevicePreviewMode) => void;
  saveStatus: SaveStatus;
  onOpenDashboard: () => void;
  onOpenNewProject: () => void;
  onOpenPublish: () => void;
  onOpenExport: () => void;
  onOpenSettings: () => void;
  onOpenVersions: () => void;
  onToggleAi: () => void;
  isAiOpen: boolean;
  onRefreshPreview: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  project,
  activeTab,
  setActiveTab,
  previewMode,
  setPreviewMode,
  saveStatus,
  onOpenDashboard,
  onOpenPublish,
  onOpenExport,
  onOpenSettings,
  onOpenVersions,
  onToggleAi,
  isAiOpen,
  onRefreshPreview,
}) => {
  const getSaveStatusBadge = () => {
    switch (saveStatus) {
      case 'saving':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs border border-slate-700">
            <Loader2 className="w-3 h-3 animate-spin text-emerald-400" />
            <span className="hidden sm:inline">بيتحفظ...</span>
          </span>
        );
      case 'saved':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" />
            <span className="hidden sm:inline">اتحفظ</span>
          </span>
        );
      case 'unsaved':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs border border-amber-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            <span className="hidden sm:inline">في تغييرات لسه متحفظتش</span>
          </span>
        );
      case 'error':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs border border-rose-500/20">
            <AlertCircle className="w-3 h-3" />
            <span className="hidden sm:inline">الحفظ فشل</span>
          </span>
        );
    }
  };

  return (
    <header className="h-14 bg-slate-950 border-b border-slate-800/80 px-3 sm:px-4 flex items-center justify-between gap-2 shrink-0 z-30 select-none">
      {/* Left (Brand + Project Info) */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenDashboard}
          title="الرجوع للرئيسية والمشاريع"
          className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-slate-900 text-slate-200 transition"
        >
          {/* Astréa Geometric Celestial Prism Glyph */}
          <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black text-sm shadow-sm shadow-emerald-500/10">
            <div className="w-3 h-3 rotate-45 border-2 border-emerald-400 flex items-center justify-center">
              <div className="w-1 h-1 bg-emerald-400 rounded-xs"></div>
            </div>
          </div>
          <span className="font-bold text-white tracking-tight hidden md:inline">
            أستريا <span className="text-xs text-emerald-400 font-normal">Astréa</span>
          </span>
        </button>

        <div className="h-4 w-px bg-slate-800 hidden sm:block" />

        <div className="flex items-center gap-2 max-w-[160px] sm:max-w-xs truncate">
          <span className="text-sm font-semibold text-slate-100 truncate">{project.name}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 uppercase hidden lg:inline">
            {project.type}
          </span>
        </div>

        {getSaveStatusBadge()}
      </div>

      {/* Center (Workspace View Tabs) */}
      <div className="hidden lg:flex items-center bg-slate-900/90 border border-slate-800 p-1 rounded-xl gap-1 text-xs">
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium ${
            activeTab === 'preview'
              ? 'bg-slate-800 text-emerald-400 shadow-xs'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>المعاينة</span>
        </button>

        <button
          onClick={() => setActiveTab('code')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium ${
            activeTab === 'code'
              ? 'bg-slate-800 text-emerald-400 shadow-xs'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Code className="w-3.5 h-3.5" />
          <span>الأكواد</span>
        </button>

        <button
          onClick={() => setActiveTab('visual')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium ${
            activeTab === 'visual'
              ? 'bg-slate-800 text-emerald-400 shadow-xs'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>المحرر المرئي</span>
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium ${
            activeTab === 'database'
              ? 'bg-slate-800 text-emerald-400 shadow-xs'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>البيانات</span>
        </button>

        {project.type === 'game' && (
          <button
            onClick={() => setActiveTab('game')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium ${
              activeTab === 'game'
                ? 'bg-slate-800 text-emerald-400 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>محرك اللعبة</span>
          </button>
        )}
      </div>

      {/* Right (Device Preview & Actions) */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Device Switcher (only in preview/visual tab) */}
        {(activeTab === 'preview' || activeTab === 'visual') && (
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5 gap-0.5">
            <button
              onClick={() => setPreviewMode('mobile')}
              title="معاينة موبايل (Android / Touch)"
              className={`p-1.5 rounded-md transition ${
                previewMode === 'mobile' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setPreviewMode('tablet')}
              title="معاينة تابلت"
              className={`p-1.5 rounded-md transition ${
                previewMode === 'tablet' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setPreviewMode('desktop')}
              title="معاينة ديسكتوب"
              className={`p-1.5 rounded-md transition ${
                previewMode === 'desktop' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* AI Assistant Toggle Button */}
        <button
          onClick={onToggleAi}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
            isAiOpen
              ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm shadow-emerald-500/20'
              : 'bg-slate-900 hover:bg-slate-800 text-emerald-400 border-emerald-500/30'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">أستريا AI</span>
        </button>

        {/* Version History */}
        <button
          onClick={onOpenVersions}
          title="سجل النسخ المحفوظة والتراجع"
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition"
        >
          <History className="w-3.5 h-3.5" />
        </button>

        {/* Project Settings */}
        <button
          onClick={onOpenSettings}
          title="إعدادات المشروع"
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition hidden sm:flex"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>

        {/* Export / Download */}
        <button
          onClick={onOpenExport}
          title="تصدير كود نظيف بدون علامات مائية"
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition"
        >
          <Download className="w-3.5 h-3.5" />
        </button>

        {/* Publish */}
        <button
          onClick={onOpenPublish}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-400 text-xs font-bold transition"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>نشر</span>
        </button>
      </div>
    </header>
  );
};
