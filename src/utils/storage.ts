import { Project, ProjectFile, VersionSnapshot, UserProfile } from '../types';
import { STARTER_TEMPLATES } from '../data/templates';
import JSZip from 'jszip';

const STORAGE_KEY = 'astrea_projects_v1';
const ACTIVE_PROJECT_KEY = 'astrea_active_project_id';
const USER_KEY = 'astrea_user_session_v1';

export function getSavedUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function saveUser(user: UserProfile | null): void {
  try {
    if (!user) {
      localStorage.removeItem(USER_KEY);
    } else {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  } catch (err) {
    console.error('Failed to save user session:', err);
  }
}

/**
 * Loads projects from localStorage immediately, and triggers server sync in background
 */
export function getInitialProjects(): Project[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (e) {
      console.error('Failed to parse stored projects:', e);
    }
  }

  // Seed default initial project from template
  const initial = createProjectFromTemplate(STARTER_TEMPLATES[0]);
  saveAllProjects([initial]);
  return [initial];
}

/**
 * Fetch latest persistent projects from server API
 */
export async function loadProjectsFromServer(): Promise<Project[] | null> {
  try {
    const res = await fetch('/api/projects');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        saveAllProjects(data, false); // save to localStorage without re-triggering API
        return data;
      }
    }
  } catch (err) {
    console.warn('Server storage sync offline, using local memory:', err);
  }
  return null;
}

/**
 * Save project to server in background for permanent persistence
 */
export async function syncProjectToServer(project: Project): Promise<void> {
  try {
    await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    });
  } catch (err) {
    console.warn('Background server sync warning:', err);
  }
}

/**
 * Delete project from server
 */
export async function deleteProjectFromServer(id: string): Promise<void> {
  try {
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
  } catch (err) {
    console.warn('Server delete project warning:', err);
  }
}

export function saveAllProjects(projects: Project[], syncWithServer: boolean = true): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    if (syncWithServer) {
      projects.forEach((p) => {
        syncProjectToServer(p);
      });
    }
  } catch (err) {
    console.error('LocalStorage write failed:', err);
  }
}

export function createNewProject(
  name: string,
  description: string,
  type: Project['type'],
  files?: ProjectFile[]
): Project {
  const defaultFiles: ProjectFile[] = files || [
    {
      id: 'f-index',
      path: 'index.html',
      name: 'index.html',
      type: 'html',
      isEntry: true,
      content: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <style> body { font-family: 'Cairo', sans-serif; } </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-8 flex flex-col items-center justify-center">
  <div class="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-5 shadow-2xl">
    <div class="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-400 mx-auto flex items-center justify-center text-2xl font-bold border border-emerald-500/20">✨</div>
    <h1 class="text-2xl font-black text-white">${name}</h1>
    <p class="text-slate-400 text-xs leading-relaxed">${description || 'مشروع جديد جاهز للتعديل بالذكاء الاصطناعي أو المحرر المباشر.'}</p>
    <button onclick="alert('أهلاً بيك في مشروعك المستقل!')" class="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg shadow-emerald-500/10">
      جرّب التفاعل الآن
    </button>
  </div>
</body>
</html>`,
    },
    {
      id: 'f-style',
      path: 'style.css',
      name: 'style.css',
      type: 'css',
      content: `/* أنماط وتنسيقات المشروع */`,
    },
    {
      id: 'f-app',
      path: 'app.js',
      name: 'app.js',
      type: 'javascript',
      content: `console.log("Website loaded: ${name}");`,
    },
  ];

  const newProj: Project = {
    id: 'proj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    name: name || 'مشروع جديد',
    description: description || 'مشروع رقمي تم إنشاؤه عبر منصة أستريا',
    type: type || 'website',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    status: 'draft',
    files: defaultFiles,
    assets: [],
    database: [
      {
        id: 'tbl_users',
        name: 'المستخدمين',
        columns: [
          { key: 'id', name: 'المعرف', type: 'number' },
          { key: 'name', name: 'الاسم', type: 'string' },
          { key: 'email', name: 'البريد', type: 'string' },
        ],
        records: [
          { id: 1, name: 'أحمد علي', email: 'ahmed@example.com' },
          { id: 2, name: 'سارة حسن', email: 'sara@example.com' },
        ],
      },
    ],
    settings: {
      title: name,
      description: description,
      direction: 'rtl',
      primaryColor: '#10b981',
      fontFamily: 'Cairo',
      viewportMeta: 'width=device-width, initial-scale=1.0',
      pwaEnabled: true,
    },
    versionHistory: [
      {
        id: 'v_init',
        timestamp: Date.now(),
        label: 'النسخة الأولى (الإنشاء)',
        files: JSON.parse(JSON.stringify(defaultFiles)),
        summary: 'إنشاء المشروع لأول مرة',
      },
    ],
  };

  syncProjectToServer(newProj);
  return newProj;
}

export function createProjectFromTemplate(template: (typeof STARTER_TEMPLATES)[0]): Project {
  const project = createNewProject(
    template.title,
    template.description,
    template.type,
    template.files.map((f, i) => ({
      ...f,
      id: 'f_' + i + '_' + Date.now(),
    }))
  );
  return project;
}

export function getActiveProjectId(): string | null {
  return localStorage.getItem(ACTIVE_PROJECT_KEY);
}

export function setActiveProjectId(id: string): void {
  localStorage.setItem(ACTIVE_PROJECT_KEY, id);
}

/**
 * Check custom slug availability on server
 */
export async function checkSlugAvailability(
  slug: string,
  projectId?: string
): Promise<{ available: boolean; reason?: string }> {
  try {
    const clean = slug.toLowerCase().trim();
    const query = projectId ? `?projectId=${encodeURIComponent(projectId)}` : '';
    const res = await fetch(`/api/projects/check-slug/${encodeURIComponent(clean)}${query}`);
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Check slug error:', e);
  }
  return { available: true };
}

/**
 * Publish current project as an independent standalone website
 */
export async function publishProjectOnline(
  projectId: string,
  slug: string,
  name: string,
  files: ProjectFile[],
  settings?: any
): Promise<{ success: boolean; url: string; slug: string; error?: string }> {
  try {
    const res = await fetch('/api/projects/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId,
        slug,
        name,
        files,
        settings,
      }),
    });

    const data = await res.json();
    if (res.ok && data.success) {
      return { success: true, url: data.url, slug: data.slug };
    }
    return { success: false, url: '', slug, error: data.error || 'فشل النشر' };
  } catch (err: any) {
    return { success: false, url: '', slug, error: err?.message || 'خطأ في الاتصال بالسيرفر' };
  }
}

// Generate executable sandbox bundle HTML
export function buildSandboxHtml(project: Project): string {
  const htmlFile = project.files.find((f) => f.path.endsWith('.html') || f.isEntry) || project.files[0];
  const cssFiles = project.files.filter((f) => f.path.endsWith('.css'));
  const jsFiles = project.files.filter((f) => f.path.endsWith('.js') || f.path.endsWith('.ts'));

  let rawHtml = htmlFile?.content || '<div>مشروع فارغ</div>';

  // Inject additional CSS styles into <head>
  const injectedStyles = cssFiles.map((c) => `<style data-source="${c.path}">\n${c.content}\n</style>`).join('\n');
  // Inject additional JS scripts before </body>
  const injectedScripts = jsFiles
    .map((j) => `<script data-source="${j.path}">\ntry {\n${j.content}\n} catch(err) { console.error("Script error:", err); }\n</script>`)
    .join('\n');

  // Error listener & console forwarder to parent iframe
  const debugInterceptor = `
  <script>
    window.onerror = function(msg, url, line, col, error) {
      try {
        window.parent.postMessage({
          type: 'ASTREA_SANDBOX_ERROR',
          payload: { message: msg, line: line, col: col }
        }, '*');
      } catch(e){}
    };
    const _origLog = console.log;
    console.log = function(...args) {
      _origLog.apply(console, args);
      try {
        window.parent.postMessage({
          type: 'ASTREA_SANDBOX_LOG',
          payload: { message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }
        }, '*');
      } catch(e){}
    };
  </script>`;

  if (rawHtml.includes('</head>')) {
    rawHtml = rawHtml.replace('</head>', `${debugInterceptor}\n${injectedStyles}\n</head>`);
  } else {
    rawHtml = `<head>${debugInterceptor}${injectedStyles}</head>` + rawHtml;
  }

  if (rawHtml.includes('</body>')) {
    rawHtml = rawHtml.replace('</body>', `${injectedScripts}\n</body>`);
  } else {
    rawHtml = rawHtml + injectedScripts;
  }

  return rawHtml;
}

// Download Project as Clean ZIP
export async function exportProjectAsZip(project: Project): Promise<void> {
  const zip = new JSZip();

  project.files.forEach((file) => {
    zip.file(file.path, file.content);
  });

  // Add README for client
  zip.file(
    'README.md',
    `# ${project.name}\n\n${project.description || 'Generated with Astréa AI Website Builder.'}\n\n## How to run:\nSimply open index.html in any web browser or deploy directly to Netlify, Vercel, or GitHub Pages.`
  );

  // Add clean configuration descriptor
  zip.file(
    'astrea.config.json',
    JSON.stringify(
      {
        name: project.name,
        description: project.description,
        type: project.type,
        settings: project.settings,
        exportedAt: new Date().toISOString(),
        version: '1.0.0',
      },
      null,
      2
    )
  );

  const content = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.name.replace(/\s+/g, '_')}_code.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Download Standalone Single HTML
export function exportSingleHtml(project: Project): void {
  const bundle = buildSandboxHtml(project);
  const blob = new Blob([bundle], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.name.replace(/\s+/g, '_')}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
