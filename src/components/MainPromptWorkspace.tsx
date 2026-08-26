import React, { useState } from 'react';
import { Project, ProjectFile } from '../types';
import {
  generateArchetypeWebsite,
  sanitizeAndRepairCode,
  GenerationStep,
} from '../utils/aiWebsiteEngine';
import {
  Sparkles,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Layout,
  ShoppingBag,
  Utensils,
  Briefcase,
  Building,
  GraduationCap,
  BookOpen,
  Zap,
  Stethoscope,
} from 'lucide-react';

interface MainPromptWorkspaceProps {
  onWebsiteGenerated: (project: Project) => void;
  onOpenProjects: () => void;
  onOpenSettings: () => void;
  projectsCount: number;
}

export const MainPromptWorkspace: React.FC<MainPromptWorkspaceProps> = ({
  onWebsiteGenerated,
  onOpenProjects,
  onOpenSettings,
  projectsCount,
}) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);

  const steps: GenerationStep[] = [
    { step: 1, title: 'بنفهم فكرتك وطلبك...', detail: 'تحليل النشاط، الهوية، ونوع الجمهور المستهدف', status: 'pending' },
    { step: 2, title: 'بنحدد الصفحات والتصميم...', detail: 'اختيار الباليتة الفاخرة، الخطوط، وتوزيع الأقسام', status: 'pending' },
    { step: 3, title: 'بنبني المكونات التفاعلية...', detail: 'كتابة الـ HTML والـ CSS وبرمجة الجافاسكريبت التفاعلية', status: 'pending' },
    { step: 4, title: 'فحص الكود والمعاينة الفورية...', detail: 'مراجعة سلامة الكود، التوافق مع الموبايل، والتشغيل الفوري', status: 'pending' },
  ];

  const starterPrompts = [
    {
      label: 'متجر أزياء وبراند فاخر',
      prompt: 'اعملّي متجر أزياء فاخر مع لوك بوك للمجموعات وسلة مشتريات واختيار المقاسات وتأكيد الطلب VIP.',
      icon: ShoppingBag,
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    },
    {
      label: 'مطعم وحجز طاولات أونلاين',
      prompt: 'اعمل موقع لمطعم راقي فيه حجز طاولات فوري، منيو مصنف بالأطباق، وعروض الشيف مع إمكانية الطلب.',
      icon: Utensils,
      color: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
    },
    {
      label: 'بورتفوليو مصمم ومطور ويب',
      prompt: 'اعمل بورتفوليو أنيق لمصمم ومطور واجهات مع معرض مشاريع تفاعلي وفلترة ونموذج تواصل سريع.',
      icon: Briefcase,
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    },
    {
      label: 'شركة تسويق وتطوير عقاري',
      prompt: 'اعمل موقع لشركة عقارات فاخرة مع فلترة الأسعار والمناطق، حاسبة تمويل، وحجز موعد معاينة.',
      icon: Building,
      color: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    },
    {
      label: 'موقع حجز عيادة ودكتور',
      prompt: 'اعمل موقع لعيادة طبية متكاملة مع اختيار التخصص، حجز موعد كشف أونلاين، وآراء المرضى.',
      icon: Stethoscope,
      color: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    },
    {
      label: 'لوحة تحكم مدرسة أو أكاديمية',
      prompt: 'اعمل لوحة تحكم ذكية لإدارة الطلاب والمقررات مع كروت إحصائيات وجداول حضور ودرجات.',
      icon: GraduationCap,
      color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    },
    {
      label: 'مكتبة وروايات أونلاين',
      prompt: 'اعمل متجر كتب وروايات مع معاينة مقتطفات الفصول، تقييمات القراء، وسلة قراءة تفاعلية.',
      icon: BookOpen,
      color: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10',
    },
    {
      label: 'صفحة هبوط SaaS لبرنامج تقني',
      prompt: 'اعمل صفحة هبوط مودرن لبرنامج سحابي مع حاسبة باقات تفاعلية، استعراض المزايا، ونموذج اشتراك.',
      icon: Zap,
      color: 'text-teal-400 border-teal-500/30 bg-teal-500/10',
    },
  ];

  const handleGenerate = async (customPrompt?: string) => {
    const text = (customPrompt || prompt).trim();
    if (!text || isGenerating) return;

    setIsGenerating(true);
    setErrorMessage(null);
    setActiveStepIndex(0);

    const stepTimer1 = setTimeout(() => setActiveStepIndex(1), 600);
    const stepTimer2 = setTimeout(() => setActiveStepIndex(2), 1400);
    const stepTimer3 = setTimeout(() => setActiveStepIndex(3), 2200);

    try {
      // 1. Attempt Gemini Server API Generation
      const response = await fetch('/api/ai/generate-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          type: 'website',
        }),
      });

      let projectData: any = null;

      if (response.ok) {
        const json = await response.json();
        if (json.files && Array.isArray(json.files) && json.files.length > 0) {
          projectData = json;
        }
      }

      // 2. If API is in high demand or key not set, smoothly generate via Archetype Engine
      if (!projectData || !projectData.files) {
        const archetype = generateArchetypeWebsite(text);
        projectData = {
          name: archetype.name,
          description: archetype.description,
          type: 'website',
          files: archetype.files,
        };
      }

      // 3. Sanitize and auto-repair generated code
      const htmlFile = projectData.files.find((f: any) => f.path.endsWith('.html') || f.name === 'index.html');
      const cssFile = projectData.files.find((f: any) => f.path.endsWith('.css'));
      const jsFile = projectData.files.find((f: any) => f.path.endsWith('.js'));

      const sanitized = sanitizeAndRepairCode(
        htmlFile?.content || '',
        cssFile?.content || '',
        jsFile?.content || ''
      );

      const finalFiles: ProjectFile[] = [
        {
          id: 'f_index_' + Date.now(),
          path: 'index.html',
          name: 'index.html',
          type: 'html',
          isEntry: true,
          content: sanitized.html,
        },
        {
          id: 'f_css_' + Date.now(),
          path: 'styles.css',
          name: 'styles.css',
          type: 'css',
          content: sanitized.css,
        },
        {
          id: 'f_js_' + Date.now(),
          path: 'app.js',
          name: 'app.js',
          type: 'javascript',
          content: sanitized.js,
        },
      ];

      const newProject: Project = {
        id: 'proj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        name: projectData.name || 'موقع ذكي جديد',
        description: projectData.description || text,
        type: 'website',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        status: 'draft',
        files: finalFiles,
        assets: [],
        database: [],
        settings: {
          title: projectData.name || 'موقع ذكي',
          description: projectData.description || text,
          direction: /[A-Za-z]{4,}/.test(text) && !/[\u0600-\u06FF]/.test(text) ? 'ltr' : 'rtl',
          primaryColor: '#10b981',
          fontFamily: 'Cairo',
          viewportMeta: 'width=device-width, initial-scale=1.0',
          pwaEnabled: true,
        },
        versionHistory: [
          {
            id: 'v_init_' + Date.now(),
            timestamp: Date.now(),
            label: 'الإنشاء المبدئي بالذكاء الاصطناعي',
            files: JSON.parse(JSON.stringify(finalFiles)),
            summary: `تم إنشاء الموقع من الطلب: "${text}"`,
          },
        ],
      };

      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(stepTimer3);

      setTimeout(() => {
        setIsGenerating(false);
        onWebsiteGenerated(newProject);
      }, 350);
    } catch (err: any) {
      console.error('Generation failure:', err);
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(stepTimer3);

      // Graceful fallback to guarantee smooth experience
      try {
        const fallback = generateArchetypeWebsite(text);
        const newProject: Project = {
          id: 'proj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
          name: fallback.name,
          description: fallback.description,
          type: 'website',
          createdAt: Date.now(),
          updatedAt: Date.now(),
          status: 'draft',
          files: fallback.files,
          assets: [],
          database: [],
          settings: {
            title: fallback.name,
            description: fallback.description,
            direction: /[A-Za-z]{4,}/.test(text) && !/[\u0600-\u06FF]/.test(text) ? 'ltr' : 'rtl',
            primaryColor: '#10b981',
            fontFamily: 'Cairo',
            viewportMeta: 'width=device-width, initial-scale=1.0',
            pwaEnabled: true,
          },
          versionHistory: [
            {
              id: 'v_init_' + Date.now(),
              timestamp: Date.now(),
              label: 'الإنشاء المبدئي بالذكاء الاصطناعي',
              files: JSON.parse(JSON.stringify(fallback.files)),
              summary: `تم بناء الموقع من الطلب: "${text}"`,
            },
          ],
        };
        setIsGenerating(false);
        onWebsiteGenerated(newProject);
      } catch (fallbackErr) {
        setIsGenerating(false);
        setErrorMessage('حصلت مشكلة صغيرة وإحنا بنبنّي الموقع. بجرب أصلحها دلوقتي...');
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || !e.shiftKey)) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-emerald-500 selection:text-black">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black shadow-lg shadow-emerald-500/10">
            <div className="w-3.5 h-3.5 rotate-45 border-2 border-emerald-400 flex items-center justify-center">
              <div className="w-1 h-1 bg-emerald-400 rounded-xs"></div>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-base text-white tracking-tight flex items-center gap-2">
              <span>أستريا</span>
              <span className="text-xs text-slate-400 font-normal">Astréa</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                L'Atelier AI
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenProjects}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition flex items-center gap-2"
          >
            <Layout className="w-3.5 h-3.5 text-emerald-400" />
            <span>المشاريع ({projectsCount})</span>
          </button>

          <button
            onClick={onOpenSettings}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition"
          >
            إعدادات المنصة
          </button>
        </div>
      </header>

      {/* Main Hero & Large Prompt Workspace */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-8 flex flex-col justify-center space-y-8">
        <div className="text-center space-y-3 pt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide">
            <Zap className="w-3.5 h-3.5" />
            <span>محرك الذكاء الاصطناعي الفوري لبناء المواقع</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            ابني أي موقع تتخيله في ثواني بالذكاء الاصطناعي.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">
            اكتب فكرتك بالعامية المصرية أو أي لغة تحبها... وأستريا هتبنيلك موقع كامل، متجاوب، وشغال 100% بكود نظيف وتصميم فاخر بدون أي قالب مكرر.
          </p>
        </div>

        {/* Large Prompt Input Container */}
        <div className="bg-slate-900/90 border border-slate-800/90 rounded-3xl p-4 sm:p-6 space-y-4 shadow-2xl shadow-emerald-950/20 relative">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isGenerating}
              rows={4}
              placeholder="اكتب فكرتك هنا... (مثلاً: 'اعملّي ويب سايت شيك لمحل هدوم فيه لوك بوك وسلة مشتريات' أو 'اعمل موقع لمطعم فاخر بحجز طاولات ومنيو تفاعلي')"
              className="w-full bg-slate-950 border border-slate-800/90 rounded-2xl p-4 text-sm sm:text-base text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition resize-none leading-relaxed shadow-inner"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[10px]">Enter</span>
              <span>أو</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[10px]">Ctrl + Enter</span>
              <span>لبدء البناء الفوري</span>
            </div>

            <button
              onClick={() => handleGenerate()}
              disabled={isGenerating || !prompt.trim()}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold rounded-2xl text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>الموقع بيتبني...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>اعمل الموقع</span>
                  <ArrowLeft className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Generation Progress Steps */}
        {isGenerating && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                <span>محرك أستريا شغال على موقعك دلوقتي</span>
              </div>
              <span className="text-emerald-400 font-mono">الخطوة {Math.min(activeStepIndex + 1, 4)} من 4</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {steps.map((s, idx) => {
                const isDone = activeStepIndex > idx;
                const isCurrent = activeStepIndex === idx;

                return (
                  <div
                    key={s.step}
                    className={`p-3.5 rounded-xl border text-xs space-y-1.5 transition ${
                      isDone
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                        : isCurrent
                        ? 'bg-slate-800/90 border-emerald-400 text-white animate-pulse shadow-md shadow-emerald-500/10'
                        : 'bg-slate-950/40 border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <span className="w-4 h-4 rounded-full bg-slate-800 text-center leading-4 text-[10px]">{s.step}</span>
                      )}
                      <span>{s.title}</span>
                    </div>
                    <p className="text-[11px] opacity-80 line-clamp-2">{s.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Error Handling Alert with Retry */}
        {errorMessage && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 flex items-center justify-between gap-4 text-xs text-rose-300">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <div>
                <p className="font-bold text-white">حصل خطأ بسيط أثناء البناء</p>
                <p className="text-rose-300 mt-0.5">{errorMessage}</p>
              </div>
            </div>
            <button
              onClick={() => handleGenerate()}
              className="px-4 py-2 bg-rose-500 hover:bg-rose-400 text-white font-bold rounded-xl transition flex items-center gap-1.5 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>جرب تاني</span>
            </button>
          </div>
        )}

        {/* Quick Inspiration Prompts */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-semibold text-slate-400">
            <span>أو جرب فكرة من الأفكار الجاهزة دي:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {starterPrompts.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setPrompt(item.prompt);
                    handleGenerate(item.prompt);
                  }}
                  disabled={isGenerating}
                  className="p-3.5 bg-slate-900/60 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 rounded-2xl text-right transition space-y-2 group disabled:opacity-50"
                >
                  <div className="flex items-center justify-between">
                    <span className={`p-1.5 rounded-lg border text-xs ${item.color}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <ArrowLeft className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition" />
                  </div>
                  <h4 className="text-xs font-bold text-white group-hover:text-emerald-400 transition">
                    {item.label}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-light">
                    {item.prompt}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        <p>منصة أستريا (Astréa) — بناء وتعديل المواقع التفاعلية الذكية بالعامية المصرية.</p>
      </footer>
    </div>
  );
};
