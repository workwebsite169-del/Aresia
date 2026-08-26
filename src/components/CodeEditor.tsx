import React, { useState } from 'react';
import { Project, ProjectFile } from '../types';
import {
  FileCode,
  Plus,
  Trash2,
  File,
  Code2,
  Copy,
  Check,
  Search,
  FolderTree,
} from 'lucide-react';

interface CodeEditorProps {
  project: Project;
  selectedFile: ProjectFile;
  onSelectFile: (file: ProjectFile) => void;
  onUpdateFileContent: (fileId: string, content: string) => void;
  onCreateFile: (name: string, type: ProjectFile['type']) => void;
  onDeleteFile: (fileId: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  project,
  selectedFile,
  onSelectFile,
  onUpdateFileContent,
  onCreateFile,
  onDeleteFile,
}) => {
  const [newFileName, setNewFileName] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredFiles = project.files.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'html':
        return <span className="text-orange-400 font-bold text-xs">HTML</span>;
      case 'css':
        return <span className="text-cyan-400 font-bold text-xs">CSS</span>;
      case 'javascript':
      case 'typescript':
        return <span className="text-yellow-400 font-bold text-xs">JS</span>;
      case 'json':
        return <span className="text-emerald-400 font-bold text-xs">JSON</span>;
      default:
        return <File className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="flex h-full bg-slate-950 text-slate-200 border-l border-slate-800/80 overflow-hidden">
      {/* File Tree Sidebar */}
      <div className="w-56 bg-slate-900/80 border-r border-slate-800/80 flex flex-col shrink-0">
        <div className="p-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
            <FolderTree className="w-4 h-4 text-emerald-400" />
            <span>ملفات المشروع</span>
          </div>
          <button
            onClick={() => setShowNewModal(true)}
            title="إضافة ملف جديد"
            className="p-1 rounded-lg bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* File Search */}
        <div className="p-2 border-b border-slate-800/60">
          <div className="relative">
            <Search className="w-3 h-3 absolute right-2.5 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="بحث في الملفات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pr-7 pl-2 py-1.5 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Files List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredFiles.map((file) => (
            <div
              key={file.id}
              onClick={() => onSelectFile(file)}
              className={`group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition ${
                selectedFile.id === file.id
                  ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700/60'
                  : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 truncate ltr text-left">
                {getFileIcon(file.type)}
                <span className="font-mono text-[11px] truncate">{file.name}</span>
              </div>
              {project.files.length > 1 && !file.isEntry && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm(`متأكد إنك عايز تحذف الملف "${file.name}"؟`)) {
                      onDeleteFile(file.id);
                    }
                  }}
                  title="حذف الملف"
                  className="opacity-0 group-hover:opacity-100 p-1 text-rose-400 hover:text-rose-300 transition"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Code Area (Strictly LTR for code) */}
      <div className="flex-1 flex flex-col bg-slate-950 min-w-0">
        {/* Editor Tab Header */}
        <div className="h-10 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300 ltr">
            <FileCode className="w-4 h-4 text-emerald-400" />
            <span>{selectedFile.path}</span>
            {selectedFile.isEntry && (
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20">
                Entry
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'تم النسخ' : 'نسخ الكود'}</span>
            </button>
          </div>
        </div>

        {/* Textarea Code Editor */}
        <div className="flex-1 relative overflow-hidden flex">
          {/* Simple Line Numbers */}
          <div className="w-12 bg-slate-950 border-r border-slate-800/80 p-3 select-none font-mono text-[11px] text-slate-600 text-right leading-6 overflow-hidden">
            {Array.from({ length: Math.max(selectedFile.content.split('\n').length, 30) }).map(
              (_, i) => (
                <div key={i}>{i + 1}</div>
              )
            )}
          </div>

          {/* Actual Code Area */}
          <textarea
            dir="ltr"
            spellCheck={false}
            value={selectedFile.content}
            onChange={(e) => onUpdateFileContent(selectedFile.id, e.target.value)}
            className="flex-1 p-3 bg-slate-950 text-slate-100 font-mono text-xs leading-6 resize-none focus:outline-none focus:ring-0 selection:bg-emerald-500/30 selection:text-white"
          />
        </div>
      </div>

      {/* New File Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-2xl">
            <h3 className="font-bold text-white text-sm">إضافة ملف جديد للمشروع</h3>
            <div>
              <label className="text-xs text-slate-400 block mb-1">اسم الملف مع الامتداد</label>
              <input
                type="text"
                placeholder="مثال: components/card.html أو utils.js"
                value={newFileName}
                dir="ltr"
                onChange={(e) => setNewFileName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setShowNewModal(false);
                  setNewFileName('');
                }}
                className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white"
              >
                إلغاء
              </button>
              <button
                onClick={() => {
                  if (newFileName.trim()) {
                    const ext = newFileName.split('.').pop() || 'html';
                    onCreateFile(
                      newFileName.trim(),
                      ext === 'css' ? 'css' : ext === 'js' ? 'javascript' : 'html'
                    );
                    setShowNewModal(false);
                    setNewFileName('');
                  }
                }}
                className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition"
              >
                إنشاء الملف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
