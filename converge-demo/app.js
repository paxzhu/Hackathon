const members = [
  { id: "ava", name: "Ava", role: "Product", color: "#50c2a8" },
  { id: "ben", name: "Ben", role: "Design", color: "#65a8ff" },
  { id: "chen", name: "Chen", role: "Strategy", color: "#f2b94b" },
  { id: "dia", name: "Dia", role: "Demo", color: "#ff8d7a" },
  { id: "eli", name: "Eli", role: "Growth", color: "#b794ff" },
];

const seedIntents = [
  {
    author: "ava",
    content: "Hero needs to explain the AI-era collaboration fork: everyone can generate, but teams cannot converge.",
  },
  {
    author: "ben",
    content: "The visual style should feel crisp, premium, and cool toned, closer to a serious B2B product than a playful toy.",
  },
  {
    author: "chen",
    content: "Make intent plus synthesis the core product narrative, not generic AI generation.",
  },
  {
    author: "dia",
    content: "Add a demo video slot that shows five people adding intents into one live version.",
  },
  {
    author: "eli",
    content: "Include pricing and FAQ so buyers can understand the product quickly.",
  },
];

const roundTwoIntents = [
  {
    author: "ava",
    content: "The hero copy should be sharper and more opinionated: do not branch, converge.",
  },
  {
    author: "ben",
    content: "Pricing should move lower so the story and demo come first.",
  },
  {
    author: "chen",
    content: "Add a before and after comparison between artifact plus comment and intent plus synthesis.",
  },
  {
    author: "dia",
    content: "The demo area should look more like a real product screenshot with an intent feed and preview.",
  },
  {
    author: "eli",
    content: "FAQ should clearly explain how this differs from Notion, Figma, v0, and Cursor.",
  },
];

const quickIntents = [
  "Show contribution coverage for each teammate.",
  "Resolve the pricing vs premium-brand tension explicitly.",
  "Make the artifact feel alive across rounds.",
  "Add a compact workflow section.",
  "Keep the page calm and not too marketing-heavy.",
  "Mention this can later support docs, slides, code, and design.",
];

const state = {
  goal: "Create a landing page for an AI-native collaboration tool called Converge.",
  intents: [],
  rounds: [],
  selectedAuthor: members[0].id,
  activeTab: "preview",
};

const els = {};

function init() {
  cacheElements();
  wireEvents();
  resetDemo();
}

function cacheElements() {
  [
    "goalInput",
    "memberStrip",
    "authorSelect",
    "intentInput",
    "addIntentButton",
    "quickIntentList",
    "loadRoundTwoButton",
    "intentFeed",
    "intentCount",
    "synthesizeButton",
    "copyBriefButton",
    "exportArtifactButton",
    "resetButton",
    "artifactTitle",
    "artifactFrame",
    "previewTab",
    "briefTab",
    "previewPane",
    "briefPane",
    "briefOutput",
    "roundLabel",
    "sharedUnderstanding",
    "demoScriptList",
    "coverageCount",
    "coverageList",
    "conflictCount",
    "conflictList",
    "diffCount",
    "diffList",
    "versionList",
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function wireEvents() {
  els.goalInput.addEventListener("input", (event) => {
    state.goal = event.target.value.trim();
  });

  els.authorSelect.addEventListener("change", (event) => {
    state.selectedAuthor = event.target.value;
  });

  els.addIntentButton.addEventListener("click", () => {
    addIntent(state.selectedAuthor, els.intentInput.value);
    els.intentInput.value = "";
  });

  els.intentInput.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      addIntent(state.selectedAuthor, els.intentInput.value);
      els.intentInput.value = "";
    }
  });

  els.synthesizeButton.addEventListener("click", () => synthesizeNextRound());
  els.copyBriefButton.addEventListener("click", () => copyCurrentBrief());
  els.exportArtifactButton.addEventListener("click", () => exportCurrentArtifact());
  els.resetButton.addEventListener("click", () => resetDemo());
  els.loadRoundTwoButton.addEventListener("click", () => addRoundTwoIntents());
  els.previewTab.addEventListener("click", () => setTab("preview"));
  els.briefTab.addEventListener("click", () => setTab("brief"));
}

function resetDemo() {
  state.goal = "Create a landing page for an AI-native collaboration tool called Converge.";
  state.intents = seedIntents.map((intent, index) => ({
    id: `intent-${index + 1}`,
    author: intent.author,
    content: intent.content,
    roundAdded: 1,
    createdAt: Date.now() + index,
  }));
  state.rounds = [];
  state.selectedAuthor = members[0].id;
  state.activeTab = "preview";
  renderShell();
  synthesizeNextRound();
}

function renderShell() {
  els.goalInput.value = state.goal;
  renderMembers();
  renderAuthorOptions();
  renderQuickIntents();
  renderIntents();
  setTab(state.activeTab);
}

function renderMembers() {
  els.memberStrip.innerHTML = members
    .map(
      (member) => `
        <div class="member-pill" style="--member-color: ${member.color}">
          <span class="avatar-dot">${member.name[0]}</span>
          <small>${member.name}</small>
        </div>
      `,
    )
    .join("");
}

function renderAuthorOptions() {
  els.authorSelect.innerHTML = members
    .map(
      (member) =>
        `<option value="${member.id}" ${member.id === state.selectedAuthor ? "selected" : ""}>${member.name} - ${member.role}</option>`,
    )
    .join("");
}

function renderQuickIntents() {
  els.quickIntentList.innerHTML = quickIntents
    .map((intent) => `<button type="button" data-quick="${escapeHtml(intent)}">${escapeHtml(intent)}</button>`)
    .join("");

  els.quickIntentList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => addIntent(state.selectedAuthor, button.dataset.quick));
  });
}

function addIntent(author, rawContent) {
  const content = rawContent.trim();
  if (!content) return;

  const nextRound = state.rounds.length + 1 || 1;
  state.intents.push({
    id: `intent-${state.intents.length + 1}`,
    author,
    content,
    roundAdded: nextRound,
    createdAt: Date.now(),
  });
  renderIntents();
}

function addRoundTwoIntents() {
  const existingRoundTwo = state.intents.some((intent) => intent.content === roundTwoIntents[0].content);
  if (existingRoundTwo) return;

  const roundAdded = Math.max(2, state.rounds.length + 1);
  roundTwoIntents.forEach((intent, index) => {
    state.intents.push({
      id: `intent-${state.intents.length + 1}`,
      author: intent.author,
      content: intent.content,
      roundAdded,
      createdAt: Date.now() + index,
    });
  });
  renderIntents();
}

function renderIntents() {
  els.intentCount.textContent = `${state.intents.length} intents`;
  els.intentFeed.innerHTML = state.intents
    .slice()
    .reverse()
    .map((intent) => {
      const member = getMember(intent.author);
      return `
        <article class="intent-card">
          <div class="intent-meta">
            <span class="author-chip" style="--member-color: ${member.color}">
              <span>${member.name[0]}</span>${member.name}
            </span>
            <span class="round-badge">R${intent.roundAdded}</span>
          </div>
          <p>${escapeHtml(intent.content)}</p>
        </article>
      `;
    })
    .join("");
}

function synthesizeNextRound() {
  if (!state.intents.length) return;

  const nextRoundNumber = state.rounds.length + 1;
  const synthesis = synthesize({
    goal: state.goal,
    intents: state.intents,
    roundNumber: nextRoundNumber,
    previousRound: state.rounds[state.rounds.length - 1],
  });

  state.rounds.push(synthesis);
  renderSynthesis(synthesis);
  renderIntents();
}

function synthesize({ goal, intents, roundNumber, previousRound }) {
  const signals = collectSignals(goal, intents);
  const conflicts = detectConflicts(signals);
  const coverage = intents.map((intent) => classifyCoverage(intent, signals, conflicts));
  const sections = buildSections(signals);
  const sharedUnderstanding = buildSharedUnderstanding(signals, intents.length);
  const artifact = generateArtifactHtml({ goal, signals, sections, roundNumber, coverage, conflicts });
  const changes = previousRound
    ? describeChanges(previousRound.signals, signals)
    : ["Created the first shared artifact from the initial team intents."];
  const brief = buildBrief({ goal, signals, sections, coverage, conflicts, roundNumber, changes });

  return {
    id: `version-${roundNumber}`,
    roundNumber,
    createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    goal,
    sharedUnderstanding,
    signals,
    sections,
    coverage,
    conflicts,
    changes,
    artifact,
    brief,
  };
}

function collectSignals(goal, intents) {
  const text = `${goal} ${intents.map((intent) => intent.content).join(" ")}`.toLowerCase();

  return {
    forkProblem: hasAny(text, ["fork", "branch", "分叉", "converge", "收敛", "合成共识"]),
    premium: hasAny(text, ["premium", "高级", "serious", "linear", "b2b", "calm", "克制"]),
    coolTone: hasAny(text, ["cool", "冷色", "blue", "teal", "crisp"]),
    intentNarrative: hasAny(text, ["intent", "意图", "synthesis", "合成", "prompt"]),
    demo: hasAny(text, ["demo", "video", "screenshot", "视频", "截图", "preview"]),
    pricing: hasAny(text, ["pricing", "price", "buyer", "定价", "买方"]),
    faq: hasAny(text, ["faq", "notion", "figma", "cursor", "v0", "区别"]),
    beforeAfter: hasAny(text, ["before", "after", "对比", "artifact plus comment", "comment"]),
    workflow: hasAny(text, ["workflow", "round", "version", "迭代", "live", "活版本"]),
    coverage: hasAny(text, ["coverage", "contribution", "teammate", "贡献", "覆盖"]),
    extensible: hasAny(text, ["docs", "slides", "code", "design", "文档", "ppt", "代码", "设计稿"]),
    sharperCopy: hasAny(text, ["sharper", "opinionated", "锋利", "不要分叉"]),
    lowerPricing: hasAny(text, ["pricing should move lower", "定价太靠前", "往后"]),
    realProductDemo: hasAny(text, ["real product", "product screenshot", "真实产品"]),
  };
}

function hasAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

function detectConflicts(signals) {
  const conflicts = [];

  if (signals.pricing && signals.premium) {
    conflicts.push({
      issue: "Pricing emphasis vs premium restraint",
      resolution: "Place pricing after the narrative and render it as a calm buyer checkpoint instead of a loud conversion block.",
    });
  }

  if (signals.demo && signals.beforeAfter) {
    conflicts.push({
      issue: "Demo depth vs page focus",
      resolution: "Use one product-like demo panel, then a compact before/after strip instead of two competing showcases.",
    });
  }

  if (!conflicts.length) {
    conflicts.push({
      issue: "Many intents entering one version",
      resolution: "Cluster compatible intents into sections, then expose contribution coverage so no participant disappears.",
    });
  }

  return conflicts;
}

function classifyCoverage(intent, signals, conflicts) {
  const text = intent.content.toLowerCase();
  const destinations = [];
  let status = "absorbed";
  let statusLabel = "absorbed";

  if (hasAny(text, ["hero", "fork", "branch", "分叉", "converge", "锋利", "sharper"])) {
    destinations.push("Hero copy");
  }
  if (hasAny(text, ["cool", "冷色", "premium", "高级", "linear", "serious", "calm"])) {
    destinations.push("Visual system");
  }
  if (hasAny(text, ["intent", "意图", "synthesis", "合成", "narrative", "prompt"])) {
    destinations.push("Core narrative");
  }
  if (hasAny(text, ["demo", "video", "screenshot", "视频", "截图", "preview"])) {
    destinations.push(signals.realProductDemo ? "Product demo panel" : "Demo slot");
  }
  if (hasAny(text, ["pricing", "price", "buyer", "定价"])) {
    destinations.push(signals.lowerPricing ? "Lower pricing checkpoint" : "Pricing checkpoint");
  }
  if (hasAny(text, ["faq", "notion", "figma", "cursor", "v0", "区别"])) {
    destinations.push("FAQ");
  }
  if (hasAny(text, ["before", "after", "对比", "comment"])) {
    destinations.push("Before/after comparison");
  }
  if (hasAny(text, ["coverage", "contribution", "teammate", "贡献"])) {
    destinations.push("Contribution coverage panel");
  }
  if (hasAny(text, ["docs", "slides", "code", "design", "文档", "ppt", "代码"])) {
    destinations.push("Extensibility proof");
  }

  if (!destinations.length) {
    destinations.push("Synthesis brief");
    status = "partial";
    statusLabel = "partially absorbed";
  }

  const hasConflict = conflicts.some((conflict) => {
    const issue = conflict.issue.toLowerCase();
    return (
      (issue.includes("pricing") && hasAny(text, ["pricing", "price", "定价", "premium", "高级"])) ||
      (issue.includes("demo") && hasAny(text, ["demo", "video", "before", "after", "截图"]))
    );
  });

  if (hasConflict && status === "absorbed") {
    status = "partial";
    statusLabel = "resolved";
  }

  return {
    intentId: intent.id,
    author: intent.author,
    content: intent.content,
    status,
    statusLabel,
    how: `Reflected in ${destinations.join(", ")}.`,
    destinations,
  };
}

function buildSections(signals) {
  const sections = ["Hero", "Problem"];

  if (signals.intentNarrative) sections.push("Intent + Synthesis");
  if (signals.demo) sections.push("Live Demo");
  if (signals.beforeAfter) sections.push("Before / After");
  if (signals.workflow || signals.coverage) sections.push("Workflow");
  if (signals.extensible) sections.push("Artifact Types");
  if (signals.pricing) sections.push("Pricing");
  if (signals.faq) sections.push("FAQ");

  return Array.from(new Set(sections));
}

function buildSharedUnderstanding(signals, intentCount) {
  const tone = signals.premium
    ? "a premium B2B workspace"
    : "a focused collaboration workspace";
  const problem = signals.forkProblem
    ? "AI has made individual generation cheap, but team versions now fork too easily"
    : "teams need a clearer way to create with AI together";
  const narrative = signals.intentNarrative
    ? "the product must center the shift from artifact plus comment to intent plus synthesis"
    : "the product should make shared generation concrete";

  return `${intentCount} intents converge on ${tone}: ${problem}. ${narrative}. The generated artifact should feel like one shared version, with each contributor's intent visible in the synthesis layer.`;
}

function generateArtifactHtml({ goal, signals, sections, roundNumber, coverage, conflicts }) {
  const hasPricing = sections.includes("Pricing");
  const hasFaq = sections.includes("FAQ");
  const hasDemo = sections.includes("Live Demo");
  const hasBeforeAfter = sections.includes("Before / After");
  const hasTypes = sections.includes("Artifact Types");
  const accent = signals.coolTone ? "#37b7ff" : "#50c2a8";
  const second = signals.coolTone ? "#54d6bd" : "#65a8ff";
  const heroHeadline = signals.sharperCopy
    ? "Do not branch. Converge."
    : "Turn many intentions into one shared artifact.";
  const pricingClass = signals.lowerPricing ? "lower-pricing" : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: #0f1720;
        background: #f6f9fb;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .page { overflow: hidden; }
      .hero {
        min-height: 520px;
        padding: 54px 52px 40px;
        color: white;
        background:
          linear-gradient(140deg, rgba(55,183,255,0.24), transparent 42%),
          linear-gradient(180deg, #0b121a, #101b25 70%, #f6f9fb 70%);
      }
      .nav, .hero-grid, section { max-width: 1120px; margin: 0 auto; }
      .nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 64px;
        font-weight: 800;
      }
      .mark { display: inline-flex; align-items: center; gap: 10px; }
      .mark span {
        display: inline-grid;
        width: 32px;
        height: 32px;
        place-items: center;
        border-radius: 8px;
        color: #071119;
        background: ${accent};
      }
      .nav a { color: #c8d6e2; text-decoration: none; font-size: 13px; }
      .hero-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 440px;
        gap: 40px;
        align-items: start;
      }
      .kicker {
        margin: 0 0 14px;
        color: ${second};
        font-size: 13px;
        font-weight: 900;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      h1 {
        max-width: 640px;
        margin: 0 0 18px;
        font-size: 62px;
        line-height: 0.96;
        letter-spacing: 0;
      }
      .subhead {
        max-width: 590px;
        margin: 0 0 28px;
        color: #c7d5e1;
        font-size: 18px;
        line-height: 1.55;
      }
      .cta-row { display: flex; gap: 12px; align-items: center; }
      .cta {
        display: inline-flex;
        align-items: center;
        min-height: 44px;
        padding: 0 18px;
        border-radius: 8px;
        color: #071119;
        background: ${accent};
        font-weight: 900;
        text-decoration: none;
      }
      .ghost { color: #d8e4ee; font-weight: 800; }
      .artifact-card {
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 8px;
        background: rgba(10, 16, 24, 0.88);
        box-shadow: 0 28px 80px rgba(0,0,0,0.28);
      }
      .artifact-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px;
        border-bottom: 1px solid rgba(255,255,255,0.1);
        color: #c8d6e2;
        font-size: 12px;
        font-weight: 900;
      }
      .artifact-body { display: grid; grid-template-columns: 150px 1fr; min-height: 280px; }
      .mini-feed {
        padding: 14px;
        border-right: 1px solid rgba(255,255,255,0.1);
      }
      .mini-intent {
        margin-bottom: 10px;
        padding: 9px;
        border-radius: 8px;
        color: #d7e5ef;
        background: rgba(255,255,255,0.07);
        font-size: 11px;
        line-height: 1.35;
      }
      .mini-preview { padding: 14px; }
      .preview-block { height: 58px; margin-bottom: 10px; border-radius: 8px; background: rgba(55,183,255,0.14); }
      .preview-line { height: 10px; margin-bottom: 8px; border-radius: 99px; background: rgba(255,255,255,0.17); }
      .preview-line.short { width: 64%; }
      .coverage-strip {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 8px;
        margin-top: 14px;
      }
      .coverage-dot { height: 8px; border-radius: 99px; background: ${second}; }
      section {
        padding: 58px 52px;
      }
      .section-kicker {
        margin: 0 0 10px;
        color: #247c71;
        font-size: 12px;
        font-weight: 900;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      h2 {
        margin: 0 0 14px;
        color: #111a22;
        font-size: 34px;
        line-height: 1.08;
        letter-spacing: 0;
      }
      .section-copy {
        max-width: 720px;
        margin: 0;
        color: #516173;
        font-size: 16px;
        line-height: 1.65;
      }
      .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 24px; }
      .tile {
        min-height: 142px;
        padding: 18px;
        border: 1px solid #dce5ed;
        border-radius: 8px;
        background: white;
      }
      .tile strong { display: block; margin-bottom: 10px; color: #101923; }
      .tile p { margin: 0; color: #607185; line-height: 1.55; }
      .demo-shell {
        display: grid;
        grid-template-columns: 260px 1fr;
        gap: 14px;
        margin-top: 24px;
        padding: 14px;
        border: 1px solid #dce5ed;
        border-radius: 8px;
        background: #0f1720;
      }
      .demo-column { min-height: 260px; padding: 14px; border-radius: 8px; background: #152231; }
      .demo-card { margin-bottom: 10px; padding: 10px; border-radius: 8px; color: #d8e5ee; background: rgba(255,255,255,0.07); font-size: 12px; line-height: 1.45; }
      .demo-stage { padding: 22px; border-radius: 8px; background: #eef5f8; }
      .stage-hero { height: 110px; border-radius: 8px; background: linear-gradient(135deg, ${accent}, ${second}); }
      .stage-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
      .stage-card { height: 84px; border-radius: 8px; background: white; border: 1px solid #dce5ed; }
      .compare { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 24px; }
      .compare .tile:first-child { background: #fff7f4; }
      .compare .tile:last-child { background: #eefcf8; }
      .pricing { margin-top: 24px; padding: 22px; border-radius: 8px; background: #101923; color: white; }
      .pricing.lower-pricing { margin-top: 34px; }
      .pricing strong { display: block; font-size: 24px; margin-bottom: 6px; }
      .pricing p { margin: 0; color: #c8d6e2; }
      .faq-list { display: grid; gap: 10px; margin-top: 24px; }
      .faq-item { padding: 16px; border: 1px solid #dce5ed; border-radius: 8px; background: white; }
      .faq-item strong { display: block; margin-bottom: 7px; }
      .footer { padding: 34px 52px; color: #c8d6e2; background: #0f1720; }
      @media (max-width: 820px) {
        .hero, section { padding-left: 24px; padding-right: 24px; }
        .hero-grid, .grid-3, .demo-shell, .compare { grid-template-columns: 1fr; }
        h1 { font-size: 44px; }
      }
    </style>
  </head>
  <body>
    <div class="page">
      <header class="hero">
        <nav class="nav">
          <div class="mark"><span>C</span> Converge</div>
          <a href="#demo">Round ${roundNumber} live version</a>
        </nav>
        <div class="hero-grid">
          <div>
            <p class="kicker">Intent + Synthesis</p>
            <h1>${heroHeadline}</h1>
            <p class="subhead">Converge gives teams one AI-native creation loop: teammates express intentions, the synthesis layer resolves overlap and conflict, and the shared artifact advances as a single living version.</p>
            <div class="cta-row">
              <a class="cta" href="#demo">Open shared room</a>
              <span class="ghost">${coverage.length} intents synthesized</span>
            </div>
          </div>
          <div class="artifact-card">
            <div class="artifact-head">
              <span>Living artifact</span>
              <span>v${roundNumber}</span>
            </div>
            <div class="artifact-body">
              <div class="mini-feed">
                ${coverage
                  .slice(-5)
                  .map(
                    (item) =>
                      `<div class="mini-intent">${escapeHtml(getMember(item.author).name)}: ${escapeHtml(item.destinations[0])}</div>`,
                  )
                  .join("")}
              </div>
              <div class="mini-preview">
                <div class="preview-block"></div>
                <div class="preview-line"></div>
                <div class="preview-line short"></div>
                <div class="coverage-strip">
                  ${coverage.slice(0, 5).map(() => '<div class="coverage-dot"></div>').join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section>
        <p class="section-kicker">Problem</p>
        <h2>AI made creation cheap. It also made team output split apart.</h2>
        <p class="section-copy">The old collaboration unit was artifact plus comment. But when every teammate can generate a complete page, doc, deck, or prototype alone, comments create parallel drafts. Converge keeps one shared artifact and treats every teammate's input as synthesis material.</p>
      </section>

      <section>
        <p class="section-kicker">System</p>
        <h2>A synthesis layer sits between human intent and generated output.</h2>
        <p class="section-copy">The engine first builds shared understanding, then decides what must be preserved, what conflicts, and where every contribution appears. The generated artifact is the result of this explicit synthesis, not a winner from a version contest.</p>
        <div class="grid-3">
          <div class="tile"><strong>Goal</strong><p>${escapeHtml(goal)}</p></div>
          <div class="tile"><strong>Intent layer</strong><p>Natural language inputs stay separate, attributed, and visible.</p></div>
          <div class="tile"><strong>Synthesis layer</strong><p>${escapeHtml(conflicts[0].resolution)}</p></div>
        </div>
      </section>

      ${
        hasDemo
          ? `<section id="demo">
        <p class="section-kicker">Live demo</p>
        <h2>Five people prompt the same living version.</h2>
        <p class="section-copy">The artifact is not owned by the last editor. Every round pulls new intent into the same version and shows how the result changed.</p>
        <div class="demo-shell">
          <div class="demo-column">
            ${coverage
              .slice(-5)
              .map((item) => `<div class="demo-card">${escapeHtml(getMember(item.author).name)} wants ${escapeHtml(item.destinations.join(" + "))}</div>`)
              .join("")}
          </div>
          <div class="demo-stage">
            <div class="stage-hero"></div>
            <div class="stage-row"><div class="stage-card"></div><div class="stage-card"></div></div>
            <div class="stage-row"><div class="stage-card"></div><div class="stage-card"></div></div>
          </div>
        </div>
      </section>`
          : ""
      }

      ${
        hasBeforeAfter
          ? `<section>
        <p class="section-kicker">Before / after</p>
        <h2>From scattered drafts to collective authorship.</h2>
        <div class="compare">
          <div class="tile"><strong>Before: artifact + comment</strong><p>People generate their own versions, leave feedback, then negotiate whose draft becomes the source of truth.</p></div>
          <div class="tile"><strong>After: intent + synthesis</strong><p>People submit intentions into one room, and the system composes a single artifact with visible coverage.</p></div>
        </div>
      </section>`
          : ""
      }

      ${
        hasTypes
          ? `<section>
        <p class="section-kicker">Extensible</p>
        <h2>The renderer can change. The collaboration primitive stays the same.</h2>
        <div class="grid-3">
          <div class="tile"><strong>HTML</strong><p>Landing pages, prototypes, product surfaces.</p></div>
          <div class="tile"><strong>Docs and decks</strong><p>Briefs, launch plans, sales narratives.</p></div>
          <div class="tile"><strong>Code and design</strong><p>Interfaces, components, and Figma-ready specs.</p></div>
        </div>
      </section>`
          : ""
      }

      ${
        hasPricing
          ? `<section>
        <p class="section-kicker">Pricing</p>
        <h2>A buyer checkpoint, not a hard sell.</h2>
        <div class="pricing ${pricingClass}">
          <strong>Team rooms start at $29 per seat</strong>
          <p>Includes shared goals, unlimited intent rounds, synthesis coverage, and artifact history.</p>
        </div>
      </section>`
          : ""
      }

      ${
        hasFaq
          ? `<section>
        <p class="section-kicker">FAQ</p>
        <h2>Built for AI-native collaboration, not post-generation commenting.</h2>
        <div class="faq-list">
          <div class="faq-item"><strong>How is this different from Notion or Figma comments?</strong><p>Comments react to an artifact after it exists. Converge turns intent into synthesis input before the next artifact version is created.</p></div>
          <div class="faq-item"><strong>How is this different from v0 or Cursor collaboration?</strong><p>Those tools start from individual generation. Converge starts from a shared goal and composes multiple human intents into one version.</p></div>
          <div class="faq-item"><strong>Why show coverage?</strong><p>Coverage makes collaboration legible: people can see how their ideas were absorbed, resolved, or deferred.</p></div>
        </div>
      </section>`
          : ""
      }

      <footer class="footer">Converge turns many prompts into one shared version.</footer>
    </div>
  </body>
</html>`;
}

function buildBrief({ goal, signals, sections, coverage, conflicts, roundNumber, changes }) {
  return JSON.stringify(
    {
      round: roundNumber,
      goal,
      shared_direction: buildSharedUnderstanding(signals, coverage.length),
      must_include: sections,
      style_direction: signals.premium
        ? "Calm, cool-toned, premium B2B SaaS."
        : "Clear, practical, collaboration-first.",
      conflict_resolution: conflicts,
      intent_coverage: coverage.map((item) => ({
        intent_id: item.intentId,
        author: getMember(item.author).name,
        status: item.statusLabel,
          how: item.how,
      })),
      changed_from_previous_round: changes,
    },
    null,
    2,
  );
}

function describeChanges(previous, current) {
  const changes = [];
  if (!previous.beforeAfter && current.beforeAfter) changes.push("Added before/after comparison.");
  if (!previous.realProductDemo && current.realProductDemo) changes.push("Made demo area feel like a product screenshot.");
  if (!previous.lowerPricing && current.lowerPricing) changes.push("Moved pricing lower in the story.");
  if (!previous.sharperCopy && current.sharperCopy) changes.push("Sharpened hero copy.");
  if (!previous.extensible && current.extensible) changes.push("Added artifact-type extensibility proof.");
  return changes.length ? changes : ["Merged new intents into the existing structure without changing the core direction."];
}

function renderSynthesis(synthesis) {
  els.artifactTitle.textContent = `Landing Page v${synthesis.roundNumber}`;
  els.artifactFrame.srcdoc = synthesis.artifact;
  els.briefOutput.textContent = synthesis.brief;
  els.roundLabel.textContent = `Round ${synthesis.roundNumber}`;
  els.sharedUnderstanding.textContent = synthesis.sharedUnderstanding;
  renderDemoScript(synthesis);
  renderCoverage(synthesis.coverage);
  renderConflicts(synthesis.conflicts);
  renderDiff(synthesis.changes);
  renderVersions();
}

function renderDemoScript(synthesis) {
  const steps = [
    "Start with the pain: individual AI generation creates parallel drafts.",
    `Show ${synthesis.coverage.length} teammate intents entering one shared goal.`,
    "Click Synthesize and point to coverage, conflicts, and the generated artifact.",
    synthesis.roundNumber === 1
      ? "Load round 2, then synthesize again to prove the version is alive."
      : "Use Version Diff to show how round 2 changed the same artifact.",
  ];

  els.demoScriptList.innerHTML = steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
}

function renderCoverage(coverage) {
  const absorbed = coverage.filter((item) => item.status === "absorbed").length;
  els.coverageCount.textContent = `${absorbed}/${coverage.length} absorbed`;
  els.coverageList.innerHTML = coverage
    .map((item) => {
      const member = getMember(item.author);
      const statusClass = item.status === "absorbed" ? "status-absorbed" : "status-partial";
      return `
        <article class="coverage-item">
          <div class="coverage-head">
            <strong>${escapeHtml(member.name)} - ${escapeHtml(item.intentId)}</strong>
            <span class="status-badge ${statusClass}">${escapeHtml(item.statusLabel)}</span>
          </div>
          <p>${escapeHtml(item.how)}</p>
          <code>${escapeHtml(item.destinations.join(" / "))}</code>
        </article>
      `;
    })
    .join("");
}

function renderConflicts(conflicts) {
  els.conflictCount.textContent = `${conflicts.length}`;
  els.conflictList.innerHTML = conflicts
    .map(
      (conflict) => `
        <article class="conflict-item">
          <strong>${escapeHtml(conflict.issue)}</strong>
          <p>${escapeHtml(conflict.resolution)}</p>
        </article>
      `,
    )
    .join("");
}

function renderDiff(changes) {
  els.diffCount.textContent = `${changes.length}`;
  els.diffList.innerHTML = changes.map((change) => `<div class="diff-item">${escapeHtml(change)}</div>`).join("");
}

function renderVersions() {
  els.versionList.innerHTML = state.rounds
    .map((round, index) => {
      const active = index === state.rounds.length - 1 ? "active" : "";
      return `
        <article class="version-item ${active}">
          <div class="version-head">
            <strong>v${round.roundNumber}</strong>
            <span>${round.createdAt}</span>
          </div>
          <div>${round.sections.join(" / ")}</div>
        </article>
      `;
    })
    .join("");
}

function setTab(tab) {
  state.activeTab = tab;
  const previewActive = tab === "preview";
  els.previewTab.classList.toggle("active", previewActive);
  els.briefTab.classList.toggle("active", !previewActive);
  els.previewPane.classList.toggle("hidden", !previewActive);
  els.briefPane.classList.toggle("hidden", previewActive);
}

async function copyCurrentBrief() {
  const currentRound = state.rounds[state.rounds.length - 1];
  if (!currentRound) return;

  try {
    await navigator.clipboard.writeText(currentRound.brief);
    flashButton(els.copyBriefButton, "Copied");
  } catch {
    setTab("brief");
    const range = document.createRange();
    range.selectNodeContents(els.briefOutput);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    flashButton(els.copyBriefButton, "Selected");
  }
}

function exportCurrentArtifact() {
  const currentRound = state.rounds[state.rounds.length - 1];
  if (!currentRound) return;

  const blob = new Blob([currentRound.artifact], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `converge-v${currentRound.roundNumber}.html`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  flashButton(els.exportArtifactButton, "Exported");
}

function flashButton(button, label) {
  if (!button.dataset.originalHtml) {
    button.dataset.originalHtml = button.innerHTML;
  }
  button.textContent = label;
  window.setTimeout(() => {
    button.innerHTML = button.dataset.originalHtml;
  }, 1200);
}

function getMember(id) {
  return members.find((member) => member.id === id) || members[0];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

init();
