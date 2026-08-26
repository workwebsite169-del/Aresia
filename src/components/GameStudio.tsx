import React, { useState } from 'react';
import { Project } from '../types';
import { Gamepad2, Play, Pause, RotateCcw, Zap, Sparkles, Volume2 } from 'lucide-react';

interface GameStudioProps {
  project: Project;
  onRefreshGame: () => void;
}

export const GameStudio: React.FC<GameStudioProps> = ({
  project,
  onRefreshGame,
}) => {
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 text-slate-100 p-6 overflow-y-auto space-y-6">
      <div className="max-w-4xl mx-auto w-full space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
              <Gamepad2 className="w-5 h-5" />
              <span>استوديو تطوير الألعاب (Astréa Game Engine)</span>
            </div>
            <p className="text-xs text-slate-400">
              أدوات تفاعلية لمعاينة أداء اللعبة وسرعة الفريمات ومحاكاة أزرار التحكم باللمس.
            </p>
          </div>

          <button
            onClick={onRefreshGame}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة تشغيل اللعبة</span>
          </button>
        </div>

        {/* Engine Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
            <span className="text-xs font-semibold text-slate-400">معدل الإطارات (FPS)</span>
            <div className="text-2xl font-black text-emerald-400">60 FPS</div>
            <p className="text-[11px] text-slate-500">معدل سلس بدون تقطيع (HTML5 Canvas 2D)</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
            <span className="text-xs font-semibold text-slate-400">دعم اللمس والموبايل</span>
            <div className="text-2xl font-black text-cyan-400">نشط 100%</div>
            <p className="text-[11px] text-slate-500">Touch & Pointer Events مدمجة تلقائياً</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
            <span className="text-xs font-semibold text-slate-400">المؤثرات الصوتية</span>
            <div className="flex items-center justify-between mt-1">
              <span className="text-base font-bold text-slate-200">
                {soundEnabled ? 'مفعلة' : 'مكتومة'}
              </span>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-xl border transition ${
                  soundEnabled
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Game Tips */}
        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-2 text-xs">
          <h4 className="font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>نصائح أستريا لتطوير ألعاب سريعة وخفيفة:</span>
          </h4>
          <ul className="list-disc list-inside text-slate-400 space-y-1 leading-relaxed">
            <li>استخدم دالة <code className="text-emerald-400 font-mono">requestAnimationFrame</code> دائماً لدورة اللعبة 60fps.</li>
            <li>تجنب إنشاء كائنات جديدة داخل دالة <code className="text-emerald-400 font-mono">draw()</code> للحفاظ على ذاكرة الهاتف وسرعة البطارية.</li>
            <li>اطلب من مساعد أستريا الذكي إضافة مراحل جديدة، أعداء إضافيين، أو أسلحة بكلماتك البسيطة.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
