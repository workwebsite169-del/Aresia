import React, { useState } from 'react';
import { Project, ProjectType, UserProfile } from '../types';
import { STARTER_TEMPLATES } from '../data/templates';
import { exportProjectAsZip, createProjectFromTemplate } from '../utils/storage';
import {
  Plus,
  Search,
  Folder,
  Globe,
  Layout,
  Smartphone,
  Gamepad2,
  Cpu,
  Trash2,
  Copy,
  Download,
  ExternalLink,
  Sparkles,
  Zap,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  SmartphoneNfc,
  User,
  LogOut,
  LogIn,
  FileCode,
  CheckCircle2,
  Home,
  Wand2,
} from 'lucide-react';

interface DashboardProps {
  projects: Project[];
  currentUser: UserProfile | null;
  onOpenProject: (id: string) => void;
  onOpenNewProjectModal: (initialType?: ProjectType, prefilledPrompt?: string) => void;
  onDeleteProject: (id: string) => void;
  onDuplicateProject: (project: Project) => void;
  onCreateFromTemplate: (template: (typeof STARTER_TEMPLATES)[0]) => void;
  onOpenLanding: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onSignOut: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  projects,
  currentUser,
  onOpenProject,
  onOpenNewProjectModal,
  onDeleteProject,
  onDuplicateProject,
  onCreateFromTemplate,
  onOpenLanding,
  onOpenAuth,
  onSignOut,
}) => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [quickPrompt, setQuickPrompt] = useState('');

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || p.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getTypeBadge = (type: ProjectType) => {
    switch (type) {
      case 'website':
        return { label: 'موقع إلكتروني', icon: Globe, color: 'text-emerald-400 bg-emerald-500/10' };
      case 'webapp':
        return { label: 'تطبيق ويب SaaS', icon: Layout, color: 'text-cyan-400 bg-cyan-500/10' };
      case 'mobile':
        return { label: 'تطبيق موبايل', icon: Smartphone, color: 'text-blue-400 bg-blue-500/10' };
      case 'game':
        return { label: 'لعبة متصفح 2D', icon: Gamepad2, color: 'text-amber-400 bg-amber-500/10' };
      case 'ai_app':
        return { label: 'تطبيق AI', icon: Cpu, color: 'text-teal-400 bg-teal-500/10' };
      case 'blank':
        return { label: 'مشروع فارغ', icon: FileCode, color: 'text-slate-400 bg-slate-800' };
      default:
        return { label: 'مشروع مخصص', icon: Folder, color: 'text-slate-400 bg-slate-800' };
    }
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPrompt.trim()) {
      onOpenNewProjectModal();
      return;
    }
    onOpenNewProjectModal(undefined, quickPrompt.trim());
    setQuickPrompt('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased select-none">
      {/* Platform Header */}
      <header className="sticky top-0 z-30 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            onClick={onOpenLanding}
            className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black shadow-sm cursor-pointer hover:bg-emerald-500/25 transition"
            title="الصفحة التعريفية لأستريا"
          >
            <div className="w-3.5 h-3.5 rotate-45 border-2 border-emerald-400 flex items-center justify-center">
              <div className="w-1 h-1 bg-emerald-400 rounded-xs"></div>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-base text-white tracking-tight flex items-center gap-2">
              <span>لوحة تحكم أستريا</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono hidden sm:inline-block">
                v2.4 Pro
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onOpenLanding}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition text-xs font-semibold"
          >
            <Home className="w-3.5 h-3.5" />
            <span>عن المنصة</span>
          </button>

          {/* User Profile / Auth Button */}
          {currentUser ? (
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs">
              <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px]">
                {currentUser.name.charAt(0)}
              </div>
              <span className="text-slate-200 font-semibold max-w-[100px] truncate">
                {currentUser.name}
              </span>
              <button
                onClick={onSignOut}
                title="تسجيل الخروج"
                className="text-slate-500 hover:text-rose-400 transition ml-1"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onOpenAuth('signin')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 font-semibold transition"
            >
              <LogIn className="w-3.5 h-3.5 text-emerald-400" />
              <span>تسجيل الدخول</span>
            </button>
          )}

          <button
            onClick={() => onOpenNewProjectModal()}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg shadow-emerald-500/15"
          >
            <Plus className="w-4 h-4" />
            <span>اعمل مشروع جديد</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-8">
        {/* Welcome Hero / Quick AI Creator Input */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/20 border border-slate-800/90 rounded-3xl p-6 sm:p-8 relative overflow-hidden space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  مساحة المطورين الذكية
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {projects.length} مشاريع نشطة
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                عايز تبني إيه النهاردة في أستريا؟
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenNewProjectModal('website')}
                className="px-3 py-1.5 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 transition"
              >
                🌐 موقع إلكتروني
              </button>
              <button
                onClick={() => onOpenNewProjectModal('webapp')}
                className="px-3 py-1.5 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 transition"
              >
                📊 تطبيق SaaS
              </button>
              <button
                onClick={() => onOpenNewProjectModal('game')}
                className="px-3 py-1.5 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 transition"
              >
                🎮 لعبة 2D
              </button>
            </div>
          </div>

          {/* Direct Quick Prompt Box */}
          <form onSubmit={handleQuickSubmit} className="relative flex items-center">
            <input
              type="text"
              value={quickPrompt}
              onChange={(e) => setQuickPrompt(e.target.value)}
              placeholder="اكتب فكرتك بالعامية المصرية (مثال: اعمل SaaS Dashboard لمتابعة إحصائيات المشتركين برسوم بيانية...)"
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pr-4 pl-32 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition shadow-inner"
            />
            <button
              type="submit"
              className="absolute left-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition flex items-center gap-1.5 shadow-md shadow-emerald-500/20"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>توليد سريع ⚡</span>
            </button>
          </form>
        </section>

        {/* Projects Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-white">مشاريعي ({filteredProjects.length})</h3>
              <p className="text-xs text-slate-400">مشاريعك محفوظة محلياً بالكامل وجاهزة للتعديل والتصدير</p>
            </div>

            {/* Search & Project Type Filters (All 6 Types) */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute right-3 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="بحث في المشاريع..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-xl pr-8 pl-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 w-44 sm:w-56"
                />
              </div>

              <div className="flex flex-wrap gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
                {[
                  { id: 'all', label: 'الكل' },
                  { id: 'website', label: 'مواقع' },
                  { id: 'webapp', label: 'تطبيقات ويب' },
                  { id: 'mobile', label: 'موبايل' },
                  { id: 'game', label: 'ألعاب' },
                  { id: 'ai_app', label: 'تطبيقات AI' },
                  { id: 'blank', label: 'فارغة' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTypeFilter(item.id)}
                    className={`px-2.5 py-1 rounded-lg transition text-[11px] ${
                      typeFilter === item.id
                        ? 'bg-slate-800 text-emerald-400 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Project Cards Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.map((proj) => {
                const badge = getTypeBadge(proj.type);
                const BadgeIcon = badge.icon;

                return (
                  <div
                    key={proj.id}
                    className="bg-slate-900 border border-slate-800/90 hover:border-slate-700/80 rounded-2xl p-5 flex flex-col justify-between transition group shadow-sm hover:shadow-xl"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${badge.color}`}
                        >
                          <BadgeIcon className="w-3.5 h-3.5" />
                          <span>{badge.label}</span>
                        </span>

                        <span className="text-[10px] text-slate-500 font-mono">
                          {proj.files.length} ملفات
                        </span>
                      </div>

                      <div>
                        <h4
                          onClick={() => onOpenProject(proj.id)}
                          className="font-bold text-white text-base group-hover:text-emerald-400 cursor-pointer transition line-clamp-1"
                        >
                          {proj.name}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                          {proj.description || 'مشروع تم إنشاؤه عبر منصة أستريا'}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <div className="text-[11px] text-slate-500 font-mono">
                        {new Date(proj.updatedAt).toLocaleDateString('ar-EG')}
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onDuplicateProject(proj)}
                          title="عمل نسخة من المشروع"
                          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => exportProjectAsZip(proj)}
                          title="تنزيل كملف ZIP"
                          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            if (
                              confirm(
                                `متأكد إنك عايز تمسح المشروع "${proj.name}"؟ مش هتقدر ترجعه إلا لو في نسخة محفوظة.`
                              )
                            ) {
                              onDeleteProject(proj.id);
                            }
                          }}
                          title="حذف المشروع"
                          className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onOpenProject(proj.id)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 font-bold rounded-lg transition mr-1"
                        >
                          <span>فتح الاستوديو</span>
                          <ArrowUpRight className="w-3.5 h-3.5 -scale-x-100" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 mx-auto flex items-center justify-center text-xl">
                📂
              </div>
              <div>
                <h4 className="font-bold text-white text-base">لا توجد مشاريع مطابقة</h4>
                <p className="text-xs text-slate-400 mt-1">
                  ابدأ مشروع جديد بطلب ذكي أو اختر من القوالب الجاهزة أدناه.
                </p>
              </div>
              <button
                onClick={() => onOpenNewProjectModal()}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition"
              >
                اعمل مشروع جديد
              </button>
            </div>
          )}
        </section>

        {/* Starter Templates Showcase */}
        <section className="space-y-4 pt-6 border-t border-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">قوالب بداية جاهزة</h3>
              <p className="text-xs text-slate-400">انطلق بسرعة باستخدام نماذج برمجية كاملة</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STARTER_TEMPLATES.map((t) => (
              <div
                key={t.id}
                onClick={() => onCreateFromTemplate(t)}
                className="p-4 bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl cursor-pointer transition space-y-3 group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                    {t.badge}
                  </span>
                  <h5 className="font-bold text-xs text-slate-200 group-hover:text-emerald-400 transition">
                    {t.title}
                  </h5>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{t.description}</p>
                </div>
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-emerald-400 font-semibold">
                  <span>فتح القالب فوراً</span>
                  <ArrowUpRight className="w-3.5 h-3.5 -scale-x-100" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-600">
        <p>منصة أستريا (Astréa) — استوديو البرمجة والتوليد الذكي بالعامية المصرية.</p>
      </footer>
    </div>
  );
};
