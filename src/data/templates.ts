import { Template } from '../types';

export const STARTER_TEMPLATES: Template[] = [
  {
    id: 'saas-dashboard',
    title: 'منصة تحليلات وإحصائيات ذكية (Nexus Analytics)',
    type: 'webapp',
    category: 'تطبيقات الويب و SaaS',
    badge: 'الأكثر استخداماً',
    description: 'لوحة تحكم سحابية لمتابعة الإيرادات والمستخدمين مع رسوم بيانية تفاعلية وفلاتر متقدمة.',
    promptExample: 'اعمل SaaS Dashboard لإدارة ومتابعة أداء التطبيقات بالإحصائيات والرسوم البيانية',
    files: [
      {
        id: 'd1',
        path: 'index.html',
        name: 'index.html',
        type: 'html',
        isEntry: true,
        content: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nexus Analytics | لوحة التحليلات الذكية</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style> body { font-family: 'Cairo', sans-serif; } </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col md:flex-row antialiased">
  <!-- Sidebar -->
  <aside class="w-full md:w-64 bg-slate-900/90 border-b md:border-b-0 md:border-l border-slate-800 p-5 flex flex-col justify-between shrink-0">
    <div class="space-y-6">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black">N</div>
        <div>
          <h1 class="font-bold text-white text-base">Nexus SaaS</h1>
          <p class="text-xs text-slate-400">إدارة ومتابعة الأداء</p>
        </div>
      </div>
      <nav class="space-y-1 text-sm">
        <button class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
          <span>📊</span> نظرة عامة
        </button>
        <button class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition">
          <span>⚡</span> النشاط الحي
        </button>
        <button class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition">
          <span>👥</span> المشتركين
        </button>
        <button class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition">
          <span>⚙️</span> الإعدادات
        </button>
      </nav>
    </div>
    <div class="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
      <span>حالة الخادم: مستقر</span>
      <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
    </div>
  </aside>

  <!-- Main Content -->
  <main class="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-white">لوحة الإحصائيات الحية</h2>
        <p class="text-slate-400 text-sm">نظرة شاملة على مؤشرات الأداء والنمو في آخر 30 يوم</p>
      </div>
      <button id="refreshBtn" class="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition">
        تحديث البيانات الآن 🔄
      </button>
    </div>

    <!-- Metrics Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <div class="text-slate-400 text-xs font-semibold">الإيراد الشهري (MRR)</div>
        <div class="text-2xl font-black text-white mt-1">$48,250</div>
        <div class="text-xs text-emerald-400 font-semibold mt-2">↑ +18.4% نمو متسارع</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <div class="text-slate-400 text-xs font-semibold">الاشتراكات النشطة</div>
        <div class="text-2xl font-black text-white mt-1">2,840</div>
        <div class="text-xs text-emerald-400 font-semibold mt-2">↑ +120 مشترك جديد</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <div class="text-slate-400 text-xs font-semibold">معدل التحويل</div>
        <div class="text-2xl font-black text-white mt-1">6.8%</div>
        <div class="text-xs text-emerald-400 font-semibold mt-2">↑ أعلى من المعدل العام</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <div class="text-slate-400 text-xs font-semibold">زمن الاستجابة للـ API</div>
        <div class="text-2xl font-black text-white mt-1">42ms</div>
        <div class="text-xs text-slate-400 font-semibold mt-2">أداء فائق السرعة</div>
      </div>
    </div>

    <!-- Chart & Log Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <div class="flex justify-between items-center mb-4">
          <h3 class="font-bold text-white text-base">معدل الطلبات الأسبوعي (Requests)</h3>
          <span class="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-lg">آخر 7 أيام</span>
        </div>
        <div class="w-full h-56 flex items-end gap-3 pt-6 px-2">
          <div class="flex-1 flex flex-col items-center gap-2">
            <div class="w-full bg-emerald-500/20 hover:bg-emerald-500 rounded-t-lg transition h-28"></div>
            <span class="text-xs text-slate-400">السبت</span>
          </div>
          <div class="flex-1 flex flex-col items-center gap-2">
            <div class="w-full bg-emerald-500/20 hover:bg-emerald-500 rounded-t-lg transition h-36"></div>
            <span class="text-xs text-slate-400">الأحد</span>
          </div>
          <div class="flex-1 flex flex-col items-center gap-2">
            <div class="w-full bg-emerald-500/20 hover:bg-emerald-500 rounded-t-lg transition h-24"></div>
            <span class="text-xs text-slate-400">الاثنين</span>
          </div>
          <div class="flex-1 flex flex-col items-center gap-2">
            <div class="w-full bg-emerald-500/30 hover:bg-emerald-500 rounded-t-lg transition h-44"></div>
            <span class="text-xs text-slate-400">الثلاثاء</span>
          </div>
          <div class="flex-1 flex flex-col items-center gap-2">
            <div class="w-full bg-emerald-500/50 hover:bg-emerald-500 rounded-t-lg transition h-52"></div>
            <span class="text-xs text-slate-400">الأربعاء</span>
          </div>
          <div class="flex-1 flex flex-col items-center gap-2">
            <div class="w-full bg-emerald-500 hover:bg-emerald-400 rounded-t-lg transition h-48"></div>
            <span class="text-xs text-slate-400">الخميس</span>
          </div>
          <div class="flex-1 flex flex-col items-center gap-2">
            <div class="w-full bg-emerald-500/30 hover:bg-emerald-500 rounded-t-lg transition h-32"></div>
            <span class="text-xs text-slate-400">الجمعة</span>
          </div>
        </div>
      </div>

      <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between">
        <h3 class="font-bold text-white text-base mb-3">سجل العمليات الأخير</h3>
        <div id="eventsList" class="space-y-3 text-xs">
          <!-- Populated by JS -->
        </div>
      </div>
    </div>
  </main>

  <script>
    const sampleEvents = [
      { user: 'شركة الفا للتقنية', action: 'ترقية لخطة Enterprise', time: 'منذ 4 دقائق' },
      { user: 'كريم حسام', action: 'إنشاء مفتاح API جديد', time: 'منذ 12 دقيقة' },
      { user: 'منصة تسوق بلس', action: 'سداد الاشتراك السنوي', time: 'منذ 35 دقيقة' },
      { user: 'تطبيق وصّل', action: 'استدعاء 50k requests', time: 'منذ ساعة' }
    ];

    function renderEvents() {
      const list = document.getElementById('eventsList');
      if (!list) return;
      list.innerHTML = sampleEvents.map(e => \`
        <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center justify-between">
          <div>
            <div class="font-bold text-slate-200">\${e.user}</div>
            <div class="text-slate-400 text-[11px]">\${e.action}</div>
          </div>
          <span class="text-slate-500 text-[10px]">\${e.time}</span>
        </div>
      \`).join('');
    }

    document.addEventListener('DOMContentLoaded', () => {
      renderEvents();
      document.getElementById('refreshBtn')?.addEventListener('click', () => {
        sampleEvents.unshift({
          user: 'مستخدم جديد',
          action: 'تسجيل حساب تجريبي Pro',
          time: 'الآن'
        });
        renderEvents();
      });
    });
  </script>
</body>
</html>`,
      },
    ],
  },
  {
    id: 'ai-writing-tool',
    title: 'أداة مساعدة ذكية للمحتوى (Nova AI Writer)',
    type: 'ai_app',
    category: 'تطبيقات الذكاء الاصطناعي',
    badge: 'تطبيق ذكي تفاعلي',
    description: 'أداة كتابة وتلخيص محتوى سريعة بالذكاء الاصطناعي مع قوالب نصوص وخيارات تصدير فورية.',
    promptExample: 'اعمل أداة بالذكاء الاصطناعي لكتابة المقالات والمنشورات وتلخيص النصوص',
    files: [
      {
        id: 'ai1',
        path: 'index.html',
        name: 'index.html',
        type: 'html',
        isEntry: true,
        content: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nova AI Writer | كاتب نوفا الذكي</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
  <style> body { font-family: 'Cairo', sans-serif; } </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col p-4 sm:p-8">
  <div class="max-w-4xl w-full mx-auto space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-slate-800 pb-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 text-lg font-black">✦</div>
        <div>
          <h1 class="text-xl font-bold text-white">Nova AI Writer</h1>
          <p class="text-xs text-slate-400">توليد وصياغة المحتوى الاحترافي بلمسة واحدة</p>
        </div>
      </div>
      <span class="text-xs px-3 py-1 bg-teal-500/10 text-teal-300 border border-teal-500/20 rounded-full font-semibold">Gemini Fast Mode</span>
    </div>

    <!-- Workspace Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Input Panel -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <h2 class="text-sm font-bold text-white">مواصفات المحتوى المطلوب</h2>
        
        <div>
          <label class="text-xs text-slate-400 block mb-1">نوع المحتوى</label>
          <select id="contentType" class="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 outline-none">
            <option value="article">مقال احترافي مع عناوين فرعية</option>
            <option value="social">منشور جذاب للسوشيال ميديا مع هاشتاجات</option>
            <option value="summary">تلخيص سريع للنقاط الجوهرية</option>
            <option value="email">إيميل تسويقي مقنع (Cold Email)</option>
          </select>
        </div>

        <div>
          <label class="text-xs text-slate-400 block mb-1">الموضوع أو الفكرة الرئيسية</label>
          <textarea id="promptInput" rows="5" placeholder="مثال: اكتب مقال عن أهمية منصات الـ No-Code وتوفير الوقت للمطورين..." class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 outline-none resize-none focus:border-teal-500"></textarea>
        </div>

        <button id="generateBtn" class="w-full py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg shadow-teal-500/10">
          توليد المحتوى الآن ⚡
        </button>
      </div>

      <!-- Output Panel -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-center justify-between mb-3">
            <h2 class="text-sm font-bold text-white">المحتوى المُولد</h2>
            <button id="copyBtn" class="text-xs text-teal-400 hover:text-teal-300 font-semibold">نسخ النص 📋</button>
          </div>
          <div id="outputContent" class="bg-slate-950 border border-slate-800/80 rounded-xl p-4 min-h-[220px] text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[300px]">
            اكتب فكرتك واضغط "توليد المحتوى" للحصول على نص متناسق وفوري.
          </div>
        </div>

        <div class="text-[11px] text-slate-500 border-t border-slate-800/70 pt-3">
          جاهز للتصدير والتضمين في مقالاتك ومشاريعك.
        </div>
      </div>
    </div>
  </div>

  <script>
    const sampleOutputs = {
      article: '### مستقبل تطوير البرمجيات السريعة\\n\\nيشهد عالم التقنية نقلة نوعية في أدوات الإنتاجية. بفضل حلول الذكاء الاصطناعي، أصبح بإمكان المطورين تحويل الأفكار الأولية إلى نماذج حية ومواقع كاملة في ثوانٍ معدودة.\\n\\n**أهم المزايا:**\\n1. تسريع دورة التطوير بنسبة 70%\\n2. كود نظيف وقابل للتعديل\\n3. تركيز أكبر على تجربة المستخدم.',
      social: '🚀 ثورة جديدة في بناء البرمجيات!\\n\\nمنصات التطوير الذكية بتوفر عليك أيام من العمل المتكرر. جرب تحول فكرتك لتطبيق كامل بضغطة زر واحدة فقط.\\n\\n#برمجة #ذكاء_اصطناعي #تطوير #تقنية',
      summary: '📌 **خلاصة سريعة:**\\n- الذكاء الاصطناعي يرفع كفاءة كتابة الكود وبناء الواجهات.\\n- تقليل الوقت الضائع في البنية التحتية المتكررة.\\n- النتائج فورية وقابلة للتخصيص الكامل.',
      email: 'مرحباً،\\n\\nهل تبحث عن طريقة لتسريع إطلاق مشروعك القادم بدون استهلاك أسابيع من التطوير اليدوي؟\\n\\nيسرنا دعوتك لتجربة منصتنا الذكية التي تحول الأفكار إلى منتجات رقمية فورية.\\n\\nتحياتنا،\\nفريق العمل'
    };

    document.getElementById('generateBtn')?.addEventListener('click', () => {
      const type = document.getElementById('contentType').value;
      const prompt = document.getElementById('promptInput').value;
      const out = document.getElementById('outputContent');
      
      out.innerHTML = '<span class="text-teal-400 animate-pulse">جاري صياغة المحتوى بالذكاء الاصطناعي...</span>';
      
      setTimeout(() => {
        const text = sampleOutputs[type] || 'تم توليد المحتوى بنجاح!';
        out.innerHTML = text.replace(/\\n/g, '<br>');
      }, 500);
    });

    document.getElementById('copyBtn')?.addEventListener('click', () => {
      const text = document.getElementById('outputContent').innerText;
      navigator.clipboard.writeText(text);
      alert('تم نسخ المحتوى للحافظة بنجاح!');
    });
  </script>
</body>
</html>`,
      },
    ],
  },
  {
    id: 'space-survivor-game',
    title: 'لعبة صائد النجوم 2D (Star Defender)',
    type: 'game',
    category: 'ألعاب المتصفح',
    badge: 'لعبة 60fps كاملة',
    description: 'لعبة أركيد تفاعلية تعتمد على HTML5 Canvas مع تحكم بالماوس واللمس ونظام نقاط ومؤثرات.',
    promptExample: 'اعمل لعبة ألغاز أو أركيد تفاعلية سريعة بالكانفاس واللمس',
    files: [
      {
        id: 'g1',
        path: 'index.html',
        name: 'index.html',
        type: 'html',
        isEntry: true,
        content: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Star Defender | حامي النجوم</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Cairo', sans-serif; }
    canvas { touch-action: none; }
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col items-center justify-center p-4">
  <div class="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl space-y-3">
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-slate-800 pb-2">
      <div>
        <h1 class="text-lg font-black text-emerald-400">Star Defender</h1>
        <p class="text-xs text-slate-400">التقط الكرات الزمردية وتفادى النيازك الحمراء</p>
      </div>
      <div class="flex items-center gap-3 text-sm">
        <div class="bg-slate-950 px-3 py-1 rounded-lg border border-slate-800 font-bold">
          النقاط: <span id="scoreText" class="text-emerald-400">0</span>
        </div>
      </div>
    </div>

    <!-- Canvas Container -->
    <div class="relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex justify-center">
      <canvas id="gameCanvas" width="400" height="420" class="block w-full h-[400px]"></canvas>
      <div id="startOverlay" class="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center gap-3">
        <div class="text-2xl font-black text-white">جاهز للتحدي؟</div>
        <p class="text-xs text-slate-400 text-center max-w-xs">حرك السفينة بالماوس أو بالسحب على الموبايل لجمع النقاط.</p>
        <button id="startBtn" class="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition">
          ابدأ اللعب 🚀
        </button>
      </div>
    </div>

    <div class="text-center text-[11px] text-slate-500">
      تحكم سلس بالماوس أو باللمس على جميع الأجهزة
    </div>
  </div>

  <script src="game.js"></script>
</body>
</html>`,
      },
      {
        id: 'g2',
        path: 'game.js',
        name: 'game.js',
        type: 'javascript',
        content: `const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreText = document.getElementById('scoreText');
const startOverlay = document.getElementById('startOverlay');
const startBtn = document.getElementById('startBtn');

let player = { x: 200, y: 360, size: 24, speed: 6 };
let items = [];
let score = 0;
let isPlaying = false;
let animationId = null;

function resetGame() {
  player.x = canvas.width / 2;
  items = [];
  score = 0;
  if (scoreText) scoreText.textContent = score;
}

function spawnItem() {
  if (!isPlaying) return;
  const isEnemy = Math.random() < 0.4;
  items.push({
    x: Math.random() * (canvas.width - 20) + 10,
    y: -10,
    size: isEnemy ? 18 : 14,
    speed: Math.random() * 2 + 2.5,
    isEnemy: isEnemy
  });
}

let spawnTimer = null;

function startGame() {
  resetGame();
  isPlaying = true;
  if (startOverlay) startOverlay.classList.add('hidden');
  clearInterval(spawnTimer);
  spawnTimer = setInterval(spawnItem, 700);
  loop();
}

function gameOver() {
  isPlaying = false;
  clearInterval(spawnTimer);
  cancelAnimationFrame(animationId);
  if (startOverlay) {
    startOverlay.classList.remove('hidden');
    startOverlay.querySelector('div').textContent = 'انتهت اللعبة! نقاطك: ' + score;
    startBtn.textContent = 'العب مرة تانية 🔄';
  }
}

function update() {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    it.y += it.speed;

    const dist = Math.hypot(it.x - player.x, it.y - player.y);
    if (dist < (it.size + player.size) / 2) {
      if (it.isEnemy) {
        gameOver();
        return;
      } else {
        score += 10;
        if (scoreText) scoreText.textContent = score;
        items.splice(i, 1);
        continue;
      }
    }

    if (it.y > canvas.height + 20) {
      items.splice(i, 1);
    }
  }
}

function draw() {
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  for (let i = 0; i < 20; i++) {
    ctx.fillRect((i * 37) % canvas.width, (Date.now() / 20 + i * 20) % canvas.height, 2, 2);
  }

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.moveTo(0, -player.size);
  ctx.lineTo(player.size / 1.4, player.size / 1.4);
  ctx.lineTo(-player.size / 1.4, player.size / 1.4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  items.forEach(it => {
    ctx.beginPath();
    ctx.arc(it.x, it.y, it.size / 2, 0, Math.PI * 2);
    ctx.fillStyle = it.isEnemy ? '#ef4444' : '#34d399';
    ctx.fill();
    ctx.shadowBlur = 10;
    ctx.shadowColor = it.isEnemy ? '#ef4444' : '#10b981';
  });
  ctx.shadowBlur = 0;
}

function loop() {
  if (!isPlaying) return;
  update();
  draw();
  animationId = requestAnimationFrame(loop);
}

function setPlayerPos(clientX) {
  const rect = canvas.getBoundingClientRect();
  const scale = canvas.width / rect.width;
  player.x = (clientX - rect.left) * scale;
  player.x = Math.max(player.size, Math.min(canvas.width - player.size, player.x));
}

canvas.addEventListener('mousemove', (e) => {
  if (isPlaying) setPlayerPos(e.clientX);
});

canvas.addEventListener('touchmove', (e) => {
  if (isPlaying && e.touches.length > 0) {
    setPlayerPos(e.touches[0].clientX);
    e.preventDefault();
  }
}, { passive: false });

startBtn?.addEventListener('click', startGame);`,
      },
    ],
  },
  {
    id: 'food-delivery-app',
    title: 'تطبيق توصيل وخدمات (Bite Express)',
    type: 'mobile',
    category: 'تطبيقات الموبايل',
    badge: 'شاشات موبايل تفاعلية',
    description: 'واجهة تطبيق توصيل سريع بتصميم شاشة الهاتف، قوائم الوجبات، واختيار العناوين وتتبع الطلب.',
    promptExample: 'اعمل تطبيق لطلب الأكل وتوصيل الوجبات على شاشات الموبايل',
    files: [
      {
        id: 'fd1',
        path: 'index.html',
        name: 'index.html',
        type: 'html',
        isEntry: true,
        content: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bite Express | بايت لتوصيل الطعام</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
  <style> body { font-family: 'Cairo', sans-serif; } </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex justify-center items-center p-2 sm:p-6">
  <div class="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[740px]">
    <!-- Mobile Status Bar -->
    <div class="h-8 bg-slate-950 px-6 flex justify-between items-center text-xs text-slate-400">
      <span>09:41</span>
      <div class="flex gap-1.5 items-center">
        <span>📶</span> <span>🔋 98%</span>
      </div>
    </div>

    <!-- App Header -->
    <div class="p-4 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between">
      <div>
        <div class="text-[11px] text-slate-400">التوصيل إلى 📍</div>
        <div class="text-sm font-bold text-white">المعادي، شارع النصر، القاهرة</div>
      </div>
      <div class="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
        🍔
      </div>
    </div>

    <!-- Scrollable Content -->
    <div class="flex-1 overflow-y-auto p-4 space-y-4">
      <div class="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 flex items-center gap-2 text-xs text-slate-400">
        <span>🔍</span>
        <input type="text" placeholder="بتدور على أكلة إيه النهاردة؟" class="bg-transparent w-full outline-none text-slate-200">
      </div>

      <div class="flex gap-2 overflow-x-auto pb-1 text-xs">
        <span class="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold shrink-0">🔥 الكل</span>
        <span class="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 shrink-0">🍕 بيتزا</span>
        <span class="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 shrink-0">🍔 برجر</span>
        <span class="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 shrink-0">🥗 صحي</span>
      </div>

      <div class="space-y-3">
        <div class="bg-slate-950/70 border border-slate-800 rounded-2xl p-3 flex gap-3 items-center">
          <div class="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center text-3xl shrink-0">🍔</div>
          <div class="flex-1">
            <h4 class="font-bold text-sm text-white">سموكي تريبل برجر</h4>
            <p class="text-[11px] text-slate-400 line-clamp-1">لحم بقري مشوي مع جبنة شيدر وصوص مدخن</p>
            <div class="flex justify-between items-center mt-2">
              <span class="text-emerald-400 font-bold text-xs">165 ج.م</span>
              <button onclick="orderItem('سموكي برجر', 165)" class="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 rounded-lg text-xs font-bold transition">+ طلب</button>
            </div>
          </div>
        </div>

        <div class="bg-slate-950/70 border border-slate-800 rounded-2xl p-3 flex gap-3 items-center">
          <div class="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center text-3xl shrink-0">🍕</div>
          <div class="flex-1">
            <h4 class="font-bold text-sm text-white">بيتزا ترافل سوبريم</h4>
            <p class="text-[11px] text-slate-400 line-clamp-1">عجينة نابولية مع فطر وزيت الترافل الإيطالي</p>
            <div class="flex justify-between items-center mt-2">
              <span class="text-emerald-400 font-bold text-xs">220 ج.م</span>
              <button onclick="orderItem('بيتزا ترافل', 220)" class="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 rounded-lg text-xs font-bold transition">+ طلب</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Active Order Tracker Bar -->
    <div id="orderStatusBox" class="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs">
      <div class="flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span id="orderStatusLabel" class="text-slate-300 font-semibold">لا يوجد طلبات جارية</span>
      </div>
      <span id="orderAmount" class="font-black text-emerald-400">0 ج.م</span>
    </div>
  </div>

  <script>
    function orderItem(name, price) {
      const label = document.getElementById('orderStatusLabel');
      const amount = document.getElementById('orderAmount');
      if (label) label.textContent = 'جاري تحضير: ' + name;
      if (amount) amount.textContent = price + ' ج.م';
      alert('تم إضافة ' + name + ' للطلب بنجاح!');
    }
  </script>
</body>
</html>`,
      },
    ],
  },
];
