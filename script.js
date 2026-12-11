const ARCHITECTURES = {
  fleetpulse: {
    title: '01 · FleetPulse Nexus (Flagship)',
    summary:
      'Event-driven multi-agent fleet intelligence platform processing live vehicle telemetry, running predictive maintenance inference, and routing critical dispatch actions through human-in-the-loop approvals.',
    decisions: [
      'LangGraph supervisor state machine with persisted checkpoints for resumable HITL approvals.',
      'AWS IoT Core -> ECS Fargate ingestion decoupled from SageMaker predictive scoring endpoints.',
      'PostgreSQL/RDS audit trail capturing every agent tool call, confidence score, and operator sign-off.'
    ],
    tags: ['LangGraph', 'AWS IoT', 'SageMaker', 'ECS', 'RDS', 'HITL'],
    svg: `
      <svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FleetPulse Nexus Architecture Diagram">
        <rect width="560" height="250" rx="10" fill="#0B1120"/>
        <rect x="20" y="24" width="150" height="54" rx="8" fill="#1E293B" stroke="#38BDF8"/>
        <text x="95" y="47" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">AWS IoT Telemetry</text>
        <text x="95" y="64" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Vehicle Events Stream</text>

        <line x1="170" y1="51" x2="205" y2="51" stroke="#64748B" stroke-width="2"/>
        <rect x="205" y="24" width="155" height="54" rx="8" fill="#1E293B" stroke="#818CF8"/>
        <text x="282" y="47" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">LangGraph Supervisor</text>
        <text x="282" y="64" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Triage · Routing · State</text>

        <line x1="360" y1="51" x2="395" y2="51" stroke="#64748B" stroke-width="2"/>
        <rect x="395" y="24" width="145" height="54" rx="8" fill="#1E293B" stroke="#34D399"/>
        <text x="467" y="47" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">SageMaker Endpoint</text>
        <text x="467" y="64" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Predictive Fault Score</text>

        <line x1="282" y1="78" x2="282" y2="112" stroke="#64748B" stroke-width="2"/>
        <rect x="145" y="112" width="275" height="48" rx="8" fill="#172554" stroke="#60A5FA"/>
        <text x="282" y="134" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="12" font-weight="700">Human-in-the-Loop Approval Gate</text>
        <text x="282" y="150" text-anchor="middle" fill="#93C5FD" font-family="JetBrains Mono, monospace" font-size="10">High-Severity Dispatch · Operator Sign-Off</text>

        <line x1="210" y1="160" x2="145" y2="188" stroke="#64748B" stroke-width="2"/>
        <line x1="355" y1="160" x2="420" y2="188" stroke="#64748B" stroke-width="2"/>

        <rect x="40" y="188" width="210" height="42" rx="8" fill="#1E293B" stroke="#334155"/>
        <text x="145" y="213" text-anchor="middle" fill="#CBD5E1" font-family="JetBrains Mono, monospace" font-size="11">AWS ECS Services &amp; RDS Audit</text>

        <rect x="310" y="188" width="210" height="42" rx="8" fill="#1E293B" stroke="#FBBF24"/>
        <text x="415" y="213" text-anchor="middle" fill="#FDE68A" font-family="JetBrains Mono, monospace" font-size="11">OTel · Langfuse · Grafana SLOs</text>
      </svg>
    `
  },
  rag: {
    title: '02 · Enterprise RAG Platform',
    summary:
      'Production-oriented retrieval engine combining lexical BM25 and pgvector dense search with cross-encoder reranking, strict citation grounding, and automated retrieval/faithfulness evaluations.',
    decisions: [
      'Reciprocal Rank Fusion (BM25 + pgvector) avoids single-index blind spots on part numbers and acronyms.',
      'Cross-encoder reranking filters top-k candidates to maximize context precision before LLM synthesis.',
      'Every release runs automated retrieval recall and hallucination checks before deployment.'
    ],
    tags: ['FastAPI', 'PostgreSQL', 'pgvector', 'BM25', 'Reranking', 'RAG Eval'],
    svg: `
      <svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enterprise RAG Architecture Diagram">
        <rect width="560" height="250" rx="10" fill="#0B1120"/>
        <rect x="20" y="24" width="150" height="54" rx="8" fill="#1E293B" stroke="#38BDF8"/>
        <text x="95" y="47" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">Ingestion Pipeline</text>
        <text x="95" y="64" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Parse · Chunk · Embed</text>

        <line x1="170" y1="51" x2="205" y2="51" stroke="#64748B" stroke-width="2"/>
        <rect x="205" y="24" width="155" height="54" rx="8" fill="#1E293B" stroke="#818CF8"/>
        <text x="282" y="47" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">Hybrid Retrieval</text>
        <text x="282" y="64" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">BM25 + pgvector (RRF)</text>

        <line x1="360" y1="51" x2="395" y2="51" stroke="#64748B" stroke-width="2"/>
        <rect x="395" y="24" width="145" height="54" rx="8" fill="#1E293B" stroke="#34D399"/>
        <text x="467" y="47" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">Cross-Encoder</text>
        <text x="467" y="64" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Precision Reranker</text>

        <line x1="467" y1="78" x2="467" y2="112" stroke="#64748B" stroke-width="2"/>
        <rect x="135" y="112" width="380" height="48" rx="8" fill="#172554" stroke="#60A5FA"/>
        <text x="325" y="134" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="12" font-weight="700">FastAPI Synthesis Service (Grounded Citations)</text>
        <text x="325" y="150" text-anchor="middle" fill="#93C5FD" font-family="JetBrains Mono, monospace" font-size="10">Pydantic Contracts · Streaming SSE · Guardrails</text>

        <rect x="40" y="188" width="225" height="42" rx="8" fill="#1E293B" stroke="#334155"/>
        <text x="152" y="213" text-anchor="middle" fill="#CBD5E1" font-family="JetBrains Mono, monospace" font-size="11">Recall@K &amp; Faithfulness CI Gate</text>

        <rect x="295" y="188" width="225" height="42" rx="8" fill="#1E293B" stroke="#FBBF24"/>
        <text x="407" y="213" text-anchor="middle" fill="#FDE68A" font-family="JetBrains Mono, monospace" font-size="11">Langfuse Trace &amp; Cost Telemetry</text>
      </svg>
    `
  },
  agentic: {
    title: '03 · Agentic AI Framework (MCP)',
    summary:
      'Reusable agent orchestration core built around LangGraph state graphs and Model Context Protocol (MCP) tool servers, with bounded retries, memory, and human approval boundaries.',
    decisions: [
      'Tools are decoupled via MCP servers so capabilities can be versioned and permissioned independently.',
      'Bounded retry policies, fallback models, and circuit breakers prevent runaway token loops.',
      'Thread-scoped short-term memory paired with structured long-term store.'
    ],
    tags: ['LangGraph', 'MCP', 'Tool Calling', 'Memory', 'HITL', 'Resilience'],
    svg: `
      <svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Agentic AI Framework Diagram">
        <rect width="560" height="250" rx="10" fill="#0B1120"/>
        <rect x="180" y="20" width="200" height="48" rx="8" fill="#1E293B" stroke="#38BDF8"/>
        <text x="280" y="42" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">LangGraph Runtime</text>
        <text x="280" y="58" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Planner · Executor · Verifier</text>

        <line x1="210" y1="68" x2="110" y2="105" stroke="#64748B" stroke-width="2"/>
        <line x1="280" y1="68" x2="280" y2="105" stroke="#64748B" stroke-width="2"/>
        <line x1="350" y1="68" x2="450" y2="105" stroke="#64748B" stroke-width="2"/>

        <rect x="25" y="105" width="165" height="50" rx="8" fill="#1E293B" stroke="#818CF8"/>
        <text x="107" y="128" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">MCP Tool Servers</text>
        <text x="107" y="144" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">DB · Search · APIs</text>

        <rect x="205" y="105" width="150" height="50" rx="8" fill="#1E293B" stroke="#34D399"/>
        <text x="280" y="128" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">Memory Store</text>
        <text x="280" y="144" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Checkpoints · Context</text>

        <rect x="370" y="105" width="165" height="50" rx="8" fill="#1E293B" stroke="#FBBF24"/>
        <text x="452" y="128" text-anchor="middle" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" font-weight="700">Policy &amp; HITL</text>
        <text x="452" y="144" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">Approval · Budgets</text>

        <rect x="65" y="185" width="430" height="44" rx="8" fill="#172554" stroke="#60A5FA"/>
        <text x="280" y="211" text-anchor="middle" fill="#E0F2FE" font-family="JetBrains Mono, monospace" font-size="11">Retry Policies · Circuit Breakers · OpenTelemetry Spans</text>
      </svg>
    `
  }
};

function renderArchitecture(key) {
  const data = ARCHITECTURES[key];
  const panel = document.getElementById('arch-panel');
  if (!data || !panel) return;

  panel.innerHTML = `
    <div class="arch-diagram-box">${data.svg}</div>
    <div class="arch-details">
      <h3>${data.title}</h3>
      <p>${data.summary}</p>
      <ul class="arch-decisions">
        ${data.decisions.map((item) => `<li>${item}</li>`).join('')}
      </ul>
      <div class="tag-row">
        ${data.tags.map((tag) => `<span>${tag}</span>`).join('')}
      </div>
    </div>
  `;
}

// Architecture tabs
document.querySelectorAll('.arch-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.arch-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderArchitecture(tab.dataset.arch);
  });
});

// Project filter buttons
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.project-card').forEach((card) => {
      const tags = (card.dataset.tags || '').split(' ');
      const show = filter === 'all' || tags.includes(filter);
      card.classList.toggle('hidden', !show);
    });
  });
});

// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  root.setAttribute('data-theme', savedTheme);
}

function syncThemeIcon() {
  if (!themeToggle) return;
  const isLight = root.getAttribute('data-theme') === 'light';
  themeToggle.querySelector('.theme-icon').textContent = isLight ? '☾' : '☀';
}

syncThemeIcon();

themeToggle?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  syncThemeIcon();
});

// Copy email
const copyBtn = document.getElementById('copy-email');
copyBtn?.addEventListener('click', async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

// Footer year & initial render
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
renderArchitecture('fleetpulse');
