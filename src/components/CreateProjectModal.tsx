import React, { useState } from 'react';
import { ProjectType, Project } from '../types';
import { STARTER_TEMPLATES } from '../data/templates';
import { createNewProject, createProjectFromTemplate } from '../utils/storage';
import {
  Sparkles,
  Layout,
  Globe,
  Smartphone,
  Gamepad2,
  Cpu,
  FileCode,
  Loader2,
  Wand2,
  X,
  ArrowRight,
} from 'lucide-react';

interface CreateProjectModalProps {
  onClose: () => void;
  onProjectCreated: (project: Project) => void;
  initialType?: ProjectType;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({
  onClose,
  onProjectCreated,
  initialType = 'website',
}) => {
  const [activeTab, setActiveTab] = useState<'prompt' | 'templates' | 'blank'>('prompt');
  const [promptText, setPromptText] = useState('');
  const [selectedType, setSelectedType] = useState<ProjectType>(initialType);
  const [isGenerating, setIsGenerating] = useState(false);

  // Example starter ideas
  const examplePrompts = [
    'اعمل SaaS Dashboard لإدارة المشتركين والإحصائيات ورسوم بيانية تفاعلية',
    'اعمل أداة ذكاء اصطناعي لتلخيص المقالات وكتابة المحتوى التسويقي',
    'اعمل لعبة صائد النجوم 2D سريعة بالكانفاس واللمس والأصوات',
    'اعمل تطبيق لطلب وتوصيل الوجبات بشاشات موبايل تفاعلية',
    'اعمل موقع بورتفوليو احترافي لمصمم ومطور واجهات تفاعلية',
    'اعمل منصة لحجز وإدارة المواعيد والخدمات للشركات',
  ];

  const handleGenerateFromPrompt = async () => {
    if (!promptText.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText.trim(),
          type: selectedType,
        }),
      });

      const data = await res.json();

      const newProj = createNewProject(
        data.name || promptText.slice(0, 24),
        data.description || promptText,
        selectedType,
        data.files && data.files.length > 0
          ? data.files.map((f: any, i: number) => ({
              ...f,
              id: 'f_gen_' + i + '_' + Date.now(),
            }))
          : undefined
      );

      onProjectCreated(newProj);
      onClose();
    } catch (err) {
      console.error('Project Generation Failed:', err);
      // Fallback local project
      const fallback = createNewProject(promptText.slice(0, 20), promptText, selectedType);
      onProjectCreated(fallback);
      onClose();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateFromTemplate = (t: (typeof STARTER_TEMPLATES)[0]) => {
    const proj = createProjectFromTemplate(t);
    onProjectCreated(proj);
    onClose();
  };

  const handleCreateBlank = () => {
    const blank = createNewProject('مشروع جديد', 'مشروع فارغ تم إنشاؤه في أستريا', selectedType);
    onProjectCreated(blank);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 select-text">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
            <Sparkles className="w-4 h-4" />
            <span>إنشاء مشروع جديد في أستريا</span>
          </div>
          <p className="text-xs text-slate-400">
            ابدأ من فكرتك بالذكاء الاصطناعي، أو اختر قالباً جاهزاً ومكتمل الكود، أو ابدأ من الصفر.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-950 border border-slate-800 p-1 rounded-2xl gap-1 text-xs">
          <button
            onClick={() => setActiveTab('prompt')}
            className={`flex-1 py-2 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
              activeTab === 'prompt'
                ? 'bg-slate-800 text-emerald-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>توليد بالذكاء الاصطناعي</span>
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`flex-1 py-2 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
              activeTab === 'templates'
                ? 'bg-slate-800 text-emerald-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layout className="w-3.5 h-3.5" />
            <span>القوالب الجاهزة</span>
          </button>
          <button
            onClick={() => setActiveTab('blank')}
            className={`flex-1 py-2 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
              activeTab === 'blank'
                ? 'bg-slate-800 text-emerald-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>مشروع فارغ</span>
          </button>
        </div>

        {/* Type Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">نوع المشروع</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
            {[
              { id: 'website', name: 'موقع إلكتروني', icon: Globe },
              { id: 'webapp', name: 'تطبيق ويب SaaS', icon: Layout },
              { id: 'mobile', name: 'تطبيق موبايل', icon: Smartphone },
              { id: 'game', name: 'لعبة متصفح 2D', icon: Gamepad2 },
              { id: 'ai_app', name: 'تطبيق AI ذكي', icon: Cpu },
              { id: 'blank', name: 'مشروع فارغ', icon: FileCode },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id as ProjectType)}
                  className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition ${
                    selectedType === t.id
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400 font-bold'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-[11px] text-center leading-tight">{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: AI Prompt Generator */}
        {activeTab === 'prompt' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">
                اوصف فكرتك بالعامية المصرية بكل بساطة:
              </label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="مثال: اعمل موقع فخم لمطعم يقدم أكلات إيطالية مع قائمة طعام وسلة طلبات وحجز طاولات..."
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none leading-relaxed"
              />
            </div>

            {/* Example Prompts */}
            <div className="space-y-2">
              <div className="text-[11px] text-slate-400 font-semibold">أفكار مقترحة للبدء السريع:</div>
              <div className="flex flex-wrap gap-1.5">
                {examplePrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => setPromptText(p)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-emerald-400 transition text-right"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerateFromPrompt}
              disabled={!promptText.trim() || isGenerating}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-500/15 mt-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>أستريا بيولد المشروع والملفات...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>إنشاء وبناء المشروع فوراً 🚀</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Tab 2: Starter Templates */}
        {activeTab === 'templates' && (
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {STARTER_TEMPLATES.map((t) => (
              <div
                key={t.id}
                onClick={() => handleCreateFromTemplate(t)}
                className="p-4 bg-slate-950/80 hover:bg-slate-800/40 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer transition group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-white group-hover:text-emerald-400 transition">
                      {t.title}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {t.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{t.description}</p>
                </div>
                <button className="px-3 py-1.5 bg-slate-800 group-hover:bg-emerald-500 group-hover:text-slate-950 text-slate-200 text-xs font-bold rounded-xl transition shrink-0 mr-2">
                  استخدام القالب
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Blank Project */}
        {activeTab === 'blank' && (
          <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 mx-auto flex items-center justify-center text-xl">
              📝
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">مشروع فارغ تماماً</h4>
              <p className="text-xs text-slate-400 mt-1">
                ابدأ بملفات HTML/CSS/JS نظيفة وتحكم كامل في كل سطر كود.
              </p>
            </div>
            <button
              onClick={handleCreateBlank}
              className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition"
            >
              إنشاء مشروع فارغ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
