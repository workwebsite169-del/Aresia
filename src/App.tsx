import React, { useState, useEffect } from 'react';
import { Project, ProjectType, UserProfile } from './types';
import {
  getInitialProjects,
  saveAllProjects,
  getActiveProjectId,
  setActiveProjectId,
  getSavedUser,
  saveUser,
  createProjectFromTemplate,
} from './utils/storage';
import { STARTER_TEMPLATES } from './data/templates';
import { MainPromptWorkspace } from './components/MainPromptWorkspace';
import { Workspace } from './components/Workspace';
import { Dashboard } from './components/Dashboard';
import { CreateProjectModal } from './components/CreateProjectModal';
import { AuthModal } from './components/AuthModal';
import { GlobalSettingsModal } from './components/GlobalSettingsModal';
import { ProjectsListModal } from './components/ProjectsListModal';

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'prompt' | 'workspace' | 'dashboard'>('prompt');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [modalInitialType, setModalInitialType] = useState<ProjectType>('website');
  const [showGlobalSettings, setShowGlobalSettings] = useState(false);
  const [showProjectsListModal, setShowProjectsListModal] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize projects and user session on mount
  useEffect(() => {
    const list = getInitialProjects();
    setProjects(list);
    const user = getSavedUser();
    if (user) {
      setCurrentUser(user);
    }
    const savedActiveId = getActiveProjectId();
    if (savedActiveId && list.some((p) => p.id === savedActiveId)) {
      setActiveId(savedActiveId);
    } else if (list.length > 0) {
      setActiveId(list[0].id);
    }
    // Start at Prompt Builder for instant natural language creation
    setCurrentView('prompt');
    setIsInitialized(true);
  }, []);

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  const handleUpdateProject = (updated: Project) => {
    setProjects((prev) => {
      const next = prev.map((p) => (p.id === updated.id ? updated : p));
      saveAllProjects(next);
      return next;
    });
  };

  const handleSelectProject = (id: string) => {
    setActiveId(id);
    setActiveProjectId(id);
    setCurrentView('workspace');
  };

  const handleProjectCreated = (newProject: Project) => {
    setProjects((prev) => {
      const next = [newProject, ...prev];
      saveAllProjects(next);
      return next;
    });
    setActiveId(newProject.id);
    setActiveProjectId(newProject.id);
    setCurrentView('workspace');
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      saveAllProjects(next);
      if (activeProjectId === id) {
        setActiveId(next[0]?.id || null);
        if (next.length === 0) {
          setCurrentView('prompt');
        }
      }
      return next;
    });
  };

  const handleDuplicateProject = (project: Project) => {
    const copy: Project = {
      ...JSON.parse(JSON.stringify(project)),
      id: 'proj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: `${project.name} (Copy)`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      status: 'draft',
    };
    setProjects((prev) => {
      const next = [copy, ...prev];
      saveAllProjects(next);
      return next;
    });
  };

  const handleCreateFromTemplate = (template: (typeof STARTER_TEMPLATES)[0]) => {
    const newProj = createProjectFromTemplate(template);
    handleProjectCreated(newProj);
  };

  const handleOpenAuth = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    saveUser(user);
    setIsAuthModalOpen(false);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    saveUser(null);
  };

  const handleOpenNewProject = (initialType?: ProjectType) => {
    if (initialType) setModalInitialType(initialType);
    setIsNewProjectModalOpen(true);
  };

  if (!isInitialized) {
    return (
      <div className="h-screen w-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400 gap-3">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black shadow-sm animate-pulse">
          <div className="w-4 h-4 rotate-45 border-2 border-emerald-400 flex items-center justify-center">
            <div className="w-1 h-1 bg-emerald-400 rounded-xs"></div>
          </div>
        </div>
        <span className="text-xs font-semibold text-slate-300">Initializing Astréa AI Website Builder...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 antialiased">
      {/* 1. Main Prompt Workspace (Primary AI Creation View) */}
      {currentView === 'prompt' && (
        <MainPromptWorkspace
          onWebsiteGenerated={handleProjectCreated}
          onOpenProjects={() => setShowProjectsListModal(true)}
          onOpenSettings={() => setShowGlobalSettings(true)}
          projectsCount={projects.length}
        />
      )}

      {/* 2. Project Studio & Live Preview Workspace */}
      {currentView === 'workspace' && activeProject && (
        <Workspace
          project={activeProject}
          onUpdateProject={handleUpdateProject}
          onOpenDashboard={() => setCurrentView('prompt')}
          onOpenNewProject={() => setCurrentView('prompt')}
        />
      )}

      {/* 3. User Dashboard View (Manager of all saved items) */}
      {currentView === 'dashboard' && (
        <Dashboard
          projects={projects}
          currentUser={currentUser}
          onOpenProject={handleSelectProject}
          onOpenNewProjectModal={handleOpenNewProject}
          onDeleteProject={handleDeleteProject}
          onDuplicateProject={handleDuplicateProject}
          onCreateFromTemplate={handleCreateFromTemplate}
          onOpenLanding={() => setCurrentView('prompt')}
          onOpenAuth={handleOpenAuth}
          onSignOut={handleSignOut}
        />
      )}

      {/* Global Projects List Modal */}
      {showProjectsListModal && (
        <ProjectsListModal
          projects={projects}
          activeProjectId={activeProjectId}
          onSelectProject={handleSelectProject}
          onNewProject={() => {
            setShowProjectsListModal(false);
            setCurrentView('prompt');
          }}
          onDeleteProject={handleDeleteProject}
          onDuplicateProject={handleDuplicateProject}
          onClose={() => setShowProjectsListModal(false)}
        />
      )}

      {/* Global Settings Modal */}
      {showGlobalSettings && (
        <GlobalSettingsModal onClose={() => setShowGlobalSettings(false)} />
      )}

      {/* New Project Creator Modal */}
      {isNewProjectModalOpen && (
        <CreateProjectModal
          initialType={modalInitialType}
          onClose={() => setIsNewProjectModalOpen(false)}
          onProjectCreated={handleProjectCreated}
        />
      )}

      {/* Auth Modal (Sign In / Sign Up) */}
      {isAuthModalOpen && (
        <AuthModal
          initialMode={authMode}
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}
