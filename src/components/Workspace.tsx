import React, { useState, useEffect, useRef } from 'react';
import {
  Project,
  ProjectFile,
  SaveStatus,
  DevicePreviewMode,
  WorkspaceTab,
  VersionSnapshot,
  ProjectSettings,
  DatabaseTable,
} from '../types';
import { Navbar } from './Navbar';
import { CodeEditor } from './CodeEditor';
import { LivePreview } from './LivePreview';
import { VisualEditor } from './VisualEditor';
import { DatabaseManager } from './DatabaseManager';
import { GameStudio } from './GameStudio';
import { AssetManager } from './AssetManager';
import { AiAssistant } from './AiAssistant';
import { PublishModal } from './PublishModal';
import { VersionHistoryModal } from './VersionHistoryModal';
import { ProjectSettingsModal } from './ProjectSettingsModal';
import { exportProjectAsZip } from '../utils/storage';
import {
  Eye,
  Code,
  Sparkles,
  Sliders,
  Database,
  Gamepad2,
  Image,
  Share2,
} from 'lucide-react';

interface WorkspaceProps {
  project: Project;
  onUpdateProject: (updated: Project) => void;
  onOpenDashboard: () => void;
  onOpenNewProject: () => void;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  project,
  onUpdateProject,
  onOpenDashboard,
  onOpenNewProject,
}) => {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('preview');
  const [previewMode, setPreviewMode] = useState<DevicePreviewMode>('responsive');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [selectedFileId, setSelectedFileId] = useState<string>(
    project.files[0]?.id || ''
  );
  const [isAiOpen, setIsAiOpen] = useState(false);

  // Modals
  const [showPublish, setShowPublish] = useState(false);
  const [showVersions, setShowVersions] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const selectedFile =
    project.files.find((f) => f.id === selectedFileId) || project.files[0];

  const handleQuickAiEdit = async (instruction: string) => {
    if (!instruction.trim() || isAiProcessing) return;
    setIsAiProcessing(true);
    try {
      const res = await fetch('/api/ai/edit-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instruction,
          project: {
            name: project.name,
            type: project.type,
            files: project.files,
          },
        }),
      });
      const data = await res.json();
      if (data.modifiedFiles && Array.isArray(data.modifiedFiles) && data.modifiedFiles.length > 0) {
        const updatedFiles = [...project.files];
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
        });
        handleUpdateProjectFiles(updatedFiles, data.summary || `Edit: ${instruction}`);
      }
    } catch (err) {
      console.error('Quick AI Edit Error:', err);
    } finally {
      setIsAiProcessing(false);
    }
  };

  // Debounced auto-save handler
  const triggerAutoSave = (updated: Project) => {
    setSaveStatus('unsaved');
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      setSaveStatus('saving');
      try {
        onUpdateProject({
          ...updated,
          updatedAt: Date.now(),
        });
        setTimeout(() => setSaveStatus('saved'), 400);
      } catch (err) {
        console.error('AutoSave Error:', err);
        setSaveStatus('error');
      }
    }, 600);
  };

  const handleUpdateFileContent = (fileId: string, content: string) => {
    const updatedFiles = project.files.map((f) =>
      f.id === fileId ? { ...f, content } : f
    );
    const updatedProj = { ...project, files: updatedFiles };
    triggerAutoSave(updatedProj);
  };

  const handleUpdateProjectFiles = (
    files: ProjectFile[],
    summaryMsg?: string
  ) => {
    // Also create version snapshot for significant AI or visual update
    const newSnapshot: VersionSnapshot = {
      id: 'v_' + Date.now(),
      timestamp: Date.now(),
      label: summaryMsg || 'تعديل بالذكاء الاصطناعي',
      files: JSON.parse(JSON.stringify(files)),
      summary: summaryMsg,
    };

    const updatedProj: Project = {
      ...project,
      files,
      versionHistory: [...(project.versionHistory || []), newSnapshot],
      updatedAt: Date.now(),
    };

    triggerAutoSave(updatedProj);
  };

  const handleCreateFile = (name: string, type: ProjectFile['type']) => {
    const newFile: ProjectFile = {
      id: 'f_' + Date.now(),
      path: name,
      name: name.split('/').pop() || name,
      type,
      content:
        type === 'html'
          ? '<div>محتوى جديد</div>'
          : type === 'css'
          ? '/* تنسيقات */'
          : '// كود جافاسكريبت',
    };

    const updatedProj = {
      ...project,
      files: [...project.files, newFile],
    };
    setSelectedFileId(newFile.id);
    triggerAutoSave(updatedProj);
  };

  const handleDeleteFile = (fileId: string) => {
    const updatedFiles = project.files.filter((f) => f.id !== fileId);
    const updatedProj = { ...project, files: updatedFiles };
    if (selectedFileId === fileId) {
      setSelectedFileId(updatedFiles[0]?.id || '');
    }
    triggerAutoSave(updatedProj);
  };

  const handleRestoreVersion = (snapshot: VersionSnapshot) => {
    const updatedProj: Project = {
      ...project,
      files: JSON.parse(JSON.stringify(snapshot.files)),
      updatedAt: Date.now(),
    };
    triggerAutoSave(updatedProj);
  };

  const handleCreateSnapshot = (label: string) => {
    const newSnapshot: VersionSnapshot = {
      id: 'v_' + Date.now(),
      timestamp: Date.now(),
      label,
      files: JSON.parse(JSON.stringify(project.files)),
    };
    const updatedProj = {
      ...project,
      versionHistory: [...(project.versionHistory || []), newSnapshot],
    };
    triggerAutoSave(updatedProj);
  };

  const handleSaveSettings = (
    settings: ProjectSettings,
    name: string,
    description: string
  ) => {
    const updatedProj = {
      ...project,
      name,
      description,
      settings,
    };
    triggerAutoSave(updatedProj);
  };

  const handleUpdateDatabase = (tables: DatabaseTable[]) => {
    const updatedProj = {
      ...project,
      database: tables,
    };
    triggerAutoSave(updatedProj);
  };

  const handleUpdateStatus = (status: 'draft' | 'published', url?: string) => {
    const updatedProj: Project = {
      ...project,
      status,
      publishedUrl: url || project.publishedUrl,
    };
    triggerAutoSave(updatedProj);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden select-none">
      {/* Top Navbar */}
      <Navbar
        project={project}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        previewMode={previewMode}
        setPreviewMode={setPreviewMode}
        saveStatus={saveStatus}
        onOpenDashboard={onOpenDashboard}
        onOpenNewProject={onOpenNewProject}
        onOpenPublish={() => setShowPublish(true)}
        onOpenExport={() => exportProjectAsZip(project)}
        onOpenSettings={() => setShowSettings(true)}
        onOpenVersions={() => setShowVersions(true)}
        onToggleAi={() => setIsAiOpen(!isAiOpen)}
        isAiOpen={isAiOpen}
        onRefreshPreview={() => {}}
      />

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Active Content Area */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          {activeTab === 'preview' && (
            <LivePreview
              project={project}
              previewMode={previewMode}
              setPreviewMode={setPreviewMode}
              onQuickAiEdit={handleQuickAiEdit}
              isAiProcessing={isAiProcessing}
            />
          )}

          {activeTab === 'code' && selectedFile && (
            <CodeEditor
              project={project}
              selectedFile={selectedFile}
              onSelectFile={(f) => setSelectedFileId(f.id)}
              onUpdateFileContent={handleUpdateFileContent}
              onCreateFile={handleCreateFile}
              onDeleteFile={handleDeleteFile}
            />
          )}

          {activeTab === 'visual' && (
            <VisualEditor
              project={project}
              onUpdateProjectFiles={handleUpdateProjectFiles}
            />
          )}

          {activeTab === 'database' && (
            <DatabaseManager
              project={project}
              onUpdateDatabase={handleUpdateDatabase}
            />
          )}

          {activeTab === 'game' && (
            <GameStudio project={project} onRefreshGame={() => {}} />
          )}

          {activeTab === 'assets' && <AssetManager project={project} />}
        </div>

        {/* AI Assistant Drawer (Desktop: Split right column, Mobile: Overlay Drawer) */}
        {isAiOpen && (
          <div className="fixed md:relative inset-y-0 left-0 md:inset-auto z-40 w-full sm:w-96 md:w-96 shrink-0 h-full shadow-2xl md:shadow-none bg-slate-950">
            <AiAssistant
              project={project}
              selectedFile={selectedFile}
              onUpdateProjectFiles={handleUpdateProjectFiles}
              onClose={() => setIsAiOpen(false)}
            />
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation Bar (Essential for Android Phones) */}
      <div className="md:hidden h-14 bg-slate-950 border-t border-slate-800/80 px-2 flex items-center justify-around shrink-0 z-30 select-none">
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold py-1 px-3 rounded-xl transition ${
            activeTab === 'preview' ? 'text-emerald-400 bg-slate-900' : 'text-slate-400'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>المعاينة</span>
        </button>

        <button
          onClick={() => setActiveTab('code')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold py-1 px-3 rounded-xl transition ${
            activeTab === 'code' ? 'text-emerald-400 bg-slate-900' : 'text-slate-400'
          }`}
        >
          <Code className="w-4 h-4" />
          <span>الأكواد</span>
        </button>

        <button
          onClick={() => setIsAiOpen(!isAiOpen)}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold py-1 px-3 rounded-xl transition ${
            isAiOpen ? 'text-emerald-400 bg-slate-900' : 'text-slate-400'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>أستريا AI</span>
        </button>

        <button
          onClick={() => setActiveTab('visual')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold py-1 px-3 rounded-xl transition ${
            activeTab === 'visual' ? 'text-emerald-400 bg-slate-900' : 'text-slate-400'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>المرئي</span>
        </button>

        <button
          onClick={() => setShowPublish(true)}
          className="flex flex-col items-center gap-1 text-[10px] font-semibold py-1 px-3 rounded-xl text-slate-400"
        >
          <Share2 className="w-4 h-4" />
          <span>نشر</span>
        </button>
      </div>

      {/* Modals */}
      {showPublish && (
        <PublishModal
          project={project}
          onClose={() => setShowPublish(false)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}

      {showVersions && (
        <VersionHistoryModal
          project={project}
          onClose={() => setShowVersions(false)}
          onRestoreVersion={handleRestoreVersion}
          onCreateSnapshot={handleCreateSnapshot}
        />
      )}

      {showSettings && (
        <ProjectSettingsModal
          project={project}
          onClose={() => setShowSettings(false)}
          onSaveSettings={handleSaveSettings}
        />
      )}
    </div>
  );
};
