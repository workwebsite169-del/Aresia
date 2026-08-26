import React from 'react';
import {
  Sparkles,
  Zap,
  Code2,
  Eye,
  Layers,
  Layout,
  Globe,
  Smartphone,
  Gamepad2,
  Cpu,
  ArrowLeft,
  ShieldCheck,
  Download,
  Terminal,
  Play,
  CheckCircle2,
  FileCode,
} from 'lucide-react';
import { ProjectType } from '../types';

interface PublicEntranceProps {
  onGetStarted: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onQuickStartType: (type: ProjectType) => void;
}

export const PublicEntrance: React.FC<PublicEntranceProps> = ({
  onGetStarted,
  onOpenAuth,
  onQuickStartType,
}) => {
  const projectTypesList: {
    type: ProjectType;
    title: string;
    description: string;
    icon: any;
    tag: string;
  }[] = [
    {
      type: 'website',
      title: 'موقع إلكتروني (Website)',
      description: 'مواقع تفاعلية سريعة بتصميم عصري وأكواد HTML و CSS و JS متوافقة مع كل الشاشات.',
      icon: Globe,
      tag: 'سريع وعصري',
    },
    {
      type: 'webapp',
      title: 'تطبيق ويب (Web App)',
      description: 'منصات سحابية، لوحات تحكم SaaS، وأدوات إدارة بيانات مع دعم التخزين وقواعد البيانات.',
      icon: Layout,
      tag: 'لوحات تحكم و SaaS',
    },
    {
      type: 'mobile',
      title: 'تطبيق موبايل (Mobile App)',
      description: 'واجهات وتطبيقات تفاعلية تحاكي أجهزة الهاتف واللمس مع تجربة PWA قابلة للتثبيت.',
      icon: Smartphone,
      tag: 'تصميم شاشات الهاتف',
    },
    {
      type: 'game',
      title: 'لعبة متصفح (Game)',
      description: 'ألعاب 2D تفاعلية ومحركات فيزياء HTML5 Canvas سريعة بسرعة 60 إطار بالثانية.',
      icon: Gamepad2,
      tag: 'Canvas 60fps',
    },
    {
      type: 'ai_app',
      title: 'تطبيق ذكاء اصطناعي (AI App)',
      description: 'أدوات ذكية متصلة بنماذج التوليد الفوري للمحتوى وتلخيص النصوص ومساعدات الإنتاجية.',
      icon: Cpu,
      tag: 'توليد ذكي فوري',
    },
    {
      type: 'blank',
      title: 'مشروع فارغ (Blank Project)',
      description: 'مساحة عمل نظيفة بالكامل لبناء أفكارك من الصفر بالحرية الكاملة والأكواد الحرة.',
      icon: FileCode,
      tag: 'حرية كاملة',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black shadow-sm">
            <div className="w-4 h-4 rotate-45 border-2 border-emerald-400 flex items-center justify-center">
              <div className="w-1 h-1 bg-emerald-400 rounded-xs"></div>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-tight flex items-center gap-2">
              أستريا <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">Astréa Engine</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-xs font-semibold">
          <button
            onClick={() => onOpenAuth('signin')}
            className="px-3.5 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition"
          >
            تسجيل الدخول
          </button>
          <button
            onClick={() => onOpenAuth('signup')}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition shadow-lg shadow-emerald-500/15 flex items-center gap-1.5"
          >
            <span>إنشاء حساب مجاني</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-16">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>المنصة الذكية لتطوير البرمجيات بالعامية المصرية</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            استوديو إنشاء متكامل لبناء المواقع والتطبيقات والألعاب
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            أستريا هي منصة التطوير السريعة التي تحوّل أفكارك البرمجية إلى مشاريع حقيقية وكود نظيف قابل للتعديل والتصدير والنشر الفوري، مع شات مصري ذكي ومحرر كود ومعاينة حية متزامنة.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>دخول لوحة التحكم والبدء فوراً</span>
            </button>
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-xl text-sm font-semibold transition"
            >
              تسجيل حساب مطور جديد
            </button>
          </div>
        </div>

        {/* Core Capabilities Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">توليد وصياغة ذكية بالعامية</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              شات أستريا الذكي يفهم صياغتك بالعامية المصرية ويقوم بتعديل ملفات الكود مباشرة داخل المشروع مع الحفاظ على التناسق.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">محرر كود ومعاينة حية فورية</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              تحكم كامل في ملفات HTML و CSS و JS مع عرض حي متجاوب على شاشات الموبايل والتابلت والكمبيوتر دون إعادة تحميل.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">تصدير ZIP ونشر بنقرة واحدة</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              حمّل ملفات مشروعك كاملة كملف ZIP أو كود HTML منفرد بدون قيود، أو انشره مباشرة برابط مخصص ومستضاف.
            </p>
          </div>
        </div>

        {/* Project Types Selection Hub */}
        <div className="space-y-6 pt-4">
          <div className="text-center space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white">أنواع المشاريع المتاحة في أستريا</h3>
            <p className="text-xs sm:text-sm text-slate-400">اختر نوع المشروع الذي ترغب في إنشائه لبدء بيئة التطوير المخصصة</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projectTypesList.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.type}
                  onClick={() => onQuickStartType(item.type)}
                  className="bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-5 rounded-2xl transition cursor-pointer group flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 flex items-center justify-center group-hover:border-emerald-500/30 transition">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                        {item.tag}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold pt-2 border-t border-slate-800/80">
                    <span>اعمل مشروع {item.title.split(' ')[0]}</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition group-hover:-translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 px-4 sm:px-8 py-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rotate-45 border border-emerald-400 flex items-center justify-center">
            <div className="w-1 h-1 bg-emerald-400"></div>
          </div>
          <span>منصة أستريا (Astréa) — استوديو التطوير والتوليد الذكي</span>
        </div>
        <div className="flex items-center gap-4">
          <span>دعم اللغة العربية والمصرية</span>
          <span>•</span>
          <span>حفظ محلي فوري</span>
          <span>•</span>
          <span>تصدير كود حقيقي</span>
        </div>
      </footer>
    </div>
  );
};
