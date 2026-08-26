import React from 'react';
import { Project, VersionSnapshot } from '../types';
import { History, RotateCcw, Plus, Calendar, FileCode, X } from 'lucide-react';

interface VersionHistoryModalProps {
  project: Project;
  onClose: () => void;
  onRestoreVersion: (snapshot: VersionSnapshot) => void;
  onCreateSnapshot: (label: string) => void;
}

export const VersionHistoryModal: React.FC<VersionHistoryModalProps> = ({
  project,
  onClose,
  onRestoreVersion,
  onCreateSnapshot,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
              <History className="w-4 h-4" />
              <span>سجل النسخ المحفوظة والتراجع</span>
            </div>
            <p className="text-xs text-slate-400">
              استرجع أي نسخة سابقة من مشروعك بضغطة زر واحدة.
            </p>
          </div>

          <button
            onClick={() => {
              const label = prompt('اكتب اسم أو وصف لهذه النسخة المحفوظة:');
              if (label) onCreateSnapshot(label);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>حفظ نسخة الآن</span>
          </button>
        </div>

        {/* Snapshots List */}
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {project.versionHistory && project.versionHistory.length > 0 ? (
            project.versionHistory
              .slice()
              .reverse()
              .map((v, i) => (
                <div
                  key={v.id}
                  className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl flex items-center justify-between hover:border-slate-700 transition"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-100">{v.label}</span>
                      {i === 0 && (
                        <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-md font-semibold border border-emerald-500/30">
                          النسخة الحالية
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(v.timestamp).toLocaleString('ar-EG')}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileCode className="w-3 h-3" />
                        {v.files.length} ملفات
                      </span>
                    </div>
                  </div>

                  {i !== 0 && (
                    <button
                      onClick={() => {
                        if (
                          confirm(
                            `متأكد إنك عايز ترجع للنسخة "${v.label}"؟ هيتم استرجاع جميع الملفات كما كانت.`
                          )
                        ) {
                          onRestoreVersion(v);
                          onClose();
                        }
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 text-xs font-semibold rounded-xl transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>استرجاع</span>
                    </button>
                  )}
                </div>
              ))
          ) : (
            <div className="text-center py-10 text-slate-500 text-xs">
              لا توجد نسخ محفوظة بعد. يتم الحفظ تلقائياً مع كل تعديل كبير.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
