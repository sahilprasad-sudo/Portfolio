// ============================================================================
// Sahil Prasad — Swiss Editorial Portfolio Data & Interactions
// ============================================================================

const PROJECTS = [
  {
    id: "sproutup",
    index: "01",
    featured: true,
    categories: ["ios", "ai"],
    status: "Live on App Store",
    isLive: true,
    title: "SproutUp — AI Kitchen, Pantry & Cooking Community",
    summary:
      "Native SwiftUI iOS application combining an LCEL-style Generative AI chain (Gemini & OpenAI) for Hinglish voice/text parsing, multimodal grocery slip & fridge scanning, real-time Firebase Auth/Firestore/Storage sync, and a community cooking feed.",
    stack: ["SwiftUI", "@Observable", "Firebase Auth/Firestore/Storage", "Gemini & OpenAI", "Speech Recognition", "App Store Connect"],
    link: "https://apps.apple.com/us/app/sproutup/id6834938763",
    linkLabel: "View on App Store ↗",
    highlights: [
      { label: "AI Pipeline", value: "PromptTemplate → ChatModel → JsonOutputParser" },
      { label: "Voice Input", value: "AVFoundation + Speech (en-IN)" },
      { label: "Cloud Sync", value: "Firebase Auth, Firestore & Storage" },
      { label: "Distribution", value: "App Store Connect (Live)" }
    ],
    architecture: [
      "SproutAIChain.swift — LCEL-style chain with Hinglish parsing, Dish-to-List, and Vision scanning.",
      "FirebaseService.swift — Real-time user lists, pantry items, cooking posts, likes, comments, and photo uploads.",
      "SpeechRecognizerService.swift — On-device microphone streaming with live transcript updates.",
      "SproutStore.swift — @Observable state management across kitchen lists, AI chat, and community feed."
    ]
  },
  {
    id: "gotrip",
    index: "02",
    featured: false,
    categories: ["ios"],
    status: "Live on App Store",
    isLive: true,
    title: "Go Trip — Native iOS Travel Companion",
    summary:
      "Production iOS application engineered in Swift & SwiftUI and shipped end-to-end through App Store Connect, complete with responsive native navigation, clean modular views, and App Review compliance.",
    stack: ["Swift", "SwiftUI", "Xcode", "App Store Connect", "Git & GitHub"],
    link: "https://apps.apple.com/us/app/gotrip/id6834304506",
    linkLabel: "View on App Store ↗",
    architecture: [
      "Built modular SwiftUI views and view models for clean separation of concerns.",
      "Managed provisioning, builds, metadata, and App Review Guideline 2.1 compliance via App Store Connect."
    ]
  },
  {
    id: "crypto",
    index: "03",
    featured: false,
    categories: ["ios"],
    status: "iOS Flagship",
    isLive: false,
    title: "Crypto — Multi-Chain INR Portfolio & India VDA Tax Suite",
    summary:
      "36-file SwiftUI & Combine application tracking 250+ live coins in INR with 7-day scrubbing charts, GoldRush multi-chain wallet aggregation across 9 networks, and an India VDA Tax Engine (Sec 115BBH 30% + 4% Cess & Sec 194S 1% TDS).",
    stack: ["Swift", "SwiftUI", "Combine", "GoldRush Web3 API", "CoinGecko API", "MVVM"],
    architecture: [
      "HomeViewModel.swift — 5-way Publishers.CombineLatest4 pipeline for zero-latency search, sort, and watchlist.",
      "GoldRushPortfolioService.swift — Parallel multi-chain balance aggregation via Publishers.MergeMany with 20-min TTL cache.",
      "VDATaxViewModel.swift — Statutory Sec 115BBH & Sec 194S calculations with isolated loss pools and Buy Time Notes."
    ]
  },
  {
    id: "space",
    index: "04",
    featured: false,
    categories: ["web"],
    status: "Full-Stack Web",
    isLive: false,
    title: "Space — Full-Stack Auth, Notes API & React SPA",
    summary:
      "Multi-service backend and React architecture implementing JWT access/refresh token rotation, bcryptjs password hashing, Mongoose/MongoDB CRUD pipelines, Multer file uploads, React Router data loaders, and API interceptors.",
    stack: ["React", "Node.js", "Express 5", "MongoDB", "Mongoose", "JWT & bcryptjs", "Multer"],
    architecture: [
      "Auth Modules — Access & refresh token flows with jsonwebtoken, bcryptjs, and cookie-parser.",
      "Backend API — Express 5 REST services with MongoDB/Mongoose persistence and Multer upload handling.",
      "React Frontend — Context + useEffect, React Router dynamic & data routing, API interceptors, and memoization."
    ]
  },
  {
    id: "index-script",
    index: "05",
    featured: false,
    categories: ["web"],
    status: "Frontend Suite",
    isLive: false,
    title: "React 19, Tailwind v4 & Interactive DOM Suite",
    summary:
      "Modern frontend engineering projects built with React 19, Vite, Tailwind CSS v4, and React Hook Form validation, paired with vanilla JavaScript DOM modules covering event delegation, LocalStorage state, and e-commerce flows.",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "React Hook Form", "JavaScript (ES6+)", "HTML5 & CSS3"],
    architecture: [
      "RHF-Validation — Production-style form validation using React Hook Form, Tailwind CSS v4, and Vite.",
      "DOM & JS Core — Event delegation, LocalStorage persistence, and interactive e-commerce UI modules."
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
    desc: "End-to-end iOS deployment, TestFlight, App Review compliance, and live App Store releases (Go Trip & SproutUp)."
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
      const wideClass = p.featured && filter === "all" ? "featured-wide" : "";
      const tags = p.stack.map((t) => `<span class="tech-tag">${t}</span>`).join("");
      const liveBtn = p.link
        ? `<a href="${p.link}" target="_blank" rel="noopener" class="btn btn-accent btn-sm">${p.linkLabel}</a>`
        : "";
      const specBtn = `<button onclick="openProjectSpec('${p.id}')" class="btn btn-outline btn-sm">Inspect Architecture →</button>`;

      if (wideClass) {
        const highlights = (p.highlights || [])
          .map((h) => `<div class="highlight-item"><span>${h.label}</span><strong>${h.value}</strong></div>`)
          .join("");
        return `
        <article class="proj-card featured-wide">
          <div>
            <div class="proj-meta-top">
              <span class="proj-index">PROJECT ${p.index}</span>
              <span class="proj-status ${p.isLive ? "live" : ""}">● ${p.status}</span>
            </div>
            <h3 class="proj-title">${p.title}</h3>
            <p class="proj-desc">${p.summary}</p>
            <div class="tag-row">${tags}</div>
            <div class="proj-actions">${liveBtn}${specBtn}</div>
          </div>
          <div class="proj-highlight-box">${highlights}</div>
        </article>`;
      }

      return `
      <article class="proj-card">
        <div>
          <div class="proj-meta-top">
            <span class="proj-index">PROJECT ${p.index}</span>
            <span class="proj-status ${p.isLive ? "live" : ""}">● ${p.status}</span>
          </div>
          <h3 class="proj-title">${p.title}</h3>
          <p class="proj-desc">${p.summary}</p>
          <div class="tag-row">${tags}</div>
        </div>
        <div class="proj-actions">${liveBtn}${specBtn}</div>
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
