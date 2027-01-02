// ============================================================================
// Sahil Prasad — Portfolio Data & Interactive UI
// Grounded in Sahil_Prasad_Resume_Updated.pdf
// ============================================================================

const PROJECTS = [
  {
    id: "sproutup",
    num: "01",
    theme: "light",
    categories: ["ios", "ai", "cloud"],
    categoryLabel: "SwiftUI • Generative AI • Firebase",
    status: "Live on App Store",
    title: "SproutUp — AI Kitchen, Pantry & Cooking Community",
    summary:
      "Native SwiftUI app managing real-time state across kitchen lists, AI chat, pantry tracking, and a social cooking feed.",
    bullets: [
      {
        lead: "End-to-End iOS Release:",
        text: "Built and published a native SwiftUI app managing real-time state across kitchen lists, AI chat, pantry tracking, and a social cooking feed."
      },
      {
        lead: "AI Shopping List Pipeline:",
        text: "Built a Gemini/OpenAI pipeline that turns Hinglish voice or text into structured shopping lists and dish-to-ingredient checklists."
      },
      {
        lead: "Voice & Vision Input:",
        text: "Added live microphone transcription (AVFoundation, Speech en-IN) and photo scanning to convert grocery slips and fridge photos into structured pantry items."
      },
      {
        lead: "Real-Time Cloud Sync:",
        text: "Integrated Firebase Auth, Cloud Firestore, and Storage to sync user accounts, lists, cooking posts, likes, comments, and uploaded photos."
      }
    ],
    stack: ["Swift", "SwiftUI", "@Observable", "Firebase", "Gemini", "OpenAI", "Speech Recognition"],
    appStoreUrl: "https://apps.apple.com/us/app/sproutup/id6834938763",
    pipeline: "Hinglish Voice / Slip Photo → Gemini / OpenAI → Structured JSON → Firestore Sync",
    architecture: [
      "Real-time @Observable state layer synchronizing kitchen lists, AI chat, pantry tracking, and social cooking feed.",
      "AI pipeline using Gemini and OpenAI to parse Hinglish voice/text into structured shopping lists and dish-to-ingredient checklists.",
      "On-device voice capture via AVFoundation & Speech (en-IN) paired with multimodal photo scanning for grocery slips and fridge photos.",
      "Cloud persistence via Firebase Auth, Cloud Firestore, and Firebase Storage for accounts, posts, likes, comments, and images."
    ]
  },
  {
    id: "matchday",
    num: "02",
    theme: "dark",
    categories: ["ios", "ai"],
    categoryLabel: "SwiftUI • Sports Data • Conversational AI",
    status: "Live on App Store",
    title: "Matchday : One Click Score — Football Scores & AI Analyst",
    summary:
      "Dark-mode SwiftUI football companion with a 9-day matchweek strip, interactive tactical formations, and a conversational AI Match Analyst.",
    bullets: [
      {
        lead: "Live Sports Companion:",
        text: "Built and shipped a dark-mode SwiftUI football app with a 9-day matchweek strip, match cards, league standings, and a saved watchlist."
      },
      {
        lead: "Conversational AI Analyst:",
        text: "Added an in-app Gemini/OpenAI chat assistant for fixture Q&A, follow-up prompts, injury context, and visual win probability bars."
      },
      {
        lead: "Networking & Caching:",
        text: "Implemented parallel REST API fetching with in-memory caching for fast live scores, head-to-head history, stats, and team lineups."
      },
      {
        lead: "Interactive Tactical Views:",
        text: "Built switchable pitch formations (4-3-3, 4-2-3-1, 3-5-2) with drill-down screens for match events, team stats, and player profiles."
      }
    ],
    stack: ["Swift", "SwiftUI", "@Observable", "Gemini", "OpenAI", "SportAPI"],
    appStoreUrl: "https://apps.apple.com/us/app/matchday-one-click-score/id6851380205",
    pipeline: "Parallel SportAPI Fetch → In-Memory Cache → Match Context + Gemini / OpenAI → Probability UI",
    architecture: [
      "9-day matchweek strip, match cards, league standings, and saved watchlist driven by @Observable SwiftUI state.",
      "Conversational Gemini/OpenAI assistant supporting fixture Q&A, follow-up prompts, injury context, and visual win probability bars.",
      "Parallel REST API fetching paired with in-memory caching for live scores, head-to-head history, stats, and lineups.",
      "Switchable tactical pitch formations (4-3-3, 4-2-3-1, 3-5-2) with drill-downs for match events, team stats, and player profiles."
    ]
  }
];

const SPROUT_MODES = {
  voice: {
    input: "“Paneer butter masala banana hai, 2 tamatar aur cream add karo”",
    items: [
      { name: "Paneer", qty: "250g" },
      { name: "Tomatoes", qty: "2 pcs" },
      { name: "Fresh Cream", qty: "1 pack" }
    ]
  },
  vision: {
    input: "Scanned grocery slip & fridge photo → structured pantry JSON",
    items: [
      { name: "Whole Milk", qty: "1 L" },
      { name: "Spinach", qty: "1 bunch" },
      { name: "Greek Yogurt", qty: "400g" }
    ]
  }
};

const FORMATIONS = {
  "4-3-3": [[1], [4], [3], [3]],
  "4-2-3-1": [[1], [4], [2], [3], [1]],
  "3-5-2": [[1], [3], [5], [2]]
};

const SKILL_GROUPS = [
  {
    title: "Languages & CS",
    items: ["Swift", "Java (DSA)", "JavaScript (ES6+)", "Python", "HTML5", "CSS3", "OOP", "DBMS/SQL", "LLD", "Mobile System Design"]
  },
  {
    title: "iOS & Networking",
    items: ["SwiftUI", "@Observable", "MVVM", "Combine", "Swift Concurrency (async/await, Task)", "URLSession", "Codable/JSONDecoder", "In-Memory Caching", "UserDefaults", "SwiftData", "AVFoundation", "Speech-to-Text", "XCTest"]
  },
  {
    title: "AI & Cloud",
    items: ["Gemini API", "OpenAI API", "Prompt Engineering", "Structured JSON Output Parsing", "Multimodal Vision AI", "Firebase (Auth, Firestore, Storage)", "Node.js", "Express", "MongoDB"]
  },
  {
    title: "CI/CD & Tooling",
    items: ["App Store Connect", "TestFlight", "GitHub Actions", "Xcode Cloud (basics)", "Git", "GitHub", "Xcode", "VS Code", "React", "Tailwind CSS", "REST APIs"]
  }
];

function renderSproutPreview(mode = "voice") {
  const data = SPROUT_MODES[mode];
  return `
    <div class="sprout-tabs" role="tablist" aria-label="SproutUp input mode">
      <button type="button" class="mini-tab ${mode === "voice" ? "active" : ""}" onclick="switchSproutMode('voice')">Voice (en-IN)</button>
      <button type="button" class="mini-tab ${mode === "vision" ? "active" : ""}" onclick="switchSproutMode('vision')">Photo Scan</button>
    </div>
    <div class="sprout-demo-input">${data.input}</div>
    <div class="sprout-items">
      ${data.items.map((item) => `<div class="sprout-item"><span>${item.name}</span><span class="sprout-qty">${item.qty}</span></div>`).join("")}
    </div>
  `;
}

function renderMatchdayPitch(formation = "4-3-3") {
  const rows = FORMATIONS[formation];
  // Render top-to-bottom (attackers top, goalkeeper bottom)
  const ordered = [...rows].reverse();
  const pitchHtml = ordered
    .map((count, idx) => {
      const isGk = idx === ordered.length - 1;
      const dots = Array.from({ length: count })
        .map(() => `<span class="pitch-dot ${isGk ? "gk" : ""}"></span>`)
        .join("");
      return `<div class="pitch-row">${dots}</div>`;
    })
    .join("");

  return `
    <div class="formation-tabs" role="tablist" aria-label="Switch pitch formation">
      ${Object.keys(FORMATIONS)
        .map((key) => `<button type="button" class="formation-btn ${key === formation ? "active" : ""}" onclick="switchFormation('${key}')">${key}</button>`)
        .join("")}
    </div>
    <div class="mini-pitch" aria-label="Formation ${formation}">${pitchHtml}</div>
    <div class="win-prob-box">
      <div class="win-prob-labels">
        <span>Home 54%</span>
        <span>Draw 24%</span>
        <span>Away 22%</span>
      </div>
      <div class="win-prob-bar" aria-hidden="true">
        <div class="wp-home" style="width:54%"></div>
        <div class="wp-draw" style="width:24%"></div>
        <div class="wp-away" style="width:22%"></div>
      </div>
    </div>
  `;
}

function renderProjects(filter = "all") {
  const listEl = document.getElementById("projectsList");
  if (!listEl) return;

  document.querySelectorAll("#projectFilters .filter-btn").forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  listEl.innerHTML = filtered
    .map((p) => {
      const isDark = p.theme === "dark";
      const previewInner =
        p.id === "sproutup"
          ? `<div id="sproutDemo">${renderSproutPreview("voice")}</div>`
          : `<div id="matchdayDemo">${renderMatchdayPitch("4-3-3")}</div>`;

      return `
      <article class="project-card ${isDark ? "project-dark" : ""}">
        <div class="project-main">
          <div>
            <div class="project-meta-row">
              <div class="project-id">
                <span class="project-num">${p.num}</span>
                <span class="project-category">${p.categoryLabel}</span>
              </div>
              <span class="status-pill status-live">● ${p.status}</span>
            </div>

            <h3 class="project-title">${p.title}</h3>
            <p class="project-summary">${p.summary}</p>

            <ul class="project-bullets">
              ${p.bullets.map((b) => `<li><strong>${b.lead}</strong> ${b.text}</li>`).join("")}
            </ul>

            <div class="chip-wrap">
              ${p.stack.map((tech) => `<span class="chip">${tech}</span>`).join("")}
            </div>
          </div>

          <div class="project-actions">
            <a href="${p.appStoreUrl}" target="_blank" rel="noopener" class="btn btn-accent">App Store ↗</a>
            <button type="button" class="btn btn-outline" onclick="openProjectModal('${p.id}')">Architecture Specs →</button>
          </div>
        </div>

        <div class="project-preview">
          <div class="preview-top">
            <span class="mono-label">${p.id === "sproutup" ? "Interactive Pipeline Preview" : "Interactive Tactical View"}</span>
            <span class="mono-label">${p.id === "sproutup" ? "Sample" : "Demo"}</span>
          </div>
          ${previewInner}
          <div class="pipeline-box">
            <span class="pipeline-label">System Flow</span>
            <code>${p.pipeline}</code>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderSkills() {
  const container = document.getElementById("skillsBento");
  if (!container) return;

  container.innerHTML = SKILL_GROUPS.map(
    (group) => `
    <article class="skill-group-card">
      <div class="skill-group-head">
        <h3 class="skill-group-title">${group.title}</h3>
        <span class="skill-group-count">${group.items.length} skills</span>
      </div>
      <div class="chip-wrap">
        ${group.items.map((item) => `<span class="chip">${item}</span>`).join("")}
      </div>
    </article>`
  ).join("");
}

window.switchSproutMode = function (mode) {
  const target = document.getElementById("sproutDemo");
  if (target && SPROUT_MODES[mode]) {
    target.innerHTML = renderSproutPreview(mode);
  }
};

window.switchFormation = function (formation) {
  const target = document.getElementById("matchdayDemo");
  if (target && FORMATIONS[formation]) {
    target.innerHTML = renderMatchdayPitch(formation);
  }
};

window.openProjectModal = function (projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const backdrop = document.getElementById("specModalBackdrop");
  const kicker = document.getElementById("modalKicker");
  const body = document.getElementById("modalBody");
  if (!project || !backdrop || !body) return;

  if (kicker) kicker.textContent = `Project ${project.num} · Architecture`;
  body.innerHTML = `
    <h3 id="modalTitle" class="modal-title">${project.title}</h3>
    <p class="modal-summary">${project.summary}</p>
    <div class="mono-label">Key Implementation Highlights</div>
    <ul class="modal-list">
      ${project.architecture.map((line) => `<li>${line}</li>`).join("")}
    </ul>
    <div class="pipeline-box" style="margin-bottom:18px;">
      <span class="pipeline-label">System Flow</span>
      <code>${project.pipeline}</code>
    </div>
    <div class="chip-wrap" style="margin-bottom:20px;">
      ${project.stack.map((tech) => `<span class="chip">${tech}</span>`).join("")}
    </div>
    <a href="${project.appStoreUrl}" target="_blank" rel="noopener" class="btn btn-accent">View on App Store ↗</a>
  `;

  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
};

window.closeProjectModal = function () {
  const backdrop = document.getElementById("specModalBackdrop");
  if (!backdrop) return;
  backdrop.hidden = true;
  document.body.style.overflow = "";
};

window.copyText = function (value, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).catch(() => {});
  }
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = `Copied ${label}: ${value}`;
  toast.classList.add("visible");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
};

window.submitContactForm = function (event) {
  event.preventDefault();
  const name = document.getElementById("senderName")?.value.trim() || "Visitor";
  const subject = document.getElementById("senderSubject")?.value.trim() || "Portfolio Inquiry";
  const message = document.getElementById("senderMessage")?.value.trim() || "";
  window.location.href = `mailto:notsahilprasad@gmail.com?subject=${encodeURIComponent(
    `${subject} — from ${name}`
  )}&body=${encodeURIComponent(message)}`;
};

function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("sp-theme", next);
    } catch (e) {}
  });
}

function setupMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  btn.addEventListener("click", () => {
    const open = !drawer.hidden;
    drawer.hidden = open;
    btn.setAttribute("aria-expanded", String(!open));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

function setupScrollSpy() {
  const links = document.querySelectorAll(".nav-links a[data-nav]");
  const sections = Array.from(links)
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((a) => a.classList.toggle("active", a.dataset.nav === id));
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects("all");
  renderSkills();
  setupThemeToggle();
  setupMobileMenu();
  setupScrollSpy();

  document.querySelectorAll("#projectFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderProjects(btn.dataset.filter));
  });

  document.getElementById("closeModalBtn")?.addEventListener("click", window.closeProjectModal);
  document.getElementById("specModalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "specModalBackdrop") window.closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") window.closeProjectModal();
  });
});
