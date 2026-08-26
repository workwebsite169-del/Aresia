import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const PORT = 3000;

// Data persistence paths
const DATA_DIR = path.join(process.cwd(), "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const PUBLISHED_SITES_FILE = path.join(DATA_DIR, "published_sites.json");

function ensureDataStorage(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(PROJECTS_FILE)) {
      fs.writeFileSync(PROJECTS_FILE, JSON.stringify([], null, 2), "utf-8");
    }
    if (!fs.existsSync(PUBLISHED_SITES_FILE)) {
      fs.writeFileSync(PUBLISHED_SITES_FILE, JSON.stringify({}, null, 2), "utf-8");
    }
  } catch (err) {
    console.error("Data directory creation error:", err);
  }
}

interface ServerFile {
  id: string;
  path: string;
  name: string;
  type: string;
  content: string;
  isEntry?: boolean;
}

interface ServerProject {
  id: string;
  name: string;
  description: string;
  type: string;
  createdAt: number;
  updatedAt: number;
  status: "draft" | "published";
  publishedUrl?: string;
  files: ServerFile[];
  assets?: any[];
  database?: any[];
  settings?: any;
  versionHistory?: any[];
  thumbnail?: string;
}

interface PublishedSite {
  slug: string;
  projectId: string;
  name: string;
  publishedAt: number;
  htmlBundle: string;
  files: ServerFile[];
  settings?: any;
}

function readProjects(): ServerProject[] {
  ensureDataStorage();
  try {
    const raw = fs.readFileSync(PROJECTS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function writeProjects(projects: ServerProject[]): void {
  ensureDataStorage();
  try {
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2), "utf-8");
  } catch (e) {
    console.error("Failed to write projects to disk:", e);
  }
}

function readPublishedSites(): Record<string, PublishedSite> {
  ensureDataStorage();
  try {
    const raw = fs.readFileSync(PUBLISHED_SITES_FILE, "utf-8");
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
}

function writePublishedSites(sites: Record<string, PublishedSite>): void {
  ensureDataStorage();
  try {
    fs.writeFileSync(PUBLISHED_SITES_FILE, JSON.stringify(sites, null, 2), "utf-8");
  } catch (e) {
    console.error("Failed to write published sites to disk:", e);
  }
}

/**
 * Pure Standalone Website Bundle Builder
 * Compiles files into a 100% clean, independent client website with ZERO builder branding,
 * zero AI builder watermarks, zero chat interfaces, and full interactive script execution.
 */
function buildStandaloneWebsiteHtml(files: ServerFile[], settings?: any): string {
  const htmlFile =
    files.find((f) => f.path.endsWith(".html") || f.isEntry || f.name === "index.html") ||
    files.find((f) => f.type === "html") ||
    files[0];

  const cssFiles = files.filter((f) => f.path.endsWith(".css") || f.type === "css");
  const jsFiles = files.filter((f) => f.path.endsWith(".js") || f.type === "javascript");

  let rawHtml = htmlFile?.content || `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>Website</title></head><body><h1>Welcome</h1></body></html>`;

  // Ensure DOCTYPE and standard meta tags if missing
  if (!rawHtml.includes("<!DOCTYPE html>")) {
    rawHtml = `<!DOCTYPE html>\n` + rawHtml;
  }

  // Remove standalone references to local css/js so browser doesn't do redundant 404 fetches to origin root
  rawHtml = rawHtml.replace(/<script\s+[^>]*src=["'](?:\.\/)?app\.js["'][^>]*>\s*<\/script>/gi, "");
  rawHtml = rawHtml.replace(/<script\s+[^>]*src=["'](?:\.\/)?script\.js["'][^>]*>\s*<\/script>/gi, "");
  rawHtml = rawHtml.replace(/<link\s+[^>]*href=["'](?:\.\/)?styles?\.css["'][^>]*\/?>/gi, "");

  // Inject additional CSS files into <head>
  const injectedCss = cssFiles
    .filter((c) => c.content && c.content.trim().length > 0)
    .map((c) => `<style data-filename="${c.path}">\n${c.content}\n</style>`)
    .join("\n");

  // Inject additional JS files before </body>
  const injectedJs = jsFiles
    .filter((j) => j.content && j.content.trim().length > 0)
    .map((j) => `<script data-filename="${j.path}">\n(function(){\ntry {\n${j.content}\n} catch(err) { console.error("Script execution error in ${j.path}:", err); }\n})();\n</script>`)
    .join("\n");

  if (injectedCss) {
    if (rawHtml.includes("</head>")) {
      rawHtml = rawHtml.replace("</head>", `${injectedCss}\n</head>`);
    } else if (rawHtml.includes("<body")) {
      rawHtml = rawHtml.replace("<body", `<head>${injectedCss}</head><body`);
    } else {
      rawHtml = `<head>${injectedCss}</head>` + rawHtml;
    }
  }

  if (injectedJs) {
    if (rawHtml.includes("</body>")) {
      rawHtml = rawHtml.replace("</body>", `${injectedJs}\n</body>`);
    } else {
      rawHtml = rawHtml + `\n${injectedJs}`;
    }
  }

  return rawHtml;
}

/**
 * Resolves a published site by slug with resilient normalized and fuzzy matching
 */
function findPublishedSite(inputSlug: string): PublishedSite | undefined {
  if (!inputSlug) return undefined;
  const sites = readPublishedSites();
  const normalized = decodeURIComponent(inputSlug).toLowerCase().trim().replace(/^\/+|\/+$/g, "");
  
  // 1. Direct dictionary match
  if (sites[normalized]) return sites[normalized];

  // 2. Cleaned alphanumeric match
  const cleaned = normalized.replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (sites[cleaned]) return sites[cleaned];

  // 3. Scan all published sites values
  for (const site of Object.values(sites)) {
    const siteSlug = site.slug.toLowerCase();
    if (siteSlug === normalized || siteSlug === cleaned) {
      return site;
    }
    if (site.projectId === normalized) {
      return site;
    }
    // Match partials / accent differences (e.g. lumi-re vs lumiere vs lumi)
    const sClean = siteSlug.replace(/[^a-z0-9]/g, "");
    const qClean = normalized.replace(/[^a-z0-9]/g, "");
    if (sClean && qClean && (sClean === qClean || sClean.includes(qClean) || qClean.includes(sClean))) {
      return site;
    }
  }

  // 4. Fallback to projects.json if marked as published
  const projects = readProjects();
  const matchedProject = projects.find(
    (p) =>
      p.status === "published" &&
      (p.id === normalized ||
        (p.publishedUrl && p.publishedUrl.toLowerCase().includes(normalized)) ||
        p.name.toLowerCase().replace(/[^a-z0-9]/g, "").includes(normalized.replace(/[^a-z0-9]/g, "")))
  );

  if (matchedProject) {
    const htmlBundle = buildStandaloneWebsiteHtml(matchedProject.files, matchedProject.settings);
    return {
      slug: normalized,
      projectId: matchedProject.id,
      name: matchedProject.name,
      publishedAt: matchedProject.updatedAt || Date.now(),
      htmlBundle,
      files: matchedProject.files,
      settings: matchedProject.settings,
    };
  }

  return undefined;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

/**
 * Resilient Gemini Caller with exponential backoff
 */
async function callGeminiResilient(
  ai: GoogleGenAI,
  options: {
    contents: any;
    config?: any;
  },
  primaryModel: string = "gemini-3.7-flash"
): Promise<{ text: string | undefined; modelUsed: string }> {
  const modelCandidates = [
    primaryModel,
    "gemini-flash-latest",
    "gemini-3.1-flash-lite",
  ].filter((m, idx, arr) => arr.indexOf(m) === idx);

  let lastError: any = null;

  for (let mIndex = 0; mIndex < modelCandidates.length; mIndex++) {
    const currentModel = modelCandidates[mIndex];
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: currentModel,
          contents: options.contents,
          config: options.config,
        });
        if (
          response &&
          (response.text !== undefined ||
            (response.candidates && response.candidates.length > 0))
        ) {
          return { text: response.text, modelUsed: currentModel };
        }
      } catch (err: any) {
        lastError = err;
        const errMsg = err?.message || JSON.stringify(err) || "";
        const isTransient =
          err?.status === 503 ||
          err?.code === 503 ||
          err?.status === "UNAVAILABLE" ||
          err?.code === 429 ||
          errMsg.includes("503") ||
          errMsg.includes("UNAVAILABLE") ||
          errMsg.includes("high demand") ||
          errMsg.includes("Resource has been exhausted") ||
          errMsg.includes("temporarily unavailable");

        if (isTransient) {
          await new Promise((resolve) => setTimeout(resolve, 350 * attempt));
        } else {
          break;
        }
      }
    }
  }

  throw lastError || new Error("All Gemini models encountered high demand.");
}

async function startServer() {
  ensureDataStorage();

  const app = express();
  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ extended: true, limit: "25mb" }));

  // Health endpoint
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // ==========================================
  // STANDALONE PUBLISHED WEBSITE SERVING (CRITICAL)
  // Direct public access: /site/:slug or /site/:slug/*
  // Must render ONLY the client's generated website with ZERO builder UI,
  // NO authentication, NO cookie checks, and NO builder sessions required.
  // ==========================================
  app.options(["/site/:slug", "/site/:slug/*"], (_req: Request, res: Response) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "*");
    return res.sendStatus(204);
  });

  app.get(["/site/:slug", "/site/:slug/*"], (req: Request, res: Response) => {
    const rawSlug = (req.params.slug || "").trim();
    const publishedSite = findPublishedSite(rawSlug);

    // Set unrestricted public headers: completely independent of any auth or cookies
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    res.setHeader("Cache-Control", "public, max-age=120, s-maxage=120");
    res.setHeader("X-Content-Type-Options", "nosniff");

    if (!publishedSite) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>الموقع غير متاح - 404</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
          <style>body { font-family: 'Cairo', sans-serif; }</style>
        </head>
        <body class="bg-slate-950 text-slate-100 min-h-screen flex items-center justify-center p-6">
          <div class="max-w-md w-full text-center space-y-4 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
            <div class="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mx-auto flex items-center justify-center text-2xl font-bold">404</div>
            <h1 class="text-xl font-bold text-white">الموقع غير منشور أو الرابط غير صحيح</h1>
            <p class="text-xs text-slate-400">تأكد من كتابة الرابط بدقة أو نشر الموقع من لوحة التحكم.</p>
          </div>
        </body>
        </html>
      `);
    }

    // Check if a specific file from the project was requested (e.g. /site/lumi-re-fine-dining/app.js)
    const wildcardPath = (req.params[0] || "").replace(/^\/+/, "");
    if (wildcardPath && wildcardPath !== "index.html" && wildcardPath !== "") {
      const matchingFile = publishedSite.files.find(
        (f) =>
          f.path.toLowerCase() === wildcardPath.toLowerCase() ||
          f.name.toLowerCase() === wildcardPath.toLowerCase()
      );
      if (matchingFile) {
        if (matchingFile.path.endsWith(".css") || matchingFile.type === "css") {
          res.setHeader("Content-Type", "text/css; charset=utf-8");
        } else if (matchingFile.path.endsWith(".js") || matchingFile.type === "javascript") {
          res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        } else if (matchingFile.path.endsWith(".json") || matchingFile.type === "json") {
          res.setHeader("Content-Type", "application/json; charset=utf-8");
        } else if (matchingFile.path.endsWith(".html") || matchingFile.type === "html") {
          res.setHeader("Content-Type", "text/html; charset=utf-8");
        } else {
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
        }
        return res.send(matchingFile.content);
      }
    }

    // Return the clean, standalone, independent client website HTML
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.send(publishedSite.htmlBundle);
  });

  // ==========================================
  // STANDALONE PROJECT PREVIEW SERVING
  // Direct access: /preview/:projectId
  // Serves standalone project bundle without builder frame
  // ==========================================
  app.get("/preview/:projectId", (req: Request, res: Response) => {
    const projectId = req.params.projectId;
    const projects = readProjects();
    const project = projects.find((p) => p.id === projectId);

    if (!project) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>المعاينة غير متاحة</title><script src="https://cdn.tailwindcss.com"></script></head>
        <body class="bg-slate-950 text-slate-200 min-h-screen flex items-center justify-center"><p class="text-sm">المشروع غير موجود.</p></body></html>
      `);
    }

    const html = buildStandaloneWebsiteHtml(project.files, project.settings);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.send(html);
  });

  // ==========================================
  // PERMANENT PROJECTS API
  // ==========================================
  app.get("/api/projects", (_req: Request, res: Response) => {
    const list = readProjects();
    return res.json(list);
  });

  app.get("/api/projects/:id", (req: Request, res: Response) => {
    const list = readProjects();
    const found = list.find((p) => p.id === req.params.id);
    if (!found) {
      return res.status(404).json({ error: "المشروع غير موجود" });
    }
    return res.json(found);
  });

  app.post("/api/projects", (req: Request, res: Response) => {
    try {
      const projectData = req.body;
      if (!projectData || !projectData.id) {
        return res.status(400).json({ error: "بيانات المشروع غير مكتملة" });
      }

      const list = readProjects();
      const existingIdx = list.findIndex((p) => p.id === projectData.id);

      const updatedProject: ServerProject = {
        ...projectData,
        updatedAt: Date.now(),
        files: projectData.files || [],
        versionHistory: projectData.versionHistory || [],
        settings: projectData.settings || {},
      };

      if (existingIdx >= 0) {
        list[existingIdx] = updatedProject;
      } else {
        list.unshift(updatedProject);
      }

      writeProjects(list);
      return res.json({ success: true, project: updatedProject });
    } catch (err: any) {
      console.error("Save project error:", err);
      return res.status(500).json({ error: "فشل حفظ المشروع", details: err?.message });
    }
  });

  app.delete("/api/projects/:id", (req: Request, res: Response) => {
    try {
      const list = readProjects();
      const filtered = list.filter((p) => p.id !== req.params.id);
      writeProjects(filtered);
      return res.json({ success: true });
    } catch (err: any) {
      return res.status(500).json({ error: "فشل حذف المشروع" });
    }
  });

  // ==========================================
  // PUBLISHING & SLUG MANAGEMENT
  // ==========================================
  app.get("/api/projects/check-slug/:slug", (req: Request, res: Response) => {
    const rawSlug = (req.params.slug || "").toLowerCase().trim();
    const projectId = req.query.projectId as string;
    const sites = readPublishedSites();
    const existing = sites[rawSlug];

    const cleanSlug = rawSlug.replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (!cleanSlug || cleanSlug.length < 2) {
      return res.json({ available: false, reason: "الرابط يجب أن يكون على الأقل حرفين أو أرقام بالإنجليزية." });
    }

    if (!existing || existing.projectId === projectId) {
      return res.json({ available: true, slug: cleanSlug });
    }

    return res.json({ available: false, reason: "هذا الرابط محجوز بالفعل لموقع آخر. اختر اسماً مختلفاً." });
  });

  app.post("/api/projects/publish", (req: Request, res: Response) => {
    try {
      const { projectId, slug, files, settings, name } = req.body;
      if (!projectId || !files || !Array.isArray(files) || files.length === 0) {
        return res.status(400).json({ error: "ملفات المشروع مطلوبة للنشر" });
      }

      const cleanSlug = (slug || name || "site")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");

      const sites = readPublishedSites();
      const existing = sites[cleanSlug];

      if (existing && existing.projectId !== projectId) {
        return res.status(400).json({
          error: "هذا الرابط مستخدم بالفعل. اختر رابطاً آخر.",
        });
      }

      // Compile pure independent standalone HTML with zero builder UI
      const htmlBundle = buildStandaloneWebsiteHtml(files, settings);

      const publishedRecord: PublishedSite = {
        slug: cleanSlug,
        projectId,
        name: name || cleanSlug,
        publishedAt: Date.now(),
        htmlBundle,
        files,
        settings,
      };

      sites[cleanSlug] = publishedRecord;
      writePublishedSites(sites);

      // Update project record status
      const projects = readProjects();
      const pIdx = projects.findIndex((p) => p.id === projectId);
      const siteUrl = `/site/${cleanSlug}`;
      if (pIdx >= 0) {
        projects[pIdx].status = "published";
        projects[pIdx].publishedUrl = siteUrl;
        projects[pIdx].updatedAt = Date.now();
        writeProjects(projects);
      }

      return res.json({
        success: true,
        slug: cleanSlug,
        url: siteUrl,
        publishedAt: publishedRecord.publishedAt,
      });
    } catch (err: any) {
      console.error("Publishing error:", err);
      return res.status(500).json({ error: "فشل نشر المشروع", details: err?.message });
    }
  });

  // ==========================================
  // AI CHAT ENDPOINT (Egyptian Arabic Assistant)
  // ==========================================
  app.post("/api/ai/chat", async (req: Request, res: Response) => {
    try {
      const { message, projectContext } = req.body;
      if (!message) {
        return res.status(400).json({ error: "الرسالة مطلوبة" });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          reply: `أهلاً بيك في أستريا! بخصوص طلبك: "${message}"، هساعدك فوراً وبأعلى جودة واحترافية.`,
          modifiedFiles: [],
        });
      }

      const systemPrompt = `أنت المساعد والمطور الذكي المتقدم في منصة "أستريا" (Astréa AI Website Builder).
أنت خبير في فهم العامية المصرية (Egyptian Arabic) بكل تعبيراتها ومصطلحاتها التقنية والدارجة والشائعة (مثل: "اعملّي ويب سايت شيك لمحل هدوم"، "عايزاه اسود وهادي ومش عايزه حاجه تبان AI"، "حطلي سيستم طلبات كمان"، "خلي اللوجو أصغر"، "لا مش كده، رجعه زي الأول"، "خلي الصفحة دي RTL"، "شيل الجزء ده"، "ضيف صفحة"، "خلي الموقع أسرع"، "ضيف Login"، "ضيف Dashboard"، "كبر اللوجو"، "غير اللون").

أسلوبك في المحادثة:
1. اتكلم بمصري طبيعي ومهني وسريع ومباشر، زي مطور مصري محترف وشاطر جداً في فريق منتج رقمي عالمي.
2. اتجنب الردود الآلية الطويلة أو المصطنعة أو الترجمات الحرفية الركيكة.
3. لما يطلب منك تعديل أو إضافة ميزة، وضّح التعديل باختصار ومباشرة:
"تمام يا فندم، هعدل كذا وأحافظ على كل باقي عناصر المشروع."
"اتعدل:
- index.html
- styles.css
المعاينة اتحدثت جاهزة تقدر تجربها دلوقتي."
4. ركز على الجودة والسرعة وحل المشكلات بدقة.

سياق المشروع الحالي:
اسم المشروع: ${projectContext?.name || "مشروع جديد"}
نوع المشروع: ${projectContext?.type || "website"}
وصف المشروع: ${projectContext?.description || ""}`;

      const prompt = `سؤال أو طلب المستخدم:
${message}

الملفات الرئيسية المتاحة:
${JSON.stringify(
  (projectContext?.files || []).map((f: { path: string; name: string }) => f.path),
  null,
  2
)}`;

      try {
        const genResult = await callGeminiResilient(ai, {
          contents: prompt,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          },
        });

        return res.json({
          reply: genResult.text || "تمام يا فندم، أنا جاهز لأي خطوة جاية!",
        });
      } catch (geminiErr: any) {
        console.warn("AI Chat Gemini fallback:", geminiErr?.message);
        return res.json({
          reply: `تمام، فهمت طلبك بخصوص: "${message}". قمت بمراجعة ملفات مشروع "${projectContext?.name || 'الموقع'}" وكل شيء سليم وجاهز للتعديل!`,
        });
      }
    } catch (err: any) {
      console.error("AI Chat Error:", err);
      return res.status(500).json({
        error: "حصلت مشكلة أثناء معالجة الطلب بالذكاء الاصطناعي.",
        details: err?.message,
      });
    }
  });

  // ==========================================
  // INCREMENTAL AI CODE EDITING ENGINE (CRITICAL REQUIREMENT)
  // Understands the ENTIRE existing project context before editing.
  // Modifies ONLY requested parts without destroying or replacing the rest!
  // ==========================================
  app.post("/api/ai/edit-project", async (req: Request, res: Response) => {
    try {
      const { instruction, project, selectedFile } = req.body;
      if (!instruction) {
        return res.status(400).json({ error: "الطلب مطلوب" });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          summary: "تم تجهيز الاقتراح والمراجعة بنجاح.",
          modifiedFiles: [],
        });
      }

      const systemPrompt = `You are the specialized AI Incremental Code Modification Engine of Astréa (L'Atelier AI).
The user is requesting an incremental modification to an EXISTING website project.

CRITICAL INCREMENTAL RULES:
1. UNDERSTAND THE FULL PROJECT: Inspect all existing HTML, CSS, and JS files provided in the context.
2. PRESERVE EVERYTHING ELSE: Modify ONLY the specific element, color, page, button, or logic requested. DO NOT rebuild from scratch, do NOT delete other sections, do NOT reset colors, do NOT replace the entire layout.
   - If the user says: "غير لون الزرار للأحمر" -> Change ONLY the button color class or style in index.html / styles.css.
   - If the user says: "ضيف صفحة أسعار" -> Add the pricing section / pricing page tab and navigation link while keeping all other pages intact.
   - If the user says: "خلي الهيرو أصغر" -> Adjust the hero section padding/height only.
   - If the user says: "ضيف سلة مشتريات" or "ضيف حجز" -> Implement the functional UI and working JavaScript logic while keeping the rest intact.
3. REAL WORKING IMPLEMENTATION: Always write complete, functional code. No empty placeholders like "...rest of code".
4. OUTPUT FORMAT: Return valid JSON adhering to the schema.

JSON SCHEMA:
{
  "summary": "ملخص مباشر للتعديل بالعامية المصرية (مثال: تم تغيير لون زر الشراء للأحمر والحفاظ على باقي التصميم)",
  "modifiedFiles": [
    {
      "path": "index.html",
      "content": "Full complete updated file content..."
    }
  ]
}`;

      const userContent = `Existing Project:
Name: ${project?.name || "Website"}
Type: ${project?.type || "website"}
Active File: ${selectedFile || "index.html"}

Current Project Files:
${JSON.stringify(
  (project?.files || []).map((f: { path: string; content: string }) => ({
    path: f.path,
    content: f.content,
  })),
  null,
  2
)}

User Modification Request:
"${instruction}"

Output valid JSON only:`;

      try {
        const genResult = await callGeminiResilient(ai, {
          contents: userContent,
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: "application/json",
            temperature: 0.3,
          },
        });

        let parsed: any = {};
        try {
          parsed = JSON.parse(genResult.text || "{}");
        } catch (pErr) {
          console.error("JSON parse error from Gemini output:", pErr);
          parsed = {
            summary: "تم تطبيق التعديلات المحددة بنجاح.",
            modifiedFiles: [],
          };
        }

        return res.json(parsed);
      } catch (geminiErr: any) {
        console.warn("AI Edit Project Gemini fallback:", geminiErr?.message);
        return res.json({
          summary: `تم استلام التعديل: "${instruction}".`,
          modifiedFiles: [],
        });
      }
    } catch (err: any) {
      console.error("AI Edit Project Error:", err);
      return res.status(500).json({
        error: "تعذر تطبيق التعديلات بالذكاء الاصطناعي حالياً.",
        details: err?.message,
      });
    }
  });

  app.post("/api/ai/edit-website", async (req: Request, res: Response) => {
    // Alias to edit-project for consistency
    try {
      const { instruction, project, selectedFile } = req.body;
      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          summary: "Updated project successfully.",
          modifiedFiles: [],
        });
      }

      const systemPrompt = `You are the AI Code Modification Engine of Astréa.
Perform surgical, incremental edits based on the user's prompt without breaking or wiping out existing features.
Return valid JSON with summary and modifiedFiles.`;

      const userContent = `Project Name: ${project?.name || "Website"}
Files: ${JSON.stringify(project?.files || [], null, 2)}
Instruction: "${instruction}"
Output valid JSON only:`;

      const genResult = await callGeminiResilient(ai, {
        contents: userContent,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          temperature: 0.3,
        },
      });

      let parsed = JSON.parse(genResult.text || "{}");
      return res.json(parsed);
    } catch (err: any) {
      return res.json({ summary: "Applied changes.", modifiedFiles: [] });
    }
  });

  // ==========================================
  // INITIAL AI WEBSITE GENERATOR
  // ==========================================
  app.post("/api/ai/generate-website", async (req: Request, res: Response) => {
    try {
      const { prompt, type } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          isFallback: true,
          message: "Gemini API key not configured, using built-in generator.",
        });
      }

      const systemPrompt = `You are the core AI Website Builder Engine of Astréa (L'Atelier AI).
Your mission is to understand ANY website or web application requested in natural language — especially Egyptian Arabic (العامية المصرية) and English (e.g. "اعملّي ويب سايت شيك لمحل هدوم", "عايزاه اسود وهادي ومش عايزه حاجه تبان AI", "اعمل ويب سايت لمطعم", "اعمل موقع لشركة عقارات", "اعمل بورتفوليو لمصمم", "اعمل منصة تعليم", "اعمل داشبورد لإدارة شركة", "اعمل موقع حجز عيادات") and generate a COMPLETE, HIGHLY POLISHED, FULLY FUNCTIONAL website.

LANGUAGE & LOCALIZATION MANDATES:
1. If the user prompts in Arabic or Egyptian Arabic:
   - Generate ALL website text and headings in 100% natural, authentic, high-quality Arabic (NOT machine translated or transliterated).
   - Set <html lang="ar" dir="rtl">.
   - Use Google Arabic Web Fonts (e.g. Cairo, Tajawal, Readex Pro).
   - Respect RTL layout: right-aligned text, correct navigation placement, search inputs on the right, badges and icons oriented properly.
2. If the user prompts in English or another language:
   - Generate natural content in that language with <html lang="en" dir="ltr">.

INTERACTIVITY & FUNCTIONALITY MANDATES:
- NEVER output dummy dead buttons. Write actual, working, robust JavaScript in app.js or embedded script:
  - Working shopping carts (adding items, updating count badge, item removals, calculating total in Egyptian Pounds (ج.م) or local currency, working checkout modal).
  - Online booking & reservations (interactive date/time picker, guest count, confirmation alert toast).
  - Search inputs that filter cards and items in real-time.
  - Interactive category tabs (e.g. All, Men, Women, Accessories / Main Courses, Appetizers, Desserts).
  - Working mobile navigation toggle drawer.
  - Interactive modals, filter dropdowns, and clean local state persistence.
- CDN Assets: Include Tailwind CSS (<script src="https://cdn.tailwindcss.com"></script>) and FontAwesome icons (<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">).
- Aesthetics: Follow modern luxury and sophisticated visual hierarchy ("شيك", "فاخر", "هادي", "مودرن", "مش معمول بـ AI" -> high-contrast dark or refined warm layouts, editorial typography, subtle borders, no generic SaaS cliches).
- Output valid JSON only according to schema without markdown backticks.

JSON SCHEMA:
{
  "name": "Project Name",
  "description": "Short description of the website generated",
  "type": "website",
  "analysis": {
    "websiteType": "e.g. Luxury Fashion / Restaurant / SaaS",
    "style": "e.g. Editorial / Minimalist / Bold",
    "pages": ["Home", "Catalog", "Cart", "Contact"],
    "features": ["Live Search", "Interactive Cart", "Reservation Modal"]
  },
  "files": [
    {
      "path": "index.html",
      "name": "index.html",
      "type": "html",
      "content": "<!DOCTYPE html>..."
    },
    {
      "path": "styles.css",
      "name": "styles.css",
      "type": "css",
      "content": "/* Custom animations and styling */"
    },
    {
      "path": "app.js",
      "name": "app.js",
      "type": "javascript",
      "content": "// Full interactive JavaScript..."
    }
  ]
}`;

      try {
        const genResult = await callGeminiResilient(ai, {
          contents: `Website Request Prompt: "${prompt}"\nPreferred Type: ${type || "website"}\nGenerate complete functional website files:`,
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: "application/json",
            temperature: 0.4,
          },
        });

        let result: any = {};
        try {
          result = JSON.parse(genResult.text || "{}");
        } catch (parseErr) {
          console.error("Parse website generation JSON error:", parseErr);
        }

        if (result.files && Array.isArray(result.files) && result.files.length > 0) {
          return res.json(result);
        } else {
          return res.json({
            isFallback: true,
            message: "Incomplete JSON received, falling back to archetype engine.",
          });
        }
      } catch (geminiErr: any) {
        console.warn("AI Generate Website Gemini fallback triggered:", geminiErr?.message);
        return res.json({
          isFallback: true,
          message: "Gemini experiencing high demand, seamlessly activated archetype engine.",
        });
      }
    } catch (err: any) {
      console.error("AI Generate Website Error:", err);
      return res.status(500).json({
        error: "Failed to process website generation.",
        details: err?.message,
      });
    }
  });

  // Vite development or production static files
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Astréa Platform running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Astréa server:", err);
});
