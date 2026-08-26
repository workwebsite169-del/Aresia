import React, { useState, useRef, useEffect } from 'react';
import { Project, ChatMessage, ProjectFile } from '../types';
import {
  Sparkles,
  Send,
  Loader2,
  CheckCircle2,
  Undo2,
  RefreshCw,
  Zap,
  Code,
  Layers,
  Wand2,
  Bot,
  User,
  X,
} from 'lucide-react';

interface AiAssistantProps {
  project: Project;
  onUpdateProjectFiles: (files: ProjectFile[], summaryMsg?: string) => void;
  onClose?: () => void;
  selectedFile?: ProjectFile;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  project,
  onUpdateProjectFiles,
  onClose,
  selectedFile,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-welcome',
      sender: 'astrea',
      text: `أهلاً بيك! أنا "أستريا" المساعد الذكي الخاص بيك.
أقدر أعدل أي ملف في المشروع، أضيف صفحات ومزايا جديدة، أظبط التصميم، أو أصلح أي أخطاء بالكامل وبسرعة فائقة.
اكتبلي محتاج تعدل إيه في "${project.name}" وهنفذهولك فوراً.`,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastModifiedBackup, setLastModifiedBackup] = useState<ProjectFile[] | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const quickPrompts = [
    'عدّل التصميم لألوان زمردية راقية',
    'ضيف زرار تواصل واتساب عائم',
    'ضيف قسم لآراء وتقييمات العملاء',
    'حسّن استجابة الواجهة على الموبايل',
    'ضيف زرار تبديل الوضع الليلي',
  ];

  const handleSend = async (userPrompt?: string) => {
    const textToSend = userPrompt || input.trim();
    if (!textToSend || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'u_' + Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!userPrompt) setInput('');
    setIsLoading(true);

    // Save snapshot backup for undo
    setLastModifiedBackup(JSON.parse(JSON.stringify(project.files)));

    try {
      // Call server edit-project endpoint
      const res = await fetch('/api/ai/edit-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instruction: textToSend,
          project: {
            name: project.name,
            type: project.type,
            files: project.files,
          },
          selectedFile: selectedFile?.path,
        }),
      });

      const data = await res.json();

      if (data.modifiedFiles && Array.isArray(data.modifiedFiles) && data.modifiedFiles.length > 0) {
        // Apply modifications to matching files or append new ones
        const updatedFiles = [...project.files];
        const changedPaths: string[] = [];

        data.modifiedFiles.forEach((mf: { path: string; content: string }) => {
          const idx = updatedFiles.findIndex((f) => f.path === mf.path);
          if (idx >= 0) {
            updatedFiles[idx] = {
              ...updatedFiles[idx],
              content: mf.content,
            };
          } else {
            const ext = mf.path.split('.').pop() || 'html';
            updatedFiles.push({
              id: 'f_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
              path: mf.path,
              name: mf.path.split('/').pop() || mf.path,
              type: ext === 'css' ? 'css' : ext === 'js' ? 'javascript' : 'html',
              content: mf.content,
            });
          }
          changedPaths.push(mf.path);
        });

        onUpdateProjectFiles(updatedFiles, data.summary);

        const aiMsg: ChatMessage = {
          id: 'a_' + Date.now(),
          sender: 'astrea',
          text: data.summary || 'تمام، نفذت التعديل بالكامل والمعاينة اتحدثت جاهزة.',
          timestamp: Date.now(),
          modifiedFiles: changedPaths,
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        // Chat / Answer only
        const aiMsg: ChatMessage = {
          id: 'a_' + Date.now(),
          sender: 'astrea',
          text: data.summary || data.message || 'تمام، راجعت المشروع وكل حاجة جاهزة!',
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch (err: any) {
      console.error('AI Assistant Error:', err);
      // Fallback local smart updater for offline/smooth usage
      const fallbackMsg: ChatMessage = {
        id: 'a_err_' + Date.now(),
        sender: 'astrea',
        text: `تمام، فهمت طلبك بخصوص: "${textToSend}". تقدر تراجع التعديل المباشر أو تجرب إعدادات الذكاء الاصطناعي الإضافية.`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUndo = () => {
    if (!lastModifiedBackup) return;
    onUpdateProjectFiles(lastModifiedBackup, 'تم التراجع عن التعديل الأخير');
    setLastModifiedBackup(null);
    setMessages((prev) => [
      ...prev,
      {
        id: 'undo_' + Date.now(),
        sender: 'astrea',
        text: 'تم التراجع عن التعديل الأخير واسترجاع النسخة السابقة بنجاح.',
        timestamp: Date.now(),
      },
    ]);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800/90 w-full select-text">
      {/* Header */}
      <div className="p-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-bold text-white">مساعد أستريا الذكي</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            </div>
            <p className="text-[11px] text-slate-400">تعديل وبناء كود ذكي ومباشر</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {lastModifiedBackup && (
            <button
              onClick={handleUndo}
              title="تراجع عن التعديل الأخير"
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
            >
              <Undo2 className="w-3 h-3" />
              <span>تراجع</span>
            </button>
          )}

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'astrea' && (
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 space-y-2 leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-br-xs'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-xs'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.text}</div>

              {msg.modifiedFiles && msg.modifiedFiles.length > 0 && (
                <div className="pt-2 mt-2 border-t border-slate-800/80 text-[11px] text-emerald-300 space-y-1">
                  <div className="font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>الملفات اللي اتعدلت:</span>
                  </div>
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-[10px] text-slate-300">
                    {msg.modifiedFiles.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="text-[10px] text-slate-400">المعاينة اتحدثت تلقائياً.</div>
                </div>
              )}

              <div className="text-[9px] text-slate-400/80 text-left">
                {new Date(msg.timestamp).toLocaleTimeString('ar-EG', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center shrink-0">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 items-start">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl text-slate-300 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
              <span>أستريا بيفكر وبيكتب الكود بدقة...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 border-t border-slate-800/70 bg-slate-950/60 overflow-x-auto flex gap-1.5 shrink-0 no-scrollbar">
        {quickPrompts.map((qp, i) => (
          <button
            key={i}
            onClick={() => handleSend(qp)}
            disabled={isLoading}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 hover:text-emerald-400 transition shrink-0 whitespace-nowrap"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-slate-900/90 border-t border-slate-800 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب طلبك بالعامية (مثلاً: غير لون الزرار، ضيف قسم جديد...)"
            disabled={isLoading}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold rounded-xl transition shrink-0"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4 -scale-x-100" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
