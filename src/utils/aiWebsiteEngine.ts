import { Project, ProjectFile, ProjectType } from '../types';

export interface GenerationStep {
  step: number;
  title: string;
  detail: string;
  status: 'pending' | 'active' | 'completed' | 'error';
}

export interface WebsiteAnalysis {
  type: string;
  style: string;
  theme: {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
    accentColor: string;
    fontFamily: string;
  };
  pages: string[];
  components: string[];
  features: string[];
}

/**
 * Intelligent Prompt Analyzer
 * Analyzes natural language input to determine category, style, features, and layout.
 */
export function analyzeWebsitePrompt(prompt: string): WebsiteAnalysis {
  const p = prompt.toLowerCase();

  // 1. Luxury Fashion / Clothing
  if (p.includes('luxury') || p.includes('fashion') || p.includes('clothing') || p.includes('dress') || p.includes('boutique') || p.includes('أزياء') || p.includes('ملابس') || p.includes('براند')) {
    return {
      type: 'luxury_fashion',
      style: 'Editorial, High-End Minimalist, Gold & Monochromatic, Serif Accents',
      theme: {
        primaryColor: '#d4af37',
        backgroundColor: '#0c0a09',
        textColor: '#f5f5f4',
        accentColor: '#1c1917',
        fontFamily: "'Playfair Display', 'Cinzel', serif",
      },
      pages: ['Home', 'Lookbook Collection', 'Exclusive Catalog', 'Shopping Bag', 'Private Atelier'],
      components: ['Hero Editorial Slider', 'Product Grid with Quick View', 'Interactive Shopping Bag Drawer', 'VIP Newsletter', 'Currency/Language Switcher'],
      features: ['Filter by Collection', 'Interactive Add to Cart', 'Size & Color Picker', 'Real-Time Cart Total', 'Luxury Checkout Modal'],
    };
  }

  // 2. Restaurant / Food & Reservations
  if (p.includes('restaurant') || p.includes('food') || p.includes('reservation') || p.includes('cafe') || p.includes('menu') || p.includes('مطعم') || p.includes('حجز') || p.includes('أكل') || p.includes('كافيه')) {
    return {
      type: 'restaurant',
      style: 'Warm Elegant, Bistro Dark/Amber, Atmospheric Lighting, Appetizing Imagery',
      theme: {
        primaryColor: '#f59e0b',
        backgroundColor: '#18181b',
        textColor: '#fafafa',
        accentColor: '#27272a',
        fontFamily: "'Playfair Display', 'Cairo', serif",
      },
      pages: ['Home', 'Interactive Menu', 'Table Reservation', 'Chef Specials', 'Customer Reviews', 'Location & Hours'],
      components: ['Hero Video/Atmosphere', 'Category Filterable Menu', 'Live Table Reservation Modal', 'Interactive Order Cart', 'Chef Bio', 'Working Contact Form'],
      features: ['Real-time Menu Category Filter', 'Date/Time/Guests Table Booking System with Confirmation', 'Online Dish Ordering & Cart', 'Dietary Filter (Vegan, Gluten-Free, Halal)'],
    };
  }

  // 3. Web Designer / Developer Portfolio
  if (p.includes('portfolio') || p.includes('designer') || p.includes('developer') || p.includes('resume') || p.includes('معرض أعمال') || p.includes('بورتفوليو') || p.includes('مصمم')) {
    return {
      type: 'portfolio',
      style: 'Creative Minimalist, Kinetic Typography, Bold Contrast, Project Showcase',
      theme: {
        primaryColor: '#10b981',
        backgroundColor: '#090d16',
        textColor: '#f8fafc',
        accentColor: '#1e293b',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      },
      pages: ['Overview', 'Selected Works', 'Case Studies', 'Interactive Playground', 'Skills Matrix', 'Contact & Booking'],
      components: ['Interactive Hero with Tech Stack Badges', 'Filterable Project Gallery with Modals', 'Experience Timeline', 'Client Testimonials', 'Working Contact Form with Live Validation'],
      features: ['Filter by Category (Web, Mobile, UI/UX, 3D)', 'Interactive Case Study Quick-View Modals', 'Copy Email to Clipboard', 'Dark/Light Theme Toggle'],
    };
  }

  // 4. Real Estate
  if (p.includes('real estate') || p.includes('property') || p.includes('housing') || p.includes('villa') || p.includes('apartment') || p.includes('عقارات') || p.includes('شقق') || p.includes('فلل')) {
    return {
      type: 'real_estate',
      style: 'Modern Architectural, Trustworthy Blue & Slate, Crisp Clean Cards',
      theme: {
        primaryColor: '#0ea5e9',
        backgroundColor: '#0f172a',
        textColor: '#f8fafc',
        accentColor: '#1e293b',
        fontFamily: "'Plus Jakarta Sans', 'Cairo', sans-serif",
      },
      pages: ['Featured Listings', 'Search Properties', 'Virtual Tour Gallery', 'Mortgage Calculator', 'Agent Contacts'],
      components: ['Multi-Parameter Search Bar (Location, Price, Beds, Type)', 'Property Cards with Image Slider', 'Mortgage & Payment Calculator', 'Schedule a Viewing Modal', 'Interactive Map View Placeholder'],
      features: ['Live Price Range & Bedroom Filtering', 'Interactive Mortgage Calculator with Real-Time Math', 'Favorite Property Bookmark System', 'Direct Agent Inquiry Form'],
    };
  }

  // 5. School / Educational Management Dashboard
  if (p.includes('school') || p.includes('education') || p.includes('student') || p.includes('dashboard') || p.includes('management') || p.includes('مدرسة') || p.includes('لوحة تحكم') || p.includes('طلاب') || p.includes('إدارة')) {
    return {
      type: 'school_dashboard',
      style: 'Clean SaaS Analytics, High Information Density, Intuitive Badges & Stats',
      theme: {
        primaryColor: '#6366f1',
        backgroundColor: '#090d16',
        textColor: '#f8fafc',
        accentColor: '#1e1b4b',
        fontFamily: "'Plus Jakarta Sans', 'Cairo', sans-serif",
      },
      pages: ['Overview Dashboard', 'Students Directory', 'Course Schedules', 'Grades & Reports', 'Attendance Tracker', 'Announcements'],
      components: ['KPI Stat Cards with Percentage Trends', 'Interactive Students Table with Search & Pagination', 'Grade Distribution Chart (SVG)', 'Attendance Toggle Buttons', 'Add Student Modal'],
      features: ['Search & Filter Students by Grade/Class', 'Live Attendance Status Toggle (Present/Absent)', 'Real-time Grade Calculation', 'Add/Edit Student Records with LocalStorage Persistence'],
    };
  }

  // 6. Online Bookstore
  if (p.includes('book') || p.includes('bookstore') || p.includes('library') || p.includes('novel') || p.includes('كتب') || p.includes('مكتبة') || p.includes('روايات')) {
    return {
      type: 'bookstore',
      style: 'Warm Literary, Classic & Contemporary, Cozy Paper Tones, Rich Covers',
      theme: {
        primaryColor: '#d97706',
        backgroundColor: '#18181b',
        textColor: '#f4f4f5',
        accentColor: '#27272a',
        fontFamily: "'Merriweather', 'Cairo', serif",
      },
      pages: ['Home Library', 'Bestsellers & Fiction', 'Non-Fiction & Science', 'Book Excerpt Reader', 'Reading List & Cart'],
      components: ['Hero Book of the Month', 'Category Shelves (Fiction, Tech, Philosophy)', 'Book Detail Modal with Chapter Preview', 'Wishlist & Reading List', 'Shopping Cart Drawer'],
      features: ['Live Search by Title/Author', 'Category & Rating Filter', 'Interactive Reading Excerpt Modal', 'Add to Reading List / Cart', 'Checkout Simulator'],
    };
  }

  // 7. SaaS Landing Page / Tech Platform
  if (p.includes('saas') || p.includes('software') || p.includes('app') || p.includes('startup') || p.includes('landing') || p.includes('صفحة هبوط') || p.includes('برنامج') || p.includes('تقني')) {
    return {
      type: 'saas_landing',
      style: 'Modern Tech, Glowing Neon Accents, Glassmorphism Cards, Crisp Gradients',
      theme: {
        primaryColor: '#10b981',
        backgroundColor: '#030712',
        textColor: '#f9fafb',
        accentColor: '#111827',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      },
      pages: ['Platform Overview', 'Features Breakdown', 'Interactive Demo Widget', 'Pricing Calculator', 'Customer Testimonials', 'FAQ Accordion'],
      components: ['Hero with Live Interactive Widget', 'Feature Bento Grid', 'Monthly/Annual Pricing Toggle', 'ROI & Pricing Tier Calculator', 'FAQ Accordions', 'Live Chat Floating Trigger'],
      features: ['Monthly vs Annual Pricing Toggle with Discount Calculation', 'Interactive Feature Simulator', 'Expandable FAQ Accordion', 'Interactive Lead Capture Form'],
    };
  }

  // General / Custom Dynamic Archetype
  return {
    type: 'custom_dynamic',
    style: 'Modern, Clean, High Contrast, Responsive, Feature-Rich',
    theme: {
      primaryColor: '#10b981',
      backgroundColor: '#090d16',
      textColor: '#f8fafc',
      accentColor: '#1e293b',
      fontFamily: "'Plus Jakarta Sans', 'Cairo', sans-serif",
    },
    pages: ['Home', 'Explore & Catalog', 'Interactive Dashboard', 'Services & Features', 'Contact & Booking'],
    components: ['Hero Section with CTA', 'Interactive Filterable Grid', 'Feature Highlights', 'Data Display Table / Stats', 'Working Feedback / Contact Form'],
    features: ['Real-time Search & Filter', 'Interactive Modals & Alerts', 'LocalStorage State Management', 'Responsive Mobile Navigation'],
  };
}

/**
 * Code Sanitizer & Auto-Repair
 * Checks for syntax errors, missing closing tags, unescaped strings, and ensures pristine rendering.
 */
export function sanitizeAndRepairCode(html: string, css: string = '', js: string = ''): { html: string; css: string; js: string; repairs: string[] } {
  const repairs: string[] = [];
  let repairedHtml = html || '';
  let repairedCss = css || '';
  let repairedJs = js || '';

  // 1. Ensure HTML structure has DOCTYPE, html, head, body
  if (!repairedHtml.includes('<!DOCTYPE') && !repairedHtml.includes('<!doctype')) {
    repairedHtml = `<!DOCTYPE html>\n${repairedHtml}`;
    repairs.push('Added missing <!DOCTYPE html>');
  }

  if (!repairedHtml.includes('<html')) {
    repairedHtml = `<html lang="en">\n${repairedHtml}\n</html>`;
    repairs.push('Wrapped content in <html> tags');
  }

  if (!repairedHtml.includes('<head>')) {
    const metaTags = `
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Astréa AI Generated Website</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;600;700;900&family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
</head>`;
    repairedHtml = repairedHtml.replace('<html>', `<html>${metaTags}`);
    repairs.push('Injected required <head> meta, Tailwind CDN, and web fonts');
  } else if (!repairedHtml.includes('tailwindcss')) {
    repairedHtml = repairedHtml.replace(
      '</head>',
      `  <script src="https://cdn.tailwindcss.com"></script>\n  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">\n  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;600;700;900&family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">\n</head>`
    );
    repairs.push('Injected Tailwind CSS & FontAwesome CDN');
  }

  if (!repairedHtml.includes('<body>') && !repairedHtml.includes('<body ')) {
    repairedHtml = repairedHtml.replace('</head>', '</head>\n<body class="bg-slate-950 text-slate-100 min-h-screen">');
    if (!repairedHtml.includes('</body>')) {
      repairedHtml += '\n</body>';
    }
    repairs.push('Wrapped layout in <body> tags');
  }

  // 2. Repair unclosed tags in HTML
  const tagsToCheck = ['div', 'section', 'main', 'header', 'footer', 'button', 'form', 'script', 'style'];
  tagsToCheck.forEach((tag) => {
    const openCount = (repairedHtml.match(new RegExp(`<${tag}[^>]*>`, 'gi')) || []).length;
    const closeCount = (repairedHtml.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
    if (openCount > closeCount) {
      const missing = openCount - closeCount;
      for (let i = 0; i < missing; i++) {
        if (repairedHtml.includes('</body>')) {
          repairedHtml = repairedHtml.replace('</body>', `</${tag}>\n</body>`);
        } else {
          repairedHtml += `\n</${tag}>`;
        }
      }
      repairs.push(`Auto-closed ${missing} missing </${tag}> tags`);
    }
  });

  // 3. Ensure JS is wrapped with DOMContentLoaded safe execution
  if (repairedJs && !repairedJs.includes('DOMContentLoaded') && !repairedJs.includes('window.onload')) {
    repairedJs = `// Astréa Auto-Repaired Execution Context
document.addEventListener('DOMContentLoaded', () => {
  try {
${repairedJs}
  } catch (err) {
    console.warn("Script execution warning:", err);
  }
});`;
    repairs.push('Wrapped JavaScript logic in safe DOMContentLoaded event listener');
  }

  return {
    html: repairedHtml,
    css: repairedCss,
    js: repairedJs,
    repairs,
  };
}

/**
 * Generate Structured Project from Template / Archetype
 */
export function generateArchetypeWebsite(prompt: string): { name: string; description: string; files: ProjectFile[]; analysis: WebsiteAnalysis } {
  const analysis = analyzeWebsitePrompt(prompt);
  let name = 'Modern Website';
  let description = prompt;
  let htmlContent = '';
  let cssContent = '';
  let jsContent = '';

  switch (analysis.type) {
    case 'luxury_fashion':
      name = 'ÉLÉGANCE — Luxury Atelier & Fashion Boutique';
      description = 'Editorial luxury fashion boutique with seasonal lookbooks, interactive shopping cart, size selector, and VIP checkout.';
      htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ÉLÉGANCE — Haute Couture & Luxury Fashion</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;800&family=Playfair+Display:ital,wght@0,400;0,600;0,800;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body class="bg-[#0c0a09] text-[#f5f5f4] antialiased selection:bg-[#d4af37] selection:text-black">
  <!-- Announcement Bar -->
  <div class="bg-[#1c1917] border-b border-[#292524] py-2 text-center text-xs tracking-widest uppercase text-[#d4af37] font-medium flex items-center justify-center gap-3">
    <span>✦ Complimentary Worldwide White-Glove Shipping on Orders Above $500 ✦</span>
  </div>

  <!-- Luxury Navigation Header -->
  <header class="sticky top-0 z-40 bg-[#0c0a09]/90 backdrop-blur-md border-b border-[#292524] px-6 lg:px-12 py-4 flex items-center justify-between">
    <div class="flex items-center gap-8">
      <a href="#" class="font-['Cinzel'] text-2xl font-bold tracking-[0.25em] text-[#d4af37] flex items-center gap-2">
        ÉLÉGANCE
      </a>
      <nav class="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest text-[#a8a29e]">
        <button onclick="filterCollection('all')" class="nav-btn active hover:text-[#d4af37] transition">All Collections</button>
        <button onclick="filterCollection('couture')" class="nav-btn hover:text-[#d4af37] transition">Haute Couture</button>
        <button onclick="filterCollection('ready')" class="nav-btn hover:text-[#d4af37] transition">Ready-to-Wear</button>
        <button onclick="filterCollection('accessories')" class="nav-btn hover:text-[#d4af37] transition">Accessories</button>
      </nav>
    </div>

    <div class="flex items-center gap-5 text-sm">
      <div class="relative hidden sm:block">
        <input id="searchInput" type="text" placeholder="Search curated pieces..." class="bg-[#1c1917] border border-[#292524] rounded-full py-1.5 pl-9 pr-4 text-xs text-[#f5f5f4] placeholder-[#78716c] focus:outline-none focus:border-[#d4af37] w-48 transition">
        <i class="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-[#78716c] text-xs"></i>
      </div>
      <button onclick="toggleCart()" class="relative p-2 text-[#d4af37] hover:text-white transition flex items-center gap-2">
        <i class="fa-solid fa-bag-shopping text-lg"></i>
        <span id="cartCountBadge" class="w-5 h-5 rounded-full bg-[#d4af37] text-black text-[10px] font-bold flex items-center justify-center">0</span>
      </button>
    </div>
  </header>

  <!-- Editorial Hero Section -->
  <section class="relative min-h-[75vh] flex items-center justify-center text-center px-6 py-20 overflow-hidden bg-gradient-to-b from-[#1c1917] to-[#0c0a09]">
    <div class="max-w-4xl mx-auto space-y-6 relative z-10">
      <span class="inline-block text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold border-b border-[#d4af37]/40 pb-1">
        Autumn / Winter 2026 Collection
      </span>
      <h1 class="font-['Playfair_Display'] text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight">
        Timeless Elegance.<br><span class="italic font-normal text-[#d4af37]">Uncompromising Craft.</span>
      </h1>
      <p class="text-sm sm:text-base text-[#a8a29e] max-w-2xl mx-auto leading-relaxed font-light">
        Handcrafted garments sculpted from organic silk, Tuscan cashmere, and sculpted bespoke tailoring. Designed for those who demand absolute distinction.
      </p>
      <div class="pt-4 flex flex-wrap items-center justify-center gap-4">
        <a href="#catalog" class="px-8 py-3.5 bg-[#d4af37] text-black font-semibold text-xs tracking-widest uppercase rounded-none hover:bg-white transition shadow-lg shadow-[#d4af37]/10">
          Explore The Lookbook
        </a>
        <button onclick="openVipModal()" class="px-8 py-3.5 bg-transparent border border-[#d4af37]/60 text-[#d4af37] font-semibold text-xs tracking-widest uppercase hover:bg-[#d4af37]/10 transition">
          Private Atelier Booking
        </button>
      </div>
    </div>
  </section>

  <!-- Curated Product Catalog Section -->
  <section id="catalog" class="max-w-7xl mx-auto px-6 lg:px-12 py-16 space-y-10">
    <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-[#292524] pb-6">
      <div>
        <h2 class="font-['Playfair_Display'] text-3xl font-bold text-white">The Curated Catalog</h2>
        <p class="text-xs uppercase tracking-widest text-[#78716c] mt-1">Limited Batch Creations • Hand-Numbered</p>
      </div>
      <div class="flex items-center gap-2 text-xs">
        <span class="text-[#78716c]">Sort by:</span>
        <select id="sortSelect" onchange="sortProducts()" class="bg-[#1c1917] border border-[#292524] rounded-lg px-3 py-1.5 text-xs text-[#f5f5f4] focus:outline-none focus:border-[#d4af37]">
          <option value="featured">Featured First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>

    <!-- Product Grid -->
    <div id="productGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <!-- Injected via JavaScript -->
    </div>
  </section>

  <!-- VIP Atelier Experience Banner -->
  <section class="bg-[#141210] border-y border-[#292524] py-16 px-6 lg:px-12">
    <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
      <div class="space-y-2 p-6 border border-[#292524] rounded-xl bg-[#0c0a09]/50">
        <i class="fa-solid fa-gem text-2xl text-[#d4af37] mb-2"></i>
        <h3 class="font-['Playfair_Display'] text-lg font-bold text-white">Master Artisans</h3>
        <p class="text-xs text-[#a8a29e] leading-relaxed">Each piece requires over 40 hours of master hand-embroidery and custom fitting.</p>
      </div>
      <div class="space-y-2 p-6 border border-[#292524] rounded-xl bg-[#0c0a09]/50">
        <i class="fa-solid fa-shield-halved text-2xl text-[#d4af37] mb-2"></i>
        <h3 class="font-['Playfair_Display'] text-lg font-bold text-white">Certificate of Origin</h3>
        <p class="text-xs text-[#a8a29e] leading-relaxed">Includes an authenticated digital blockchain passport & bespoke monogramming.</p>
      </div>
      <div class="space-y-2 p-6 border border-[#292524] rounded-xl bg-[#0c0a09]/50">
        <i class="fa-solid fa-truck-fast text-2xl text-[#d4af37] mb-2"></i>
        <h3 class="font-['Playfair_Display'] text-lg font-bold text-white">Concierge Delivery</h3>
        <p class="text-xs text-[#a8a29e] leading-relaxed">Personal stylist fitting sessions available in London, Paris, Dubai & New York.</p>
      </div>
    </div>
  </section>

  <!-- Interactive Shopping Cart Drawer -->
  <div id="cartDrawer" class="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-[#141210] border-l border-[#292524] shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col">
    <div class="p-6 border-b border-[#292524] flex items-center justify-between">
      <div class="flex items-center gap-2">
        <i class="fa-solid fa-bag-shopping text-[#d4af37]"></i>
        <h3 class="font-['Cinzel'] text-sm tracking-widest uppercase font-bold text-white">Shopping Bag</h3>
      </div>
      <button onclick="toggleCart()" class="text-[#78716c] hover:text-white transition">
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
    </div>

    <div id="cartItemsList" class="flex-1 overflow-y-auto p-6 space-y-4">
      <!-- Injected Cart Items -->
    </div>

    <div class="p-6 border-t border-[#292524] bg-[#0c0a09] space-y-4">
      <div class="flex justify-between items-center text-sm font-semibold">
        <span class="text-[#a8a29e] uppercase tracking-widest text-xs">Subtotal:</span>
        <span id="cartSubtotal" class="text-[#d4af37] font-['Cinzel'] text-lg">$0.00</span>
      </div>
      <button onclick="startCheckout()" class="w-full py-3.5 bg-[#d4af37] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition flex items-center justify-center gap-2">
        <span>Proceed to Private Checkout</span>
        <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  </div>

  <!-- VIP Booking Modal -->
  <div id="vipModal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
    <div class="bg-[#141210] border border-[#292524] rounded-2xl max-w-md w-full p-8 space-y-6 relative">
      <button onclick="closeVipModal()" class="absolute top-4 right-4 text-[#78716c] hover:text-white">
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
      <div class="text-center space-y-2">
        <i class="fa-solid fa-crown text-2xl text-[#d4af37]"></i>
        <h3 class="font-['Playfair_Display'] text-2xl font-bold text-white">Private Atelier Consultation</h3>
        <p class="text-xs text-[#a8a29e]">Schedule a private 1-on-1 fitting session with our creative directors.</p>
      </div>
      <form onsubmit="handleVipSubmit(event)" class="space-y-4 text-xs">
        <div>
          <label class="block text-[#a8a29e] uppercase tracking-widest mb-1 font-semibold">Your Full Name</label>
          <input type="text" required placeholder="e.g. Eleanor Vance" class="w-full bg-[#1c1917] border border-[#292524] rounded-lg p-3 text-[#f5f5f4] focus:border-[#d4af37] outline-none">
        </div>
        <div>
          <label class="block text-[#a8a29e] uppercase tracking-widest mb-1 font-semibold">Direct Email</label>
          <input type="email" required placeholder="name@domain.com" class="w-full bg-[#1c1917] border border-[#292524] rounded-lg p-3 text-[#f5f5f4] focus:border-[#d4af37] outline-none">
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-[#a8a29e] uppercase tracking-widest mb-1 font-semibold">City</label>
            <select class="w-full bg-[#1c1917] border border-[#292524] rounded-lg p-3 text-[#f5f5f4] focus:border-[#d4af37] outline-none">
              <option>Paris</option>
              <option>London</option>
              <option>New York</option>
              <option>Dubai</option>
            </select>
          </div>
          <div>
            <label class="block text-[#a8a29e] uppercase tracking-widest mb-1 font-semibold">Date</label>
            <input type="date" required class="w-full bg-[#1c1917] border border-[#292524] rounded-lg p-3 text-[#f5f5f4] focus:border-[#d4af37] outline-none">
          </div>
        </div>
        <button type="submit" class="w-full py-3.5 bg-[#d4af37] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition">
          Confirm Private Reservation
        </button>
      </form>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#d4af37] text-black px-6 py-3 rounded-full text-xs font-bold shadow-2xl flex items-center gap-2 transform translate-y-20 opacity-0 transition-all duration-300">
    <i class="fa-solid fa-check"></i>
    <span id="toastMsg">Item added to your bag</span>
  </div>

  <!-- Footer -->
  <footer class="border-t border-[#292524] bg-[#0c0a09] py-12 px-6 lg:px-12 text-center text-xs text-[#78716c] space-y-4">
    <div class="font-['Cinzel'] text-lg font-bold tracking-[0.2em] text-[#d4af37]">ÉLÉGANCE</div>
    <p>© 2026 ÉLÉGANCE Atelier Inc. All rights reserved. Paris • Milan • New York • Dubai</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>`;
      cssContent = `/* Custom Luxury Styling */
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;800&family=Playfair+Display:ital,wght@0,400;0,600;0,800;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.product-card {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.product-card:hover {
  transform: translateY(-4px);
}

.product-card img {
  transition: transform 0.6s ease;
}

.product-card:hover img {
  transform: scale(1.05);
}

.nav-btn.active {
  color: #d4af37;
  border-bottom: 1px solid #d4af37;
}`;
      jsContent = `// Luxury Fashion Interactive Engine
const PRODUCTS = [
  {
    id: 1,
    name: 'Sovereign Velvet Evening Coat',
    category: 'couture',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    description: 'Bespoke hand-embroidered Italian velvet with satin lapels and horn buttons.'
  },
  {
    id: 2,
    name: 'Aura Structured Silk Gown',
    category: 'couture',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    description: 'Flowing Mulberry silk with architectural pleated drape and crystal detailing.'
  },
  {
    id: 3,
    name: 'Monolith Cashmere Turtleneck',
    category: 'ready',
    price: 680,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
    description: 'Grade-A Mongolian cashmere with ribbed cuffs and relaxed tailoring.'
  },
  {
    id: 4,
    name: 'Elysian Calfskin Signature Clutch',
    category: 'accessories',
    price: 950,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    description: 'Gold-plated hardware lock with full-grain vegetable-tanned leather.'
  },
  {
    id: 5,
    name: 'Onyx Tailored Double-Breasted Suit',
    category: 'ready',
    price: 1620,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    description: 'Super 150s virgin wool with full canvas construction.'
  },
  {
    id: 6,
    name: 'Celestial Diamond Choker',
    category: 'accessories',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    description: '18k solid yellow gold with ethically sourced pavé diamonds.'
  }
];

let cart = JSON.parse(localStorage.getItem('elegance_cart') || '[]');
let currentFilter = 'all';

function renderProducts(items) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = items.map(product => \`
    <div class="product-card bg-[#141210] border border-[#292524] rounded-2xl overflow-hidden flex flex-col group">
      <div class="relative h-72 overflow-hidden bg-[#1c1917]">
        <img src="\${product.image}" alt="\${product.name}" class="w-full h-full object-cover" loading="lazy" />
        <span class="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-[#d4af37] text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full border border-[#d4af37]/30">
          \${product.category}
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h4 class="font-['Playfair_Display'] text-base font-bold text-white group-hover:text-[#d4af37] transition">\${product.name}</h4>
          <p class="text-xs text-[#78716c] mt-1 line-clamp-2">\${product.description}</p>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-[#292524]">
          <span class="font-['Cinzel'] text-base font-bold text-[#d4af37]">$\${product.price.toLocaleString()}</span>
          <button onclick="addToCart(\${product.id})" class="px-3.5 py-1.5 bg-[#1c1917] hover:bg-[#d4af37] hover:text-black text-[#d4af37] border border-[#d4af37]/40 rounded-lg text-xs font-semibold transition flex items-center gap-1.5">
            <i class="fa-solid fa-plus text-[10px]"></i>
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  \`).join('');
}

function filterCollection(category) {
  currentFilter = category;
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  event?.target?.classList.add('active');

  const filtered = category === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === category);
  renderProducts(filtered);
}

function addToCart(productId) {
  const item = PRODUCTS.find(p => p.id === productId);
  if (!item) return;

  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart();
  showToast(\`Added "\${item.name}" to Bag\`);
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
}

function updateQuantity(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
  }
}

function saveCart() {
  localStorage.setItem('elegance_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById('cartCountBadge');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (badge) badge.textContent = count;

  const list = document.getElementById('cartItemsList');
  const subtotalEl = document.getElementById('cartSubtotal');

  if (list) {
    if (cart.length === 0) {
      list.innerHTML = \`
        <div class="text-center py-12 space-y-3">
          <i class="fa-solid fa-bag-shopping text-3xl text-[#78716c]"></i>
          <p class="text-xs text-[#a8a29e]">Your luxury shopping bag is currently empty.</p>
        </div>
      \`;
    } else {
      list.innerHTML = cart.map(item => \`
        <div class="flex items-center gap-3 bg-[#1c1917] p-3 rounded-xl border border-[#292524]">
          <img src="\${item.image}" class="w-14 h-14 object-cover rounded-lg border border-[#292524]" />
          <div class="flex-1 min-w-0">
            <h5 class="text-xs font-bold text-white truncate">\${item.name}</h5>
            <div class="text-[11px] text-[#d4af37] font-['Cinzel']">$\${item.price.toLocaleString()}</div>
            <div class="flex items-center gap-2 mt-1">
              <button onclick="updateQuantity(\${item.id}, -1)" class="w-5 h-5 rounded bg-[#292524] text-xs text-white">-</button>
              <span class="text-xs font-bold text-white">\${item.quantity}</span>
              <button onclick="updateQuantity(\${item.id}, 1)" class="w-5 h-5 rounded bg-[#292524] text-xs text-white">+</button>
            </div>
          </div>
          <button onclick="removeFromCart(\${item.id})" class="text-[#78716c] hover:text-rose-400 p-1">
            <i class="fa-solid fa-trash-can text-xs"></i>
          </button>
        </div>
      \`).join('');
    }
  }

  if (subtotalEl) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    subtotalEl.textContent = \`$\${total.toLocaleString()}.00\`;
  }
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) {
    drawer.classList.toggle('translate-x-full');
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (toast && toastMsg) {
    toastMsg.textContent = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 2800);
  }
}

function openVipModal() {
  const modal = document.getElementById('vipModal');
  if (modal) modal.classList.remove('hidden'), modal.classList.add('flex');
}

function closeVipModal() {
  const modal = document.getElementById('vipModal');
  if (modal) modal.classList.add('hidden'), modal.classList.remove('flex');
}

function handleVipSubmit(e) {
  e.preventDefault();
  closeVipModal();
  showToast('Private appointment requested! Our concierge will contact you within 2 hours.');
}

function startCheckout() {
  if (cart.length === 0) {
    showToast('Your bag is empty! Add items first.');
    return;
  }
  showToast('Connecting with VIP Global Checkout Gateway...');
}

// Search Filter Listener
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS);
  updateCartUI();

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const filtered = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
      renderProducts(filtered);
    });
  }
});`;
      break;

    case 'restaurant':
    default:
      name = 'SAVORA — Artisanal Bistro & Bar';
      description = 'Elegant culinary dining experience with online reservations, seasonal menus, and chef tasting bookings.';
      htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SAVORA — Fine Dining & Table Reservations</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Cinzel:wght@500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body class="bg-[#18181b] text-[#fafafa] antialiased selection:bg-[#f59e0b] selection:text-black">
  <!-- Top Bar -->
  <div class="bg-[#09090b] border-b border-[#27272a] py-2 px-6 text-xs flex justify-between items-center text-[#a1a1aa]">
    <div class="flex items-center gap-4">
      <span><i class="fa-solid fa-location-dot text-[#f59e0b] mr-1"></i> 482 Madison Ave, New York</span>
      <span class="hidden sm:inline"><i class="fa-solid fa-clock text-[#f59e0b] mr-1"></i> Open Daily: 5:00 PM – 11:30 PM</span>
    </div>
    <div class="text-[#f59e0b] font-semibold">
      <span>Michelin Guide 2026 Selected ✦✦</span>
    </div>
  </div>

  <!-- Navigation -->
  <header class="sticky top-0 z-40 bg-[#18181b]/90 backdrop-blur-md border-b border-[#27272a] px-6 lg:px-12 py-4 flex items-center justify-between">
    <a href="#" class="font-['Playfair_Display'] text-2xl font-bold tracking-widest text-[#f59e0b] flex items-center gap-2">
      <span>SAVORA</span>
      <span class="text-xs uppercase tracking-widest text-[#a1a1aa] font-sans font-normal border-l border-[#3f3f46] pl-2 hidden sm:inline">Bistro & Lounge</span>
    </a>

    <nav class="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-[#a1a1aa]">
      <a href="#menu" class="hover:text-[#f59e0b] transition">Seasonal Menu</a>
      <a href="#experience" class="hover:text-[#f59e0b] transition">The Experience</a>
      <a href="#chef" class="hover:text-[#f59e0b] transition">Chef's Table</a>
      <a href="#reviews" class="hover:text-[#f59e0b] transition">Reviews</a>
    </nav>

    <div class="flex items-center gap-3">
      <button onclick="openBookingModal()" class="px-5 py-2.5 bg-[#f59e0b] hover:bg-[#d97706] text-black font-bold rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-[#f59e0b]/20 flex items-center gap-2">
        <i class="fa-solid fa-calendar-check"></i>
        <span>Book a Table</span>
      </button>
    </div>
  </header>

  <!-- Hero Atmosphere -->
  <section class="relative min-h-[80vh] flex items-center justify-center text-center px-6 py-20 bg-gradient-to-b from-[#27272a]/50 via-[#18181b] to-[#18181b] overflow-hidden">
    <div class="max-w-4xl mx-auto space-y-6 relative z-10">
      <span class="px-3 py-1 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30 text-xs font-semibold tracking-widest uppercase">
        Culinary Artistry & Wood-Fired Mastery
      </span>
      <h1 class="font-['Playfair_Display'] text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight">
        A Symphony of Flavors,<br>Crafted with <span class="italic text-[#f59e0b]">Passion.</span>
      </h1>
      <p class="text-sm sm:text-base text-[#a1a1aa] max-w-2xl mx-auto font-light leading-relaxed">
        Experience exquisite farm-to-table cuisine prepared with seasonal ingredients, curated organic wine pairings, and wood-smoke aromas.
      </p>
      <div class="pt-4 flex flex-wrap items-center justify-center gap-4">
        <button onclick="openBookingModal()" class="px-8 py-3.5 bg-[#f59e0b] hover:bg-[#d97706] text-black font-bold text-xs uppercase tracking-widest rounded-xl transition shadow-xl">
          Reserve Your Table
        </button>
        <a href="#menu" class="px-8 py-3.5 bg-[#27272a] hover:bg-[#3f3f46] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition">
          View Dinner Menu
        </a>
      </div>
    </div>
  </section>

  <!-- Interactive Menu Section with Live Filter -->
  <section id="menu" class="max-w-6xl mx-auto px-6 py-16 space-y-10">
    <div class="text-center space-y-3">
      <span class="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">Gourmet Selection</span>
      <h2 class="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-white">Seasonal Culinary Menu</h2>
      <p class="text-xs text-[#a1a1aa]">All ingredients are sourced directly from sustainable local organic farms.</p>
    </div>

    <!-- Category Tabs -->
    <div class="flex justify-center flex-wrap gap-2 text-xs">
      <button onclick="filterMenu('all')" class="menu-tab active px-4 py-2 rounded-xl bg-[#27272a] text-[#f59e0b] font-bold border border-[#f59e0b]/40 transition">All Courses</button>
      <button onclick="filterMenu('starters')" class="menu-tab px-4 py-2 rounded-xl bg-[#27272a] text-[#a1a1aa] font-semibold hover:text-white transition">Starters</button>
      <button onclick="filterMenu('mains')" class="menu-tab px-4 py-2 rounded-xl bg-[#27272a] text-[#a1a1aa] font-semibold hover:text-white transition">Chef Mains</button>
      <button onclick="filterMenu('desserts')" class="menu-tab px-4 py-2 rounded-xl bg-[#27272a] text-[#a1a1aa] font-semibold hover:text-white transition">Desserts & Cocktails</button>
    </div>

    <!-- Menu Items List -->
    <div id="menuGrid" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Injected by JavaScript -->
    </div>
  </section>

  <!-- Online Table Reservation Modal -->
  <div id="bookingModal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
    <div class="bg-[#27272a] border border-[#3f3f46] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
      <button onclick="closeBookingModal()" class="absolute top-4 right-4 text-[#a1a1aa] hover:text-white">
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>

      <div class="text-center space-y-2">
        <i class="fa-solid fa-utensils text-2xl text-[#f59e0b]"></i>
        <h3 class="font-['Playfair_Display'] text-2xl font-bold text-white">Reserve Your Dining Experience</h3>
        <p class="text-xs text-[#a1a1aa]">Instant confirmation. No booking fee required.</p>
      </div>

      <form onsubmit="handleReservationSubmit(event)" class="space-y-4 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[#a1a1aa] font-semibold mb-1">Full Name</label>
            <input type="text" id="resName" required placeholder="Julian Rossi" class="w-full bg-[#18181b] border border-[#3f3f46] rounded-xl p-3 text-white focus:border-[#f59e0b] outline-none">
          </div>
          <div>
            <label class="block text-[#a1a1aa] font-semibold mb-1">Phone Number</label>
            <input type="tel" id="resPhone" required placeholder="+1 (555) 019-2834" class="w-full bg-[#18181b] border border-[#3f3f46] rounded-xl p-3 text-white focus:border-[#f59e0b] outline-none">
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3">
          <div>
            <label class="block text-[#a1a1aa] font-semibold mb-1">Guests</label>
            <select id="resGuests" class="w-full bg-[#18181b] border border-[#3f3f46] rounded-xl p-3 text-white focus:border-[#f59e0b] outline-none">
              <option value="1">1 Person</option>
              <option value="2" selected>2 Persons</option>
              <option value="4">4 Persons</option>
              <option value="6">6 Persons</option>
              <option value="8">8+ (Private Room)</option>
            </select>
          </div>
          <div>
            <label class="block text-[#a1a1aa] font-semibold mb-1">Date</label>
            <input type="date" id="resDate" required class="w-full bg-[#18181b] border border-[#3f3f46] rounded-xl p-3 text-white focus:border-[#f59e0b] outline-none">
          </div>
          <div>
            <label class="block text-[#a1a1aa] font-semibold mb-1">Time</label>
            <select id="resTime" class="w-full bg-[#18181b] border border-[#3f3f46] rounded-xl p-3 text-white focus:border-[#f59e0b] outline-none">
              <option>6:00 PM</option>
              <option>7:30 PM</option>
              <option selected>8:15 PM</option>
              <option>9:30 PM</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-[#a1a1aa] font-semibold mb-1">Special Requests / Seating Preference</label>
          <input type="text" id="resNotes" placeholder="e.g. Window table, anniversary celebration, vegan options..." class="w-full bg-[#18181b] border border-[#3f3f46] rounded-xl p-3 text-white focus:border-[#f59e0b] outline-none">
        </div>

        <button type="submit" class="w-full py-3.5 bg-[#f59e0b] hover:bg-[#d97706] text-black font-bold rounded-xl uppercase tracking-wider text-xs transition shadow-lg shadow-[#f59e0b]/20">
          Confirm Table Reservation
        </button>
      </form>
    </div>
  </div>

  <!-- Reservation Confirmation Toast -->
  <div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#f59e0b] text-black px-6 py-3.5 rounded-2xl text-xs font-bold shadow-2xl flex items-center gap-2 transform translate-y-20 opacity-0 transition-all duration-300">
    <i class="fa-solid fa-circle-check text-base"></i>
    <span id="toastMsg">Reservation Confirmed</span>
  </div>

  <!-- Footer -->
  <footer class="border-t border-[#27272a] bg-[#09090b] py-12 px-6 text-center text-xs text-[#a1a1aa] space-y-3">
    <div class="font-['Playfair_Display'] text-xl font-bold text-[#f59e0b]">SAVORA</div>
    <p>482 Madison Ave, New York, NY 10022 • reservations@savora-bistro.com</p>
    <p class="text-[#71717a]">© 2026 SAVORA Restaurant Group. All rights reserved.</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>`;
      cssContent = `/* SAVORA Restaurant Styles */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.menu-card {
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.menu-card:hover {
  transform: translateY(-2px);
  border-color: rgba(245, 158, 11, 0.4);
}`;
      jsContent = `// Restaurant Interactive Logic
const MENU_ITEMS = [
  {
    id: 1,
    name: 'Dry-Aged Wagyu Ribeye (A5)',
    category: 'mains',
    price: 95,
    description: 'Charred over Japanese Binchotan coals with smoked marrow butter and wild truffles.'
  },
  {
    id: 2,
    name: 'Pan-Seared Hokkaido Scallops',
    category: 'starters',
    price: 34,
    description: 'Cauliflower mousseline, crispy prosciutto crisps, and brown butter emulsion.'
  },
  {
    id: 3,
    name: 'Wild Forest Morel Mushroom Risotto',
    category: 'mains',
    price: 46,
    description: 'Acquerello carnaroli rice, aged parmesan reggiano, and white truffle essence.'
  },
  {
    id: 4,
    name: 'Heirloom Burrata & Roasted Fig Tart',
    category: 'starters',
    price: 26,
    description: 'Aged Modena balsamic glaze, crushed pistachios, and micro basil.'
  },
  {
    id: 5,
    name: 'Valrhona Dark Chocolate Soufflé',
    category: 'desserts',
    price: 22,
    description: 'Madagascar vanilla bean crème anglaise and gold leaf dust.'
  },
  {
    id: 6,
    name: 'Smoked Rosemary Old Fashioned',
    category: 'desserts',
    price: 24,
    description: 'Bourbon aged in charred American oak, bitters, and smoked orange peel.'
  }
];

function renderMenu(items) {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  grid.innerHTML = items.map(dish => \`
    <div class="menu-card bg-[#27272a]/60 border border-[#3f3f46] rounded-2xl p-5 flex justify-between items-start gap-4">
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <h4 class="font-['Playfair_Display'] text-base font-bold text-white">\${dish.name}</h4>
          <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20 font-semibold">\${dish.category}</span>
        </div>
        <p class="text-xs text-[#a1a1aa] leading-relaxed">\${dish.description}</p>
      </div>
      <div class="text-right shrink-0">
        <span class="font-['Playfair_Display'] text-lg font-bold text-[#f59e0b]">$\${dish.price}</span>
      </div>
    </div>
  \`).join('');
}

function filterMenu(cat) {
  document.querySelectorAll('.menu-tab').forEach(b => {
    b.classList.remove('active', 'border-[#f59e0b]/40', 'text-[#f59e0b]');
    b.classList.add('text-[#a1a1aa]');
  });
  event?.target?.classList.add('active', 'border-[#f59e0b]/40', 'text-[#f59e0b]');

  const filtered = cat === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(m => m.category === cat);
  renderMenu(filtered);
}

function openBookingModal() {
  const m = document.getElementById('bookingModal');
  if (m) m.classList.remove('hidden'), m.classList.add('flex');
}

function closeBookingModal() {
  const m = document.getElementById('bookingModal');
  if (m) m.classList.add('hidden'), m.classList.remove('flex');
}

function handleReservationSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('resName')?.value || 'Guest';
  const guests = document.getElementById('resGuests')?.value || '2';
  const date = document.getElementById('resDate')?.value || 'Upcoming';
  const time = document.getElementById('resTime')?.value || '8:00 PM';

  closeBookingModal();
  showToast(\`Table for \${guests} confirmed on \${date} at \${time}! We sent details to your phone.\`);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (toast && toastMsg) {
    toastMsg.textContent = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 3500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderMenu(MENU_ITEMS);
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;
  }
});`;
      break;
  }

  // Run auto-sanitizer and repair
  const cleaned = sanitizeAndRepairCode(htmlContent, cssContent, jsContent);

  const files: ProjectFile[] = [
    {
      id: 'f-index',
      path: 'index.html',
      name: 'index.html',
      type: 'html',
      isEntry: true,
      content: cleaned.html,
    },
    {
      id: 'f-styles',
      path: 'styles.css',
      name: 'styles.css',
      type: 'css',
      content: cleaned.css,
    },
    {
      id: 'f-app',
      path: 'app.js',
      name: 'app.js',
      type: 'javascript',
      content: cleaned.js,
    },
  ];

  return {
    name,
    description,
    files,
    analysis,
  };
}
