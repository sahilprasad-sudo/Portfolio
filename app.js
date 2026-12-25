// ============================================================================
// Sahil Prasad — Swiss Editorial Portfolio Data & Interactions
// ============================================================================

const PROJECTS = [
  {
    id: "sproutup",
    index: "01",
    featured: true,
    theme: "light",
    categories: ["ios", "ai"],
    categoryLabel: "iOS • Generative AI • Firebase",
    status: "Live on App Store",
    isLive: true,
    tagline: "Flagship AI Kitchen & Community App",
    title: "SproutUp — AI Kitchen, Pantry & Cooking Community",
    summary:
      "Native SwiftUI iOS app combining an LCEL-style Generative AI chain (Gemini & OpenAI) for Hinglish voice/text parsing, multimodal grocery slip & fridge scanning, real-time Firebase sync, and a social cooking feed.",
    stack: ["SwiftUI", "@Observable", "Firebase Auth", "Firestore & Storage", "Gemini & OpenAI", "Speech (en-IN)", "App Store Connect"],
    link: "https://apps.apple.com/us/app/sproutup/id6834938763",
    linkLabel: "View on App Store ↗",
    keyFeatures: [
      "Understands natural Hinglish voice & text inputs using on-device AVFoundation + Speech Recognition",
      "Multimodal Vision scanning turns grocery slips and fridge photos directly into structured pantry items",
      "Real-time cloud sync across auth, shopping lists, cooking posts, likes, comments & media uploads"
    ],
    pipeline: "Voice / Image Input → PromptTemplate → ChatModel → JsonOutputParser → Firestore",
    highlights: [
      { label: "Architecture", value: "SwiftUI + @Observable" },
      { label: "AI Stack", value: "Gemini & OpenAI LCEL Chain" },
      { label: "Backend", value: "Firebase Auth / Firestore / Storage" },
      { label: "Release", value: "Live on Apple App Store" }
    ],
    architecture: [
      "SproutAIChain.swift — LCEL-style chain with Hinglish parsing, Dish-to-List, and Vision scanning.",
      "FirebaseService.swift — Real-time user lists, pantry items, cooking posts, likes, comments, and photo uploads.",
      "SpeechRecognizerService.swift — On-device microphone streaming with live transcript updates.",
      "SproutStore.swift — @Observable state management across kitchen lists, AI chat, and community feed."
    ]
  },
  {
    id: "matchday",
    index: "02",
    featured: true,
    theme: "dark",
    categories: ["ios", "ai"],
    categoryLabel: "iOS • Sports Data • Conversational AI",
    status: "Live on App Store",
    isLive: true,
    tagline: "Live Football Scores & Conversational AI Analyst",
    title: "Matchday : One Click Score",
    summary:
      "High-contrast native SwiftUI football companion with a 9-day matchweek strip, stadium-ticket match cards, interactive tactical pitch formations, world league standings, and a conversational AI Match Analyst with win probability bars.",
    stack: ["Swift", "SwiftUI", "@Observable", "LangChain Pipeline", "Gemini & OpenAI", "SportAPI", "App Store Connect"],
    link: "https://apps.apple.com/us/app/matchday-one-click-score/id6851380205",
    linkLabel: "View on App Store ↗",
    keyFeatures: [
      "Ask AI anything about any fixture — win probabilities, H2H form, injury context & follow-up chips",
      "Interactive tactical pitch formations (4-3-3, 4-2-3-1, 3-5-2) with live events, stats & player drill-downs",
      "Parallel REST fetching, in-memory caching, 9-day matchweek strip & persistent local watchlist"
    ],
    pipeline: "Match Context + Query → PromptTemplate → Gemini | OpenAI → JsonOutputParser → UI",
    highlights: [
      { label: "UI System", value: "Dark Stadium Theme + Acid Lime" },
      { label: "AI Mode", value: "Conversational Match Analyst" },
      { label: "Data Layer", value: "Parallel REST + Memory Cache" },
      { label: "Release", value: "v1.0 Live • v1.1 AI Update" }
    ],
    architecture: [
      "MatchdayAIChain.swift — PromptTemplate → ChatModel (Gemini | OpenAI) → JsonOutputParser pipeline for open-ended match Q&A and win probability estimates.",
      "MatchdayAIView.swift — Conversational dark-mode AI chat with match context chips, follow-up suggestions, and visual win probability bars.",
      "FixtureStore.swift & FixtureService.swift — @Observable state, memory caching, parallel REST fetching, and local watchlist persistence.",
      "MatchDetailView.swift & PitchTacticsView.swift — Events, H2H, stats, lineups, team/player drill-downs, and interactive tactical pitch."
    ]
  }
];

const SKILLS = [
  {
    name: "Swift & SwiftUI",
    category: "ios",
    badge: "iOS Core",
    level: 96,
    desc: "Declarative UI, @Observable & MVVM state, Combine reactive pipelines, Speech Recognition, and production iOS architecture."
  },
  {
    name: "App Store Connect",
    category: "ios",
    badge: "Release",
    level: 93,
    desc: "End-to-end iOS deployment, TestFlight, App Review compliance, and live App Store releases (SproutUp & Matchday)."
  },
  {
    name: "Firebase",
    category: "backend",
    badge: "Cloud & BaaS",
    level: 92,
    desc: "Firebase Authentication, Cloud Firestore real-time sync, and Firebase Storage media pipelines in SproutUp."
  },
  {
    name: "Data Structures & Algorithms",
    category: "cs",
    badge: "Java • LeetCode",
    level: 93,
    desc: "Strong problem-solving in Java across Arrays, Prefix Sums, HashMaps, Trees, Graphs, and Dynamic Programming."
  },
  {
    name: "System Design",
    category: "cs",
    badge: "Architecture",
    level: 90,
    desc: "JWT access/refresh token flows, rate-limited API aggregators, 20-minute caching layers, and scalable service design."
  },
  {
    name: "React",
    category: "web",
    badge: "Frontend",
    level: 91,
    desc: "React 19, React Router (dynamic & data routing), Context API, React Hook Form, memoization, and API interceptors."
  },
  {
    name: "JavaScript (ES6+)",
    category: "web",
    badge: "Web Core",
    level: 93,
    desc: "Async/await, DOM manipulation, Event Delegation, LocalStorage, and REST/Web3 API integration."
  },
  {
    name: "HTML5, CSS3 & Tailwind CSS",
    category: "web",
    badge: "UI & Styling",
    level: 95,
    desc: "Semantic HTML5, responsive CSS Grid/Flexbox, and Tailwind CSS v4 utility-first design systems."
  },
  {
    name: "Node.js, Express & MongoDB",
    category: "backend",
    badge: "Backend API",
    level: 89,
    desc: "Express 5 REST APIs, Mongoose schemas, JWT auth, bcryptjs, cookie-parser, and Multer file uploads."
  },
  {
    name: "Generative AI & Python",
    category: "ai",
    badge: "AI Engineering",
    level: 91,
    desc: "Gemini, OpenAI, and LangChain (PromptTemplate, JsonOutputParser) workflows plus multimodal Vision scanning."
  },
  {
    name: "Git & GitHub",
    category: "tools",
    badge: "Version Control",
    level: 94,
    desc: "Branching workflows, atomic commits, pull requests, and repository management across iOS and web projects."
  }
];

function renderProjects(filter = "all") {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  document.querySelectorAll("#projectFilters .filter-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });

  const list =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  grid.innerHTML = list
    .map((p) => {
      const themeClass = p.theme === "dark" ? "theme-dark" : "theme-light";
      const tags = p.stack.map((t) => `<span class="tech-tag">${t}</span>`).join("");
      const features = (p.keyFeatures || [])
        .map((f) => `<li>${f}</li>`)
        .join("");
      const highlights = (p.highlights || [])
        .map((h) => `<div class="case-spec-item"><span>${h.label}</span><strong>${h.value}</strong></div>`)
        .join("");
      const liveBtn = p.link
        ? `<a href="${p.link}" target="_blank" rel="noopener" class="btn btn-accent">${p.linkLabel}</a>`
        : `<span class="appstore-badge-note"> Available on App Store</span>`;
      const specBtn = `<button onclick="openProjectSpec('${p.id}')" class="btn case-spec-btn">Inspect Architecture →</button>`;

      return `
      <article class="case-study-card ${themeClass}">
        <div class="case-study-left">
          <div class="case-meta-top">
            <div class="case-id-wrap">
              <span class="case-index">${p.index}</span>
              <span class="case-cat">${p.categoryLabel}</span>
            </div>
            <span class="proj-status ${p.isLive ? "live" : ""}">● ${p.status}</span>
          </div>

          <div class="case-tagline">${p.tagline}</div>
          <h3 class="case-title">${p.title}</h3>
          <p class="case-desc">${p.summary}</p>

          <ul class="case-feature-list">${features}</ul>

          <div class="tag-row">${tags}</div>
          <div class="proj-actions">${liveBtn}${specBtn}</div>
        </div>

        <div class="case-study-right">
          <div class="case-panel-label">Engineering Spec Sheet</div>
          <div class="case-spec-list">${highlights}</div>
          <div class="case-pipeline-box">
            <span class="case-pipeline-kicker">Data &amp; AI Pipeline</span>
            <code class="case-pipeline-flow">${p.pipeline}</code>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderSkills(cat = "all") {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;

  document.querySelectorAll("#skillFilters .filter-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });

  const list = cat === "all" ? SKILLS : SKILLS.filter((s) => s.category === cat);

  grid.innerHTML = list
    .map(
      (s) => `
    <div class="skill-tile">
      <div>
        <div class="skill-head">
          <span class="skill-cat-pill">${s.badge}</span>
          <span class="skill-pct">${s.level}%</span>
        </div>
        <h3 class="skill-title">${s.name}</h3>
        <p class="skill-summary">${s.desc}</p>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" style="width:${s.level}%"></div>
      </div>
    </div>`
    )
    .join("");
}

window.filterProjects = renderProjects;
window.filterSkills = renderSkills;

window.openProjectSpec = function (projectId) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  const backdrop = document.getElementById("specModalBackdrop");
  const body = document.getElementById("modalBody");
  const kicker = document.getElementById("modalKicker");
  if (!proj || !backdrop || !body) return;

  if (kicker) kicker.textContent = `Project ${proj.index} • Architecture`;
  const archList = (proj.architecture || [])
    .map((item) => `<li style="margin-bottom:8px;color:var(--ink-secondary);font-size:0.92rem;">${item}</li>`)
    .join("");

  body.innerHTML = `
    <h3 style="font-size:1.45rem;font-weight:800;margin-bottom:10px;">${proj.title}</h3>
    <p style="color:var(--ink-secondary);font-size:0.94rem;margin-bottom:16px;">${proj.summary}</p>
    <div style="font-family:var(--font-mono);font-size:0.74rem;text-transform:uppercase;color:var(--ink-muted);margin-bottom:8px;">Key Modules &amp; Implementation</div>
    <ul style="padding-left:18px;margin-bottom:20px;">${archList}</ul>
    <div class="tag-row">${proj.stack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}</div>
    ${proj.link ? `<a href="${proj.link}" target="_blank" rel="noopener" class="btn btn-accent btn-sm">${proj.linkLabel}</a>` : ""}
  `;
  backdrop.classList.add("open");
};

window.closeProjectSpec = function () {
  document.getElementById("specModalBackdrop")?.classList.remove("open");
};

window.copyValue = function (val, label) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(val);
  }
  const toast = document.getElementById("editorialToast");
  if (!toast) return;
  toast.textContent = `Copied ${label}: ${val}`;
  toast.classList.add("visible");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
};

window.submitContactForm = function (e) {
  e.preventDefault();
  const name = document.getElementById("senderName")?.value.trim() || "Visitor";
  const subject = document.getElementById("senderSubject")?.value.trim() || "Portfolio Inquiry";
  const message = document.getElementById("senderMessage")?.value.trim() || "";

  const mailto = `mailto:notsahilprasad@gmail.com?subject=${encodeURIComponent(
    `${subject} — from ${name}`
  )}&body=${encodeURIComponent(message)}`;
  window.location.href = mailto;
};

window.copyTextWithToast = window.copyValue;

document.addEventListener("DOMContentLoaded", () => {
  renderProjects("all");
  renderSkills("all");
});
