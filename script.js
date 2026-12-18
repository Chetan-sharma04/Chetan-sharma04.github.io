// Helper to build crisp, consistent SVG architecture diagrams
function buildFlowSvg({ ariaLabel, layers }) {
  const width = 640;
  const rowHeight = 62;
  const gap = 18;
  const padY = 18;
  const height = padY * 2 + layers.length * rowHeight + (layers.length - 1) * gap;

  const palette = {
    cyan: { stroke: '#38BDF8', title: '#E0F2FE', sub: '#93C5FD', bg: '#0F1B2E' },
    indigo: { stroke: '#818CF8', title: '#E0E7FF', sub: '#A5B4FC', bg: '#151933' },
    emerald: { stroke: '#34D399', title: '#D1FAE5', sub: '#6EE7B7', bg: '#0E2422' },
    amber: { stroke: '#FBBF24', title: '#FEF3C7', sub: '#FCD34D', bg: '#221B0E' },
    slate: { stroke: '#475569', title: '#F8FAFC', sub: '#94A3B8', bg: '#162033' }
  };

  let body = '';
  layers.forEach((layer, idx) => {
    const y = padY + idx * (rowHeight + gap);
    const cols = layer.nodes.length;
    const marginX = 18;
    const colGap = 12;
    const nodeW = (width - marginX * 2 - colGap * (cols - 1)) / cols;

    if (idx > 0) {
      const arrowY1 = y - gap + 2;
      const arrowY2 = y - 3;
      const midX = width / 2;
      body += `<line x1="${midX}" y1="${arrowY1}" x2="${midX}" y2="${arrowY2}" stroke="#64748B" stroke-width="2" />`;
      body += `<polygon points="${midX - 5},${arrowY2 - 5} ${midX + 5},${arrowY2 - 5} ${midX},${arrowY2 + 1}" fill="#64748B" />`;
    }

    layer.nodes.forEach((node, cIdx) => {
      const x = marginX + cIdx * (nodeW + colGap);
      const tone = palette[node.tone || 'slate'];
      const dash = '';
      body += `
        <rect x="${x}" y="${y}" width="${nodeW}" height="${rowHeight}" rx="9" fill="${tone.bg}" stroke="${tone.stroke}" stroke-width="1.4"${dash} />
        <text x="${x + nodeW / 2}" y="${y + 26}" text-anchor="middle" fill="${tone.title}" font-family="Inter, sans-serif" font-size="12" font-weight="700">${node.title}</text>
        <text x="${x + nodeW / 2}" y="${y + 44}" text-anchor="middle" fill="${tone.sub}" font-family="JetBrains Mono, monospace" font-size="10">${node.sub}</text>
      `;
    });
  });

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">
    <rect width="${width}" height="${height}" rx="12" fill="#080D18" />
    ${body}
  </svg>`;
}

const ARCHITECTURES = {
  sherlook: {
    title: '01 · Sherlook AI 2.0 — Enterprise Procurement Intelligence',
    cloud: 'Microsoft Azure',
    pattern: 'Multi-Agent RAG',
    summary:
      'Enterprise procurement intelligence platform uniting structured procurement records, RFP document parsing, supplier benchmarking, hybrid search, and human-in-the-loop buyer approvals.',
    tags: ['Azure App Service', 'Azure OpenAI', 'Azure AI Search', 'Document Intelligence', 'PostgreSQL', 'FastAPI'],
    views: {
      hld: {
        label: '01. High-Level Architecture',
        decisions: [
          'Five-tier Azure separation: Experience -> FastAPI App Service -> Azure Functions Workers -> Azure AI Platform -> Data Layer.',
          'Document Intelligence + Azure AI Search ground supplier comparisons directly in indexed RFP artifacts.',
          'Service Bus, Managed Redis, and API Management support asynchronous queueing, live progress caching, and API governance.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Sherlook AI 2.0 High-Level Architecture',
          layers: [
            { nodes: [{ title: '01 · Experience Layer', sub: 'React Buyer Workspace · Case Chat · Excel Export', tone: 'cyan' }] },
            { nodes: [{ title: '02 · Application Layer (Azure App Service)', sub: 'FastAPI Case API · Auth & RBAC · Case Management', tone: 'indigo' }] },
            { nodes: [{ title: '03 · Processing Layer (Azure Functions)', sub: 'Ingestion Workers · Procurement Adapters · Analysis Modules', tone: 'emerald' }] },
            {
              nodes: [
                { title: 'Azure OpenAI', sub: 'Reasoning & Synthesis', tone: 'cyan' },
                { title: 'Azure AI Search', sub: 'Vector + Lexical Index', tone: 'indigo' },
                { title: 'Document Intelligence', sub: 'RFP Parsing & OCR', tone: 'emerald' }
              ]
            },
            {
              nodes: [
                { title: 'Azure PostgreSQL', sub: 'Case State & Audit', tone: 'amber' },
                { title: 'Blob Storage Gen2', sub: 'Procurement Docs', tone: 'amber' },
                { title: 'Service Bus / Redis', sub: 'Async Queue & Cache', tone: 'slate' }
              ]
            }
          ]
        })
      },
      component: {
        label: '02. Component & Agent Architecture',
        decisions: [
          'Modular analysis workers (LAH, Bundling/RSC, CBD, Offer Comparison) run behind a unified Case Processing API.',
          'LangGraph Supervisor coordinates state transitions and retry policies across procurement adapters.',
          'Buyer review gate supports Approve, Skip, or Rerun on individual analysis modules.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Sherlook AI 2.0 Component Architecture',
          layers: [
            { nodes: [{ title: 'FastAPI Case Service', sub: 'Case Trigger · Status Polling · RBAC', tone: 'cyan' }] },
            { nodes: [{ title: 'LangGraph Supervisor', sub: 'Coordinates Extraction, Retrieval & Modular Analysis', tone: 'indigo' }] },
            {
              nodes: [
                { title: 'RFP Extraction', sub: 'Document Intelligence', tone: 'emerald' },
                { title: 'FC / IS Retrieval', sub: 'Azure AI Search', tone: 'emerald' },
                { title: 'LAH / RSC / CBD', sub: 'Benchmarking Modules', tone: 'emerald' }
              ]
            },
            { nodes: [{ title: 'Buyer Review & HITL Gate', sub: 'Approve · Skip Module · Rerun Module · Audit Trail', tone: 'amber' }] }
          ]
        })
      },
      pipeline: {
        label: '03. Data & AI Pipeline',
        decisions: [
          'Event Grid + Storage Queues trigger asynchronous RFP extraction immediately on document upload.',
          'Structured schema validation normalizes supplier offers before benchmarking calculations.',
          'Azure OpenAI synthesizes comparative insights strictly from retrieved, cited context.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Sherlook AI 2.0 Data Pipeline',
          layers: [
            { nodes: [{ title: 'Blob Storage Gen2 + Event Grid', sub: 'RFP Upload & Ingestion Trigger', tone: 'cyan' }] },
            { nodes: [{ title: 'Azure Document Intelligence', sub: 'Tables, Clauses & Line-Item Extraction', tone: 'indigo' }] },
            { nodes: [{ title: 'Validation & Indexing', sub: 'Structured Normalization -> Azure AI Search + PostgreSQL', tone: 'emerald' }] },
            { nodes: [{ title: 'Azure OpenAI Synthesis', sub: 'Supplier Benchmarking -> Grounded Buyer Recommendations', tone: 'amber' }] }
          ]
        })
      },
      workflow: {
        label: '04. End-to-End Workflow',
        decisions: [
          'Every buyer action creates an immutable Case ID linking raw artifacts, extracted tables, and AI outputs.',
          'Granular module reruns prevent re-executing an entire procurement pipeline when one offer changes.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Sherlook AI 2.0 End-to-End Workflow',
          layers: [
            { nodes: [{ title: '1. Create Case & Upload RFPs', sub: 'FastAPI issues Case ID -> Blob Storage', tone: 'cyan' }] },
            { nodes: [{ title: '2. Parse & Retrieve Benchmarks', sub: 'Document Intelligence + FC/IS Retrieval', tone: 'indigo' }] },
            { nodes: [{ title: '3. Modular Supplier Analysis', sub: 'LAH / RSC / CBD / Offer Comparison + Azure OpenAI', tone: 'emerald' }] },
            { nodes: [{ title: '4. Human Decision & Export', sub: 'Approve / Skip / Rerun -> PostgreSQL Audit -> React / Excel', tone: 'amber' }] }
          ]
        })
      },
      deployment: {
        label: '05. Azure Deployment Inventory',
        decisions: [
          'Full Azure production stack combining App Service, Functions, Azure OpenAI, AI Search, Document Intelligence, PostgreSQL, and Blob Storage Gen2.',
          'Service Bus, Managed Redis, and API Management handle case queuing, live progress caching, and API governance.'
        ],
        inventory: [
          ['Azure App Service', 'React UI + FastAPI Case API', 'Implemented'],
          ['Azure Functions', 'Asynchronous Python processing workers', 'Implemented'],
          ['Azure OpenAI', 'LLM reasoning & supplier comparison synthesis', 'Implemented'],
          ['Azure AI Search', 'Hybrid vector + keyword retrieval indexes', 'Implemented'],
          ['Azure Document Intelligence', 'RFP parsing & structured table extraction', 'Implemented'],
          ['Azure PostgreSQL Flexible Server', 'Case persistence & audit history', 'Implemented'],
          ['Azure Blob Storage Gen2 + Event Grid', 'Document storage & ingestion events', 'Implemented'],
          ['Azure Service Bus / Managed Redis / APIM', 'Case queuing, live progress cache & API governance', 'Implemented']
        ]
      },
      adr: {
        label: '06. Architecture Decisions (ADRs)',
        decisions: [
          'ADRs document why specific data, orchestration, and retrieval boundaries were chosen over simpler alternatives.',
          'Each decision records its engineering rationale and production tradeoff.'
        ],
        adrs: [
          {
            id: 'ADR-01',
            title: 'Why Azure PostgreSQL Flexible Server over NoSQL for procurement cases?',
            status: 'Implemented',
            rationale: 'Procurement audits require ACID transactions across Case IDs, supplier line items, module reruns, and human approval history — relational joins and strict foreign keys prevent orphan audit records.',
            tradeoff: 'Requires structured schema migrations; mitigated via JSONB columns for semi-structured extraction payloads.'
          },
          {
            id: 'ADR-02',
            title: 'Why separate Azure AI Search retrieval from transactional PostgreSQL?',
            status: 'Implemented',
            rationale: 'Dedicated hybrid semantic + lexical indexing handles large RFP corpora and chunk-level scoring without degrading transactional case queries or locking OLTP tables.',
            tradeoff: 'Introduces eventual consistency during ingestion; mitigated by case readiness states via Event Grid.'
          },
          {
            id: 'ADR-03',
            title: 'Why a LangGraph Supervisor + Service Bus over synchronous worker calls?',
            status: 'Implemented',
            rationale: 'Multi-module analysis (LAH, RSC, CBD, Offers) takes variable time and needs partial reruns and HITL pauses — stateful graphs + Service Bus prevent HTTP timeouts and enable module-level retries.',
            tradeoff: 'Adds queue and checkpoint operational complexity compared to direct REST chaining.'
          }
        ]
      }
    }
  },

  fleetpulse: {
    title: '02 · FleetPulse Nexus — Agentic Fleet Intelligence',
    cloud: 'Amazon Web Services',
    pattern: 'Event-Driven + Agents + Predictive ML',
    summary:
      'Streaming vehicle telemetry and predictive maintenance platform pairing SageMaker numerical RUL predictions with LangGraph multi-agent reasoning, workshop coordination, and HITL dispatch approvals.',
    tags: ['AWS IoT Core', 'ECS', 'SageMaker', 'RDS PostgreSQL', 'LangGraph', 'WhatsApp API'],
    views: {
      hld: {
        label: '01. High-Level Architecture',
        decisions: [
          'End-to-end AWS architecture combining IoT Core, ECS/EKS, SageMaker, RDS PostgreSQL, MSK, Managed Flink, and Bedrock/GPT-4o.',
          'Agents consume SageMaker numerical failure risk & RUL predictions rather than estimating probabilities with an LLM.',
          'Layer 07 User Channels connects Fleet Manager Dashboard, Workshop Portal, WhatsApp Integration (driver alerts & replies), and Email/SMS via SQS/EventBridge.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'FleetPulse Nexus High-Level Architecture',
          layers: [
            { nodes: [{ title: '01 · Fleet & External Sources', sub: 'OEM Telematics · Workshop DMS/ERP · Weather/Traffic · Parts', tone: 'cyan' }] },
            { nodes: [{ title: '02 · AWS Ingestion & Streaming', sub: 'AWS IoT Core · API Gateway · MSK · Managed Flink', tone: 'indigo' }] },
            {
              nodes: [
                { title: '03 · Data Platform', sub: 'RDS PostgreSQL · pgvector · S3', tone: 'emerald' },
                { title: '04 · Predictive ML', sub: 'Amazon SageMaker (Risk & RUL)', tone: 'emerald' }
              ]
            },
            { nodes: [{ title: '05 · Agentic Control Plane', sub: 'LangGraph Supervisor · Alert Agent · Guardrails · HITL Gate · Action Executor', tone: 'cyan' }] },
            { nodes: [{ title: '06–07 · Runtime & User Channels', sub: 'ECS / EKS · Fleet Dashboard · Workshop Portal · WhatsApp · Email / SMS', tone: 'amber' }] }
          ]
        })
      },
      component: {
        label: '02. Multi-Agent Architecture',
        decisions: [
          'Seven specialized roles: Vehicle Health, Risk Analysis, Root Cause, Maintenance Planning, Workshop Coordination, Alert Agent (WhatsApp/Email/SMS), and Fleet Copilot.',
          'Unified DTC Taxonomy + pgvector repair history ground every root-cause and parts recommendation.',
          'Action Executor triggers workshop booking and dispatches two-way WhatsApp driver notifications only after Human Approval Gate sign-off.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'FleetPulse Multi-Agent Architecture',
          layers: [
            { nodes: [{ title: 'Vehicle Risk Event -> LangGraph Supervisor', sub: 'Orchestrates Specialist Agents & Shared State', tone: 'cyan' }] },
            {
              nodes: [
                { title: 'Vehicle Health & Risk', sub: 'DTCs + SageMaker RUL', tone: 'indigo' },
                { title: 'Root Cause & Planning', sub: 'pgvector Repair History', tone: 'indigo' },
                { title: 'Workshop & Alert Agent', sub: 'Slots · WhatsApp · Email/SMS', tone: 'indigo' }
              ]
            },
            { nodes: [{ title: 'Human Approval Gate', sub: 'Approve · Reject · Modify Maintenance Plan', tone: 'amber' }] },
            { nodes: [{ title: 'Action Executor & Notification Bus', sub: 'Workshop Booking -> WhatsApp Driver Alert -> RDS Audit', tone: 'emerald' }] }
          ]
        })
      },
      pipeline: {
        label: '03. Telemetry & ML Pipeline',
        decisions: [
          'Stateful stream processing normalizes DTC codes and deduplicates noisy sensor bursts before ML scoring.',
          'Curated telemetry features feed Amazon SageMaker for Failure Probability and Remaining Useful Life (RUL).',
          'High-risk threshold triggers emit structured events to the LangGraph supervisor.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'FleetPulse Telemetry and ML Pipeline',
          layers: [
            { nodes: [{ title: 'Vehicle Sensors -> AWS IoT Core', sub: 'Continuous Telemetry, DTC & GPS Ingestion', tone: 'cyan' }] },
            { nodes: [{ title: 'Stream Normalization & Deduplication', sub: 'DTC Taxonomy Mapping · Vehicle State Store', tone: 'indigo' }] },
            { nodes: [{ title: 'Feature Engineering -> Amazon SageMaker', sub: 'Failure Probability + Remaining Useful Life (RUL)', tone: 'emerald' }] },
            { nodes: [{ title: 'High-Risk Event -> Agentic Triage', sub: 'Triggers Multi-Agent Diagnostic & Maintenance Plan', tone: 'amber' }] }
          ]
        })
      },
      workflow: {
        label: '04. End-to-End Maintenance Workflow',
        decisions: [
          'End-to-end closed loop from telemetry fault to workshop scheduling and two-way WhatsApp driver notifications.',
          'Action Executor dispatches alerts via WhatsApp, captures driver confirmation/ETA replies, and updates the maintenance case in RDS PostgreSQL.',
          'Idempotent event handling prevents duplicate work orders or repeated WhatsApp messages.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'FleetPulse Maintenance Workflow',
          layers: [
            { nodes: [{ title: '1. Telemetry & Risk Scoring', sub: 'IoT Core -> Stream State -> SageMaker RUL Score', tone: 'cyan' }] },
            { nodes: [{ title: '2. Repair History & Planning', sub: 'pgvector Lookup + Multi-Agent Maintenance Plan', tone: 'indigo' }] },
            { nodes: [{ title: '3. Fleet Manager HITL Review', sub: 'Approve / Reject / Modify via Dashboard', tone: 'amber' }] },
            { nodes: [{ title: '4. Action Executor -> WhatsApp Driver Loop', sub: 'Book Workshop -> WhatsApp Notify Driver -> Capture Reply -> RDS Case Update', tone: 'emerald' }] }
          ]
        })
      },
      deployment: {
        label: '05. AWS Deployment Inventory',
        decisions: [
          'AWS cloud stack spanning IoT Core, ECS/EKS, SageMaker, RDS PostgreSQL, MSK, Managed Flink, pgvector, and Cognito/WAF.',
          'SQS / EventBridge decouples Action Executor from WhatsApp Business API & Email/SMS notification delivery.'
        ],
        inventory: [
          ['AWS IoT Core', 'Vehicle telemetry ingestion', 'Implemented'],
          ['Amazon ECS', 'Containerized application & FastAPI hosting', 'Implemented'],
          ['Amazon SageMaker', 'Failure probability & RUL model inference', 'Implemented'],
          ['Amazon RDS PostgreSQL', 'Fleet state, maintenance cases & audit trail', 'Implemented'],
          ['Amazon MSK + Managed Flink', 'Kafka streaming & stateful stream processing', 'Implemented'],
          ['Amazon EKS + Bedrock / GPT-4o', 'LangGraph multi-agent runtime & LLM inference', 'Implemented'],
          ['SQS / EventBridge + WhatsApp Integration', 'Async action dispatch, WhatsApp driver alerts & reply webhook', 'Implemented'],
          ['pgvector + S3 + DynamoDB', 'Repair-history RAG, data lake & idempotency', 'Implemented'],
          ['Cognito + ALB/WAF + CloudWatch/Langfuse', 'RBAC, edge security & full observability', 'Implemented']
        ]
      },
      adr: {
        label: '06. Architecture Decisions (ADRs)',
        decisions: [
          'Separates deterministic numerical ML scoring from LLM reasoning and human-in-the-loop dispatch.',
          'Documents streaming vs synchronous APIs, supervisor vs independent agents, and ECS vs EKS boundaries.'
        ],
        adrs: [
          {
            id: 'ADR-01',
            title: 'Why a LangGraph Supervisor instead of independent uncoordinated agents?',
            status: 'Implemented',
            rationale: 'Seven specialist roles (Health, Risk, Root Cause, Maintenance, Workshop, Alert, Copilot) share vehicle context and must pause cleanly at a single Human Approval Gate before dispatching WhatsApp alerts or booking workshops.',
            tradeoff: 'Centralizes orchestration through supervisor state transitions rather than decentralized pub/sub choreography.'
          },
          {
            id: 'ADR-02',
            title: 'Why streaming (IoT Core + MSK/Flink) instead of synchronous REST APIs?',
            status: 'Implemented',
            rationale: 'Continuous OEM telemetry generates bursty DTC events that need stateful deduplication and sliding-window feature aggregation before hitting SageMaker — synchronous APIs would drop or overload under fleet spikes.',
            tradeoff: 'Higher operational footprint than stateless REST endpoints; justified by real-time uptime SLAs.'
          },
          {
            id: 'ADR-03',
            title: 'Why Amazon ECS for application hosting alongside Amazon EKS for agent workloads?',
            status: 'Implemented',
            rationale: 'ECS delivers minimal operational overhead for FastAPI + SageMaker client services, while EKS handles multi-service LangGraph agent workloads, Flink/Kafka consumers, and fine-grained autoscaling.',
            tradeoff: 'Maintains clean container boundaries across API and multi-agent execution planes.'
          },
          {
            id: 'ADR-04',
            title: 'Why RDS PostgreSQL + pgvector for cases/RAG alongside DynamoDB for idempotency?',
            status: 'Implemented',
            rationale: 'RDS PostgreSQL provides relational integrity for maintenance work orders and repair-history pgvector similarity search, while DynamoDB handles ultra-low-latency deduplication of repeated telemetry alerts and WhatsApp webhooks.',
            tradeoff: 'Two persistence engines require clear ownership boundaries between hot event state and durable case records.'
          }
        ]
      }
    }
  },

  beetlebot: {
    title: '03 · BeetleBot — Enterprise Agentic RAG Platform',
    cloud: 'Amazon Web Services (EKS)',
    pattern: 'Agentic RAG + LLM Gateway',
    summary:
      'Enterprise conversational AI and RAG platform powered by FastAPI, LangGraph, Kafka event ingestion, Argo Workflows, an LLM Gateway for routing/cost control, and full OTel + Langfuse observability.',
    tags: ['FastAPI', 'LangGraph', 'Kafka', 'Kubernetes / EKS', 'Argo Workflows', 'Langfuse'],
    views: {
      hld: {
        label: '01. High-Level Architecture',
        decisions: [
          'Central LLM Gateway enforces provider routing, fallback policies, and token cost governance.',
          'Kubernetes (Amazon EKS) hosts FastAPI services, LangGraph orchestrator, and Argo Workflows.',
          'OpenTelemetry, Prometheus, Grafana, and Langfuse provide unified infrastructure + agent tracing.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'BeetleBot High-Level Architecture',
          layers: [
            { nodes: [{ title: '01 · AWS Edge', sub: 'Application Load Balancer · AWS WAF · Enterprise Auth', tone: 'cyan' }] },
            { nodes: [{ title: '02 · Application Runtime (EKS)', sub: 'FastAPI Backend · LLM Gateway · LangGraph Orchestrator', tone: 'indigo' }] },
            {
              nodes: [
                { title: '03 · Agentic Intelligence', sub: 'Planner · Retriever · Executor · Memory', tone: 'emerald' },
                { title: '04 · Event Ingestion', sub: 'Kafka / MSK · Argo Workflows · Workers', tone: 'emerald' }
              ]
            },
            { nodes: [{ title: '05–07 · Models, Data & Observability', sub: 'Vector DB · S3 · RDS · OTel · Prometheus · Grafana · Langfuse', tone: 'amber' }] }
          ]
        })
      },
      component: {
        label: '02. Multi-Agent & Gateway Design',
        decisions: [
          'Conversation Router classifies intent and enforces budget/latency guardrails through the LLM Gateway.',
          'Planner, Retriever, and Executor agents interact with enterprise APIs via MCP-inspired tool interfaces.',
          'Response Validation verifies citations against retrieved chunks before streaming to the user.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'BeetleBot Multi-Agent Architecture',
          layers: [
            { nodes: [{ title: 'User Query -> Conversation Router -> LLM Gateway', sub: 'Model Routing · Fallback · Cost Control', tone: 'cyan' }] },
            { nodes: [{ title: 'LangGraph Supervisor', sub: 'Session Memory & Multi-Step Reasoning Loop', tone: 'indigo' }] },
            {
              nodes: [
                { title: 'Planner Agent', sub: 'Task Decomposition', tone: 'emerald' },
                { title: 'Retriever Agent', sub: 'Vector DB Search', tone: 'emerald' },
                { title: 'Executor Agent', sub: 'Enterprise REST / MCP Tools', tone: 'emerald' }
              ]
            },
            { nodes: [{ title: 'Response Validation -> Grounded Answer', sub: 'Citation Check + Langfuse Trace Logging', tone: 'amber' }] }
          ]
        })
      },
      pipeline: {
        label: '03. Document Ingestion Pipeline',
        decisions: [
          'Asynchronous Kafka / MSK topics decouple document uploads from heavy extraction and chunking workers.',
          'Argo Workflows orchestrates reproducible re-indexing and embedding batch pipelines.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'BeetleBot Document Ingestion Pipeline',
          layers: [
            { nodes: [{ title: 'Document Upload -> Amazon S3', sub: 'Versioned Raw Knowledge Corpus', tone: 'cyan' }] },
            { nodes: [{ title: 'Kafka / MSK Topic -> Argo Workflows', sub: 'Event-Driven Extraction & Chunking Workers', tone: 'indigo' }] },
            { nodes: [{ title: 'Chunking + Metadata + Embeddings', sub: 'Semantic Boundaries & Access-Control Tags', tone: 'emerald' }] },
            { nodes: [{ title: 'Vector Database Index', sub: 'Low-Latency RAG Retrieval & Citation Metadata', tone: 'amber' }] }
          ]
        })
      },
      workflow: {
        label: '04. End-to-End Conversation Flow',
        decisions: [
          'Every turn traces latency across Gateway, Vector Store, Tool Calls, and LLM Endpoint via OpenTelemetry.',
          'Tool execution results are injected back into LangGraph state for deterministic synthesis.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'BeetleBot Conversation Flow',
          layers: [
            { nodes: [{ title: '1. FastAPI on EKS -> LLM Gateway', sub: 'Select Optimal Model & Policy Tier', tone: 'cyan' }] },
            { nodes: [{ title: '2. LangGraph -> Vector Store', sub: 'Retrieve Top-K Grounded Context Chunks', tone: 'indigo' }] },
            { nodes: [{ title: '3. Plan & Execute Enterprise Tools', sub: 'REST APIs · Analytics · Search Tools', tone: 'emerald' }] },
            { nodes: [{ title: '4. Grounded Response & Telemetry', sub: 'Stream Answer + OTel / Langfuse / Grafana Metrics', tone: 'amber' }] }
          ]
        })
      },
      deployment: {
        label: '05. AWS EKS Deployment Inventory',
        decisions: [
          'Production Kubernetes, FastAPI, LangGraph, Kafka, Argo Workflows, and observability stack on AWS.',
          'Amazon EKS, ECR, ALB/WAF, MSK, S3, RDS, and Secrets Manager back enterprise runtime and security.'
        ],
        inventory: [
          ['FastAPI + LangChain + LangGraph', 'Core backend API & multi-agent orchestrator', 'Implemented'],
          ['Kafka + Argo Workflows + Docker', 'Event-driven ingestion & pipeline orchestration', 'Implemented'],
          ['LLM Gateway + Agent Memory + Vector DB', 'Model routing, fallback, cost control & RAG store', 'Implemented'],
          ['OpenTelemetry + Prometheus + Grafana + Langfuse', 'Distributed tracing, SLOs & agent observability', 'Implemented'],
          ['Amazon EKS + ECR + ALB/WAF', 'AWS Kubernetes runtime & edge security', 'Implemented'],
          ['Amazon MSK + S3 + RDS + Secrets Manager', 'AWS managed messaging, storage & secrets', 'Implemented']
        ]
      },
      adr: {
        label: '06. Architecture Decisions (ADRs)',
        decisions: [
          'Focuses on decoupling model providers, asynchronous ingestion, and end-to-end agent observability.',
          'Captures core tradeoffs across LLM routing, Kafka ingestion, and vector storage isolation.'
        ],
        adrs: [
          {
            id: 'ADR-01',
            title: 'Why an explicit LLM Gateway instead of direct SDK calls inside agents?',
            status: 'Implemented',
            rationale: 'Centralizes model routing, automatic fallback across providers, rate limiting, PII redaction hooks, and per-team token budget enforcement without touching agent business logic.',
            tradeoff: 'Adds one lightweight network hop; negligible compared to LLM inference latency.'
          },
          {
            id: 'ADR-02',
            title: 'Why Kafka + Argo Workflows instead of synchronous document ingestion APIs?',
            status: 'Implemented',
            rationale: 'Large enterprise document batches take minutes to parse, chunk, and embed — event-driven Kafka queues + Argo DAGs guarantee backpressure control, retries, and reproducible re-indexing.',
            tradeoff: 'Users receive async indexing status instead of immediate blocking responses.'
          },
          {
            id: 'ADR-03',
            title: 'Why separate Vector DB retrieval from RDS session/application storage?',
            status: 'Implemented',
            rationale: 'Keeps high-dimensional ANN search scaling independent from transactional conversation state, user RBAC, and audit logs.',
            tradeoff: 'Metadata filtering must stay synchronized between S3/RDS permissions and vector payloads.'
          }
        ]
      }
    }
  },

  lastenheft: {
    title: '04 · Lastenheft Assistant — OpenShift Agentic Spec Engine',
    cloud: 'Red Hat OpenShift / Kubernetes',
    pattern: 'Planner–Executor–Reflection',
    summary:
      'Agentic engineering specification (Lastenheft) generator deployed on Red Hat OpenShift, featuring Planner–Executor–Reflection loops, strict Pydantic validation, Unleash feature flags, and Prometheus/OTel monitoring.',
    tags: ['Red Hat OpenShift', 'FastAPI', 'LangChain', 'GPT-4o', 'Pydantic', 'OpenTelemetry', 'Unleash'],
    views: {
      hld: {
        label: '01. High-Level Architecture',
        decisions: [
          'Deployed on an enterprise Red Hat OpenShift Kubernetes cluster across isolated Application, AI Processing, and Monitoring namespaces.',
          'Unleash feature management enables safe rollout of prompt versions and reflection thresholds.',
          'Pydantic validation guarantees every generated specification section conforms to strict engineering contracts.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Lastenheft Assistant High-Level Architecture',
          layers: [
            { nodes: [{ title: 'Engineering User -> OpenShift Route / Ingress', sub: 'Document Assistant UI · JWT / OAuth2', tone: 'cyan' }] },
            { nodes: [{ title: 'Application Namespace', sub: 'FastAPI Backend · Background Processing Pods · Document Formatter', tone: 'indigo' }] },
            { nodes: [{ title: 'AI Processing Namespace', sub: 'LangChain Orchestrator · Planner / Executor / Reflection · Pydantic', tone: 'emerald' }] },
            {
              nodes: [
                { title: 'GPT-4o Endpoint', sub: 'Prompt & Tool Orchestration', tone: 'cyan' },
                { title: 'Observability & Feature Flags', sub: 'OTel · Prometheus · Grafana · Unleash', tone: 'amber' }
              ]
            }
          ]
        })
      },
      component: {
        label: '02. Planner–Executor–Reflection',
        decisions: [
          'Planner Agent decomposes complex engineering requirements into structured specification sections.',
          'Executor Agent generates section content and validates schema compliance via Pydantic.',
          'Reflection Agent evaluates completeness and loops back for targeted correction until quality passes.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Planner Executor Reflection Architecture',
          layers: [
            { nodes: [{ title: 'Engineering Requirements Input', sub: 'Structured & Unstructured System Inputs', tone: 'cyan' }] },
            { nodes: [{ title: 'Planner Agent', sub: 'Decomposes Requirements into Specification Graph', tone: 'indigo' }] },
            { nodes: [{ title: 'Executor Agent + Pydantic Schema Validation', sub: 'GPT-4o Section Generation & Contract Enforcement', tone: 'emerald' }] },
            { nodes: [{ title: 'Reflection Agent (Quality Loop)', sub: 'Evaluate Quality -> Regenerate if Needed -> Final Lastenheft', tone: 'amber' }] }
          ]
        })
      },
      pipeline: {
        label: '03. OpenShift Cluster Topology',
        decisions: [
          'Namespace isolation separates ingress-facing FastAPI pods from worker pods and monitoring stacks.',
          'OpenShift RBAC, ConfigMaps/Secrets, and Kubernetes HPA govern security and horizontal pod scaling.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'OpenShift Deployment Architecture',
          layers: [
            { nodes: [{ title: 'OpenShift Router + RBAC', sub: 'TLS Termination · Service Accounts · Secrets', tone: 'cyan' }] },
            {
              nodes: [
                { title: 'Application Namespace', sub: 'FastAPI · UI · Formatter', tone: 'indigo' },
                { title: 'AI Processing Namespace', sub: 'Agent Worker Pods · HPA', tone: 'emerald' }
              ]
            },
            { nodes: [{ title: 'Monitoring Namespace', sub: 'OpenTelemetry Collector · Prometheus · Grafana · Unleash', tone: 'amber' }] }
          ]
        })
      },
      workflow: {
        label: '04. End-to-End Generation Flow',
        decisions: [
          'Iterative reflection ensures missing edge cases or ambiguous acceptance criteria are caught before export.',
          'Every generation loop emits OpenTelemetry spans for latency and token-cost profiling.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Lastenheft End-to-End Workflow',
          layers: [
            { nodes: [{ title: '1. Submit Requirements -> FastAPI', sub: 'Validate Request & Feature Flags (Unleash)', tone: 'cyan' }] },
            { nodes: [{ title: '2. Planner & Executor Generation', sub: 'Decompose -> GPT-4o Generate -> Pydantic Validate', tone: 'indigo' }] },
            { nodes: [{ title: '3. Reflection Quality Gate', sub: 'Insufficient? Loop Correction : Approved -> Format', tone: 'amber' }] },
            { nodes: [{ title: '4. Deliver Structured Lastenheft', sub: 'Return Validated Spec Document to Engineering User', tone: 'emerald' }] }
          ]
        })
      },
      deployment: {
        label: '05. OpenShift Deployment Inventory',
        decisions: [
          'Red Hat OpenShift & Kubernetes orchestration running FastAPI, LangChain, GPT-4o, Pydantic, OTel, Prometheus, Grafana, and Unleash.',
          'Kubernetes HPA handles horizontal pod autoscaling for agent workers.'
        ],
        inventory: [
          ['Red Hat OpenShift / Kubernetes', 'Enterprise container cluster & namespace isolation', 'Implemented'],
          ['FastAPI + LangChain + GPT-4o', 'Backend API & Planner-Executor-Reflection runtime', 'Implemented'],
          ['Pydantic', 'Strict structured specification schema validation', 'Implemented'],
          ['OpenTelemetry + Prometheus + Grafana', 'Distributed tracing, metrics & alerting', 'Implemented'],
          ['Unleash', 'Feature flags & safe prompt/model rollout', 'Implemented'],
          ['Kubernetes HPA', 'Horizontal pod autoscaling for agent workers', 'Implemented']
        ]
      },
      adr: {
        label: '06. Architecture Decisions (ADRs)',
        decisions: [
          'Justifies enterprise Kubernetes deployment, self-correcting reflection loops, and progressive feature delivery.',
          'All telemetry and validation contracts are built into the specification pipeline.'
        ],
        adrs: [
          {
            id: 'ADR-01',
            title: 'Why Planner–Executor–Reflection + Pydantic instead of single-shot LLM generation?',
            status: 'Implemented',
            rationale: 'Engineering specifications (Lastenheft) require strict section completeness, measurable requirements, and schema conformity. Reflection catches omissions and forces targeted regeneration before user delivery.',
            tradeoff: 'Increases per-document token usage and latency; bounded by max reflection iterations.'
          },
          {
            id: 'ADR-02',
            title: 'Why Red Hat OpenShift isolated namespaces instead of a single shared deployment?',
            status: 'Implemented',
            rationale: 'Separating Application, AI Processing, and Monitoring namespaces enforces least-privilege RBAC, independent resource quotas, and clean blast-radius isolation under enterprise governance.',
            tradeoff: 'Requires cross-namespace service routing and network policy configuration.'
          },
          {
            id: 'ADR-03',
            title: 'Why Unleash feature flags in an AI specification service?',
            status: 'Implemented',
            rationale: 'Enables progressive rollouts, A/B testing of prompt templates or reflection strictness, and instant rollback without redeploying containers.',
            tradeoff: 'Requires flag lifecycle hygiene to retire stale experimental toggles.'
          }
        ]
      }
    }
  },

  ava: {
    title: '05 · AVA Chatbot — Multimodal Document Intelligence',
    cloud: 'Microsoft Azure',
    pattern: 'Multimodal RAG + Dynamic Tool Selection',
    summary:
      'Azure-hosted multimodal assistant processing scanned images, PDFs, and text queries through dynamic tool selection powered by EasyOCR, PyMuPDF, FAISS, Transformers, PyTorch, LangChain, and FastAPI.',
    tags: ['Azure', 'FastAPI', 'LangChain', 'EasyOCR', 'PyMuPDF', 'FAISS', 'PyTorch'],
    views: {
      hld: {
        label: '01. High-Level Architecture',
        decisions: [
          'Input Router classifies incoming payloads (PDF, scanned image, natural-language query) before dispatching specialized extractors.',
          'Combines PyMuPDF for native PDFs and EasyOCR + PyTorch for scanned or image-heavy documents.',
          'FAISS vector indexing with Transformers embeddings delivers low-latency similarity retrieval.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AVA Chatbot High-Level Architecture',
          layers: [
            { nodes: [{ title: '01 · Azure Application Layer', sub: 'Chat / Upload UI · FastAPI Backend · Authentication', tone: 'cyan' }] },
            { nodes: [{ title: '02 · Multimodal Processing', sub: 'Input Router · PyMuPDF (PDF) · EasyOCR (Images) · Normalization', tone: 'indigo' }] },
            { nodes: [{ title: '03 · Agentic Orchestration', sub: 'LangChain Orchestrator · Dynamic Tool Selection · Validation', tone: 'emerald' }] },
            { nodes: [{ title: '04–05 · AI, Retrieval & Azure Infra', sub: 'Transformers · PyTorch · FAISS · Multimodal LLM · Blob Storage · Key Vault', tone: 'amber' }] }
          ]
        })
      },
      component: {
        label: '02. Dynamic Multimodal Agent',
        decisions: [
          'Input Classification Agent routes each request to Document, Image/OCR, Retrieval, or Reasoning tools dynamically.',
          'Grounding & output validation checks mitigate hallucination across mixed text + visual extractions.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AVA Dynamic Multimodal Agent Architecture',
          layers: [
            { nodes: [{ title: 'User Input -> Input Classification Agent', sub: 'Detects Text, PDF, Scanned Image, or Hybrid Query', tone: 'cyan' }] },
            {
              nodes: [
                { title: 'Document Tool', sub: 'PyMuPDF Parser', tone: 'indigo' },
                { title: 'Image / OCR Tool', sub: 'EasyOCR + PyTorch', tone: 'indigo' },
                { title: 'Retrieval Tool', sub: 'FAISS + Embeddings', tone: 'indigo' }
              ]
            },
            { nodes: [{ title: 'LangChain Orchestrator -> Multimodal LLM', sub: 'Context Synthesis + Grounding / Output Validation', tone: 'emerald' }] }
          ]
        })
      },
      pipeline: {
        label: '03. Multimodal RAG Pipeline',
        decisions: [
          'Unified normalization layer converts both EasyOCR text regions and PyMuPDF page blocks into metadata-rich chunks.',
          'Transformers embeddings populate FAISS indexes for fast top-k similarity retrieval.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AVA Multimodal Ingestion Pipeline',
          layers: [
            { nodes: [{ title: 'PDF / Image / Document Upload', sub: 'Input Classification & Format Routing', tone: 'cyan' }] },
            { nodes: [{ title: 'EasyOCR / PyMuPDF Extraction', sub: 'Layout-Aware Text & Visual Region Extraction', tone: 'indigo' }] },
            { nodes: [{ title: 'Normalization -> Chunking -> Transformers', sub: 'PyTorch Embedding Generation', tone: 'emerald' }] },
            { nodes: [{ title: 'FAISS Vector Index -> Grounded Answer', sub: 'Similarity Retrieval -> Multimodal LLM Context', tone: 'amber' }] }
          ]
        })
      },
      workflow: {
        label: '04. End-to-End Multimodal Flow',
        decisions: [
          'Supports zero-friction mixed queries where users upload a scanned schematic or PDF and ask follow-up questions in one session.',
          'End-to-end multimodal extraction, FAISS retrieval, and Azure monitoring.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AVA End-to-End Workflow',
          layers: [
            { nodes: [{ title: '1. Upload Document / Image or Ask Question', sub: 'FastAPI Multipart Endpoint', tone: 'cyan' }] },
            { nodes: [{ title: '2. Dynamic Tool Routing', sub: 'PyMuPDF vs EasyOCR vs FAISS Index', tone: 'indigo' }] },
            { nodes: [{ title: '3. Multimodal Reasoning & Validation', sub: 'LangChain + Multimodal LLM + Grounding Check', tone: 'emerald' }] },
            { nodes: [{ title: '4. Cited Multimodal Response', sub: 'Delivered to User Chat Interface', tone: 'amber' }] }
          ]
        })
      },
      deployment: {
        label: '05. Azure Deployment Inventory',
        decisions: [
          'Full Azure multimodal stack combining FastAPI, LangChain, EasyOCR, PyMuPDF, FAISS, Transformers, and PyTorch.',
          'Azure Blob Storage, Key Vault, and Azure Monitor provide document persistence, secrets management, and telemetry.'
        ],
        inventory: [
          ['Azure Application Hosting', 'Cloud hosting for FastAPI & multimodal UI', 'Implemented'],
          ['FastAPI + LangChain', 'Backend API & dynamic tool orchestration', 'Implemented'],
          ['EasyOCR + PyMuPDF', 'Image OCR & PDF parsing pipelines', 'Implemented'],
          ['FAISS + Transformers + PyTorch', 'High-speed vector index & deep learning embeddings', 'Implemented'],
          ['Azure OpenAI / Multimodal Endpoint', 'Multimodal LLM reasoning', 'Implemented'],
          ['Azure Blob Storage + Key Vault + Monitor', 'Document persistence, secrets & telemetry', 'Implemented']
        ]
      },
      adr: {
        label: '06. Architecture Decisions (ADRs)',
        decisions: [
          'Explains multimodal input routing, dual PDF/OCR extraction, and local vs managed vector indexing tradeoffs.',
          'Captures Azure storage, secrets, and observability architecture choices.'
        ],
        adrs: [
          {
            id: 'ADR-01',
            title: 'Why an Input Classification Agent + dynamic tool selection over a fixed pipeline?',
            status: 'Implemented',
            rationale: 'Users mix native PDFs, scanned images, and pure text questions. Classifying intent first avoids running expensive EasyOCR/PyTorch passes when native PDF text or cached FAISS chunks suffice.',
            tradeoff: 'Misclassification adds a fallback retry; mitigated by deterministic MIME-type + heuristic pre-checks.'
          },
          {
            id: 'ADR-02',
            title: 'Why pair PyMuPDF with EasyOCR instead of relying on a single parser?',
            status: 'Implemented',
            rationale: 'PyMuPDF extracts crisp digital PDF text and layout metadata in milliseconds, while EasyOCR captures embedded diagrams, tables, and scanned images that text-only parsers miss.',
            tradeoff: 'Requires a unified normalization step to deduplicate overlapping page text and OCR regions.'
          },
          {
            id: 'ADR-03',
            title: 'Why FAISS + Transformers embeddings alongside Azure Blob Storage and Monitor?',
            status: 'Implemented',
            rationale: 'FAISS delivers sub-millisecond similarity lookup with zero external vector-DB licensing overhead for focused document sets, while Blob Storage + Azure Monitor provide durability and observability.',
            tradeoff: 'Sharding/multi-replica sync requires external index snapshots when scaling horizontally.'
          }
        ]
      }
    }
  },

  copilot: {
    title: '06 · AI Voice Interview Coach — Resume & JD Mock Studio',
    cloud: 'macOS 14.2+ (Full Desktop Studio) + OpenAI API',
    pattern: 'Dossier Interview Planner + AI Voice + LangGraph Grader',
    summary:
      'Open-source local-first macOS voice mock-interview studio that parses uploaded Resume, Job Description, and Project Docs to prepare a personalized interview plan, speaks questions via female OpenAI TTS, captures answers via Swift AVAudioEngine in RAM, and grades technical & grounding accuracy 0–100%.',
    tags: ['Electron 33', 'OpenAI TTS / STT', 'Swift Mic', 'FastAPI', 'LangGraph', 'Responses API', 'ChromaDB', 'SQLite'],
    views: {
      hld: {
        label: '01. High-Level Architecture',
        decisions: [
          'Full normal macOS desktop window (not an overlay/stealth app): Electron renderer runs sandboxed (contextIsolation=true, nodeIntegration=false); OpenAI keys remain strictly in Python backend (.env / app_settings).',
          'AI Interview Planner reads across the full uploaded Resume, Job Description, and Project Documents to prepare a personalized interview queue citing exact CV/JD sources.',
          'Female OpenAI TTS voice (coral / nova / shimmer) speaks each question aloud from RAM while Swift AVAudioEngine captures the candidate spoken response with zero disk audio files.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AI Voice Interview Coach High-Level Architecture',
          layers: [
            { nodes: [{ title: '01 · Full Desktop Studio (Electron 33 + React 18 + Zustand)', sub: 'Resume/JD Intake · Prepared Deck · Voice Player · Scorecard', tone: 'cyan' }] },
            { nodes: [{ title: '02 · Native Swift Mic Helper + Electron IPC', sub: 'AVAudioEngine Mic (16 kHz PCM16 RAM) · Explicit TCC Consent', tone: 'indigo' }] },
            { nodes: [{ title: '03 · FastAPI Control Plane (127.0.0.1:8765)', sub: 'Mock Prep / Next-Q / Evaluate / Speak REST + 13 Typed WS Events', tone: 'emerald' }] },
            {
              nodes: [
                { title: 'LangGraph Orchestrator', sub: 'Dossier Planner + Rubric Evaluator', tone: 'cyan' },
                { title: 'OpenAI Voice & Reasoning', sub: 'TTS (coral/nova) · STT · Responses API', tone: 'indigo' },
                { title: 'SQLite + ChromaDB', sub: '10 UUID Tables · Resume/JD/Project RAG', tone: 'amber' }
              ]
            }
          ]
        })
      },
      component: {
        label: '02. LangGraph Planner & Evaluator',
        decisions: [
          'Dossier Planner (_gather_candidate_dossier + prepare_interview_plan) spreads sampling across all uploaded Resume/JD/Project chunks + metadata skills to avoid generic questions.',
          'Compiled LangGraph StateGraph (retrieve_eval_evidence -> compose_eval_prompt) scores candidate replies 0-100 across 4 pillars (/25 each).',
          'Follow-up Probe mode uses candidate missed concepts to synthesize & speak the next deeper question automatically.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AI Voice Interview Coach LangGraph Planner and Evaluator Architecture',
          layers: [
            { nodes: [{ title: 'Dossier Question Planner + OpenAI TTS', sub: 'Reads Resume + JD + Portfolio -> Prepares 6 Qs -> Speaks Q1', tone: 'cyan' }] },
            { nodes: [{ title: 'Candidate Spoken / Typed Answer Capture', sub: 'Push-to-Talk Mic -> In-Memory WAV -> gpt-4o-mini-transcribe', tone: 'indigo' }] },
            { nodes: [{ title: 'LangGraph Evaluator StateGraph', sub: 'retrieve_eval_evidence (JD+CV+Projects) -> compose_eval_prompt', tone: 'emerald' }] },
            {
              nodes: [
                { title: 'Responses API Rubric Stream', sub: 'Score 0-100 + Missed Points', tone: 'amber' },
                { title: 'Ideal Architect Answer + Probe', sub: 'Model Pitch + Adaptive Follow-Up', tone: 'slate' }
              ]
            }
          ]
        })
      },
      pipeline: {
        label: '03. Dossier RAG & In-Memory Voice Pipeline',
        decisions: [
          'All audio buffers live strictly in RAM (8s/channel mic ring buffer + in-memory TTS MP3 + ephemeral BytesIO WAV for STT), keeping raw_audio_files_on_disk at 0.',
          'KnowledgeService ingests PDF (PyMuPDF), DOCX (python-docx), MD, TXT and inline pasted JDs into ChromaDB + SQLite alongside 6 grounded project profiles.',
          'Dual-query retrieval matches both the asked question and technologies/projects mentioned in the candidate reply.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AI Voice Interview Coach RAG and Voice Pipeline',
          layers: [
            { nodes: [{ title: 'Resume + JD + Portfolio Ingestion', sub: 'PyMuPDF · python-docx · Pasted JD -> ChromaDB + SQLite Chunks', tone: 'cyan' }] },
            { nodes: [{ title: 'Spread Dossier Sampling -> Interview Deck', sub: 'Extracts Candidate Skills & JD Gaps -> 6 Tailored Questions', tone: 'indigo' }] },
            { nodes: [{ title: 'RAM Voice IO (TTS + Mic -> Ephemeral STT)', sub: 'OpenAI TTS MP3 Blob/AudioContext <-> Swift Mic -> Transcribed Turn', tone: 'emerald' }] },
            { nodes: [{ title: 'Accuracy Rubric & Coaching Synthesis', sub: 'Tech Accuracy · KB Grounding · Trade-offs · Clarity -> Scorecard', tone: 'amber' }] }
          ]
        })
      },
      workflow: {
        label: '04. End-to-End Voice Practice Loop',
        decisions: [
          'User uploads Resume PDF + uploads/pastes target JD on Dashboard and clicks Start Session.',
          'AI extracts skills & JD requirements, prepares a visible Q1..Q6 interview plan showing source basis, and speaks Question 1 aloud immediately.',
          'Candidate speaks answer via Mic -> AI grades accuracy 0-100% -> Candidate drills with Follow-Up Probe or advances cleanly through the prepared plan.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'AI Voice Interview Coach Workflow',
          layers: [
            { nodes: [{ title: '1. Upload Resume & Paste/Upload JD', sub: 'Dashboard Quick Intake -> POST /mock/prepare', tone: 'cyan' }] },
            { nodes: [{ title: '2. AI Prepares Question Plan & Speaks Q1', sub: 'Skill/JD Brief + 6 Grounded Questions + Female TTS (coral/nova)', tone: 'indigo' }] },
            { nodes: [{ title: '3. Candidate Speaks Reply -> Stop & Grade', sub: 'Swift Mic RAM -> STT -> LangGraph Rubric Evaluation Stream', tone: 'emerald' }] },
            { nodes: [{ title: '4. Follow-Up Probe & Session Analytics', sub: 'Drills Missed Concepts -> Overall Completeness Score · Zero Disk Audio', tone: 'amber' }] }
          ]
        })
      },
      deployment: {
        label: '05. Stack & Component Inventory',
        decisions: [
          'Built as a full opaque macOS Apple Silicon studio app (not a transparent overlay), zero screen-capture IPC, and clean separation between desktop UI and FastAPI control plane.',
          'Verified with Ruff, Mypy, Pytest (mocked OpenAI + temp DB), TypeScript checks, Vitest, and macOS electron-builder packaging.'
        ],
        inventory: [
          ['Electron 33 + React 18 + Zustand 5', 'Full opaque dark macOS studio UI (no overlay or screen capture)', 'Implemented'],
          ['OpenAI TTS (gpt-4o-mini-tts / tts-1)', 'Natural female interviewer voices (coral, nova, shimmer, sage) in RAM', 'Implemented'],
          ['Swift AVAudioEngine + gpt-4o-mini-transcribe', 'Push-to-Talk microphone capture & STT with zero disk audio files', 'Implemented'],
          ['FastAPI + Typed WebSockets (127.0.0.1:8765)', 'Prep/Next-Q/Evaluate/Speak routes, 13 WS events & strict local CORS', 'Implemented'],
          ['LangGraph StateGraph + OpenAI Responses API', 'Dossier question planner & streamed 0-100% accuracy evaluator', 'Implemented'],
          ['SQLite + Alembic (10 Tables) + ChromaDB', 'Prepared questions, transcripts, scores, uploaded docs & usage ledger', 'Implemented'],
          ['Pytest + Ruff + Mypy + Vitest + tsc', '23 backend tests (mocked OpenAI), 5 Vitest UI tests & static type checks', 'Implemented']
        ]
      },
      adr: {
        label: '06. Architecture Decisions (ADRs)',
        decisions: [
          'Documents core ethical design, dossier planning, voice pipeline, and security decisions.',
          'Prioritizes genuine interview preparation over passive assistance.'
        ],
        adrs: [
          {
            id: 'ADR-01',
            title: 'Why pre-prepare a dossier-grounded Interview Plan instead of asking 1 generic question at a time?',
            status: 'Implemented',
            rationale: 'Sampling evenly across the entire Resume, uploaded/pasted JD, and project docs up front ensures every question probes real candidate claims and JD requirements, while letting the candidate see the interview syllabus and drill follow-ups interactively.',
            tradeoff: 'Initial session setup takes one structured planner call (~3s) before speaking Question 1.'
          },
          {
            id: 'ADR-02',
            title: 'Why a full opaque desktop studio instead of a floating transparent overlay?',
            status: 'Implemented',
            rationale: 'A dedicated opaque studio communicates unambiguously to recruiters and engineers that this is an interactive mock-interview coaching workspace with zero stealth or call-interception intent.',
            tradeoff: 'Designed as a primary practice window rather than a side overlay.'
          },
          {
            id: 'ADR-03',
            title: 'Why bounded RAM buffers + in-memory TTS MP3 & ephemeral BytesIO WAV over disk audio files?',
            status: 'Implemented',
            rationale: 'Guarantees zero raw audio retention on disk (raw_audio_files_on_disk=0), enforces CSP media-src data/blob isolation in Chromium, and avoids storing voice recordings locally.',
            tradeoff: 'Raw speech recordings cannot be replayed after transcripts and rubric evaluations are persisted.'
          },
          {
            id: 'ADR-04',
            title: 'Why OpenAI Responses API + TTS + LangGraph StateGraph over Assistants API?',
            status: 'Implemented',
            rationale: 'Combines deterministic ChromaDB/SQLite retrieval, delta-streamed scoring, and low-latency female speech synthesis with explicit token and cost metering in SQLite.',
            tradeoff: 'Chunking, rubric extraction, and prompt orchestration are maintained directly in application code.'
          }
        ]
      }
    }
  },

  eaap: {
    title: '07 · Enterprise Agentic AI Platform (EAAP) — 8-Layer Multi-Agent System',
    cloud: 'Local-First (Python 3.12 · ₹0 Infra) + Pluggable Mock / Ollama / OpenAI',
    pattern: '8-Layer LangGraph StateGraph + SSE Streaming + HITL Checkpointer',
    summary:
      'Open-source, local-first multi-agent orchestration platform combining a Streamlit Command Center, FastAPI SSE gateway, 5 specialist LangGraph agents, allowlisted MCP-ready tools, multi-format local document ingestion, SQLite checkpoint pause/resume, and PDF/DOCX executive report export.',
    tags: ['LangGraph', 'FastAPI + SSE', 'Streamlit', 'SQLite WAL', 'MCP Schemas', 'OpenAI / Ollama / Mock', 'pypdf / docx'],
    views: {
      hld: {
        label: '01. High-Level Architecture',
        decisions: [
          'Strict 8-layer separation: Streamlit (frontend/app.py) acts purely as a thin HTTP/SSE client with zero embedded orchestration logic.',
          'Provider-independent LLMProviderFactory swaps seamlessly between Mock (offline CI), Ollama (qwen2.5:3b on 16 GB Apple Silicon), and OpenAI without changing graph or agent code.',
          'Zero-cost Phase 1 baseline runs fully offline on Python 3.12 + SQLite WAL while preserving clean BaseDocumentRetriever and MCP protocol boundaries for Phase 2.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'EAAP 8-Layer High-Level Architecture',
          layers: [
            { nodes: [{ title: 'Layer 1 · Streamlit Command Center (frontend/app.py)', sub: 'Chat Console · Live ECharts Topology · HITL Controls · PDF/DOCX Export', tone: 'cyan' }] },
            { nodes: [{ title: 'Layer 2 · FastAPI + Uvicorn Gateway (127.0.0.1:8000)', sub: '/health · /agent/run & /stream (SSE) · /approve · /reject · /export · /knowledge', tone: 'indigo' }] },
            { nodes: [{ title: 'Layer 3 · LangGraph StateGraph Orchestrator', sub: 'Planner -> Researcher -> Analyst -> Approval Gate -> Executor -> Reviewer -> Finalizer', tone: 'emerald' }] },
            {
              nodes: [
                { title: 'Layer 4 · LLM Abstraction', sub: 'Mock · Ollama · OpenAI Factory', tone: 'cyan' },
                { title: 'Layer 5 & 7 · Tools + Security', sub: '7 Allowlisted Tools · MCP Schemas · Path Guard', tone: 'indigo' },
                { title: 'Layer 6 & 8 · SQLite WAL + Eval', sub: 'Checkpoints · Audit Trail · Quality Scorer', tone: 'amber' }
              ]
            }
          ]
        })
      },
      component: {
        label: '02. Multi-Agent Graph & HITL',
        decisions: [
          'Shared typed AgentState flows across 5 specialist agents (Planner, Researcher, Analyst, Executor, Reviewer) plus router, approval_gate, error_handler, and finalizer control nodes.',
          'When require_approval=True and a write-restricted tool (save_report) is proposed, approval_gate pauses via LangGraph interrupt() and persists state in SQLiteCheckpointSaver.',
          'Reviewer runs deterministic evaluate_workflow_state() scoring completeness, groundedness, and policy compliance, routing back to Planner within retry budget if needed.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'EAAP Multi-Agent StateGraph and HITL Architecture',
          layers: [
            { nodes: [{ title: 'Planner -> Researcher -> Analyst', sub: '4-Step Plan · Read/Compute Tool Calls · Markdown Report + Proposed Action', tone: 'cyan' }] },
            { nodes: [{ title: 'Approval Gate (LangGraph interrupt + SQLiteCheckpointSaver)', sub: 'Persists Graph Checkpoints & Writes -> Pauses as awaiting_approval', tone: 'amber' }] },
            {
              nodes: [
                { title: 'POST /approve -> Executor', sub: 'Command(resume=True) -> save_report', tone: 'emerald' },
                { title: 'POST /reject -> Reviewer', sub: 'Skips Write Tool Safely', tone: 'slate' }
              ]
            },
            { nodes: [{ title: 'Reviewer -> Finalizer + Long-Term Memory', sub: 'evaluate_workflow_state() · Audit Log · Distilled SQLite Memory', tone: 'indigo' }] }
          ]
        })
      },
      pipeline: {
        label: '03. Local Ingestion, RAG & Tool Pipeline',
        decisions: [
          'Multi-format extractor (src/eaap/core/ingestion.py) parses PDF (pypdf), Word (.docx/.doc via python-docx), Markdown, CSV, JSON, YAML, and logs into gitignored data/uploads/.',
          'LocalDocumentRetriever performs section chunking (## headers / 1,200-char slices) and lexical + 3x filename scoring behind the BaseDocumentRetriever protocol.',
          'ToolRegistry enforces Pydantic I/O validation, timeouts, AST-only arithmetic (calculator.py — no shell/eval), path confinement, and MCP JSON Schema export (to_mcp_tool()).'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'EAAP Ingestion, Retrieval, and Tool Execution Pipeline',
          layers: [
            { nodes: [{ title: 'Git-Safe Document Intake (data/uploads/ + data/knowledge_base/)', sub: 'PDF (pypdf) · DOCX/DOC (python-docx) · MD/TXT/CSV/JSON · Path Confinement', tone: 'cyan' }] },
            { nodes: [{ title: 'BaseDocumentRetriever Protocol (Phase 1 -> Phase 2 Ready)', sub: 'Section Chunker + Lexical/Filename Scorer (Swappable to pgvector/Embeddings)', tone: 'indigo' }] },
            { nodes: [{ title: 'Allowlisted ToolRegistry + MCP Schemas (7 Controlled Tools)', sub: 'document_search · knowledge_lookup · calculator · data_analysis · datetime · task_status · save_report', tone: 'emerald' }] },
            { nodes: [{ title: 'Executive Export & Immutable Audit (src/eaap/core/export.py)', sub: 'Markdown Report -> PDF (FPDF) & Word (.docx) Binary Stream', tone: 'amber' }] }
          ]
        })
      },
      workflow: {
        label: '04. End-to-End Streaming & Approval Flow',
        decisions: [
          'Streamlit posts to /api/v1/agent/run/stream and receives live stage_started and stage_completed SSE events so the active agent node lights up in real time.',
          'Approval pauses survive full FastAPI/Uvicorn restarts because graph_checkpoints and executions are persisted atomically in SQLite WAL mode.',
          'After completion, users inspect completeness/groundedness/policy metrics and download formatted PDF or Word (.docx) executive reports.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'EAAP End-to-End SSE and HITL Workflow',
          layers: [
            { nodes: [{ title: '1. Upload Local Docs (Optional) & Submit Business Prompt', sub: 'POST /knowledge/upload -> POST /agent/run/stream (SSE)', tone: 'cyan' }] },
            { nodes: [{ title: '2. Live Per-Agent Execution Stream', sub: 'Planner -> Researcher (Tools/RAG) -> Analyst (Benchmarks & Draft Report)', tone: 'indigo' }] },
            { nodes: [{ title: '3. Human-in-the-Loop Gate & Checkpoint Resume', sub: 'Pause at Approval Gate -> User Approves/Rejects -> /approve/stream -> Executor', tone: 'amber' }] },
            { nodes: [{ title: '4. Deterministic Quality Eval & Executive Export', sub: 'Reviewer Scoring -> Finalizer SQLite Turn -> GET /agent/{id}/export?format=pdf|docx', tone: 'emerald' }] }
          ]
        })
      },
      deployment: {
        label: '05. Stack & Component Inventory',
        decisions: [
          'Engineered for ₹0 local-first execution on Python 3.12 + uv lockfile across Apple Silicon (16 GB RAM) and Linux.',
          'All sensitive user uploads (data/uploads/) and report outputs (data/outputs/) remain gitignored locally while tests pass deterministically offline with MockLLMProvider.'
        ],
        inventory: [
          ['Streamlit Command Center (frontend/app.py)', 'Dark Architect UI, live ECharts topology, multi-file upload, HITL controls & downloads', 'Implemented'],
          ['FastAPI + Uvicorn Gateway (src/eaap/main.py)', '14 REST & SSE endpoints (/run/stream, /approve/stream, /export, /knowledge/upload)', 'Implemented'],
          ['LangGraph StateGraph + SQLiteCheckpointSaver', '5 agents, router, retry edge, error handler, interrupt() / Command(resume=...) state', 'Implemented'],
          ['LLMProviderFactory (Mock / Ollama / OpenAI)', 'Pluggable async interface tested offline (Mock), local (qwen2.5:3b), and cloud GPT', 'Implemented'],
          ['ToolRegistry + MCP Schemas (7 Allowlisted Tools)', 'Pydantic schemas, timeouts, AST calculator, sandboxed save_report & to_mcp_tool()', 'Implemented'],
          ['Multi-Format Ingestion + FPDF / python-docx', 'Git-safe local PDF/DOCX/DOC/MD/CSV/JSON parser + PDF & Word report exporter', 'Implemented'],
          ['SQLite WAL + Evaluation + Pytest / Ruff / Mypy', 'Conversations, executions, audit_events, long_term_memory & 26 verified tests', 'Implemented']
        ]
      },
      adr: {
        label: '06. Architecture Decisions (ADRs)',
        decisions: [
          'Captures the Phase 1 (v0.1) architectural boundaries enabling ₹0 local execution without compromising Phase 2 cloud/pgvector/MCP evolution.',
          'Enforces strict separation between UI, orchestration, allowlisted tools, and security controls.'
        ],
        adrs: [
          {
            id: 'ADR-01',
            title: 'Why SQLite WAL + custom LangGraph SQLiteCheckpointSaver instead of Postgres + Redis in Phase 1?',
            status: 'Implemented',
            rationale: 'Embedded SQLite WAL delivers zero-cost durability for conversations, audit logs, long-term memory, and graph interrupt/resume across server restarts with zero external services on a 16 GB Mac.',
            tradeoff: 'Single-writer local semantics suit single-node deployments; multi-replica scaling moves to PostgreSQL + Redis in Phase 2.'
          },
          {
            id: 'ADR-02',
            title: 'Why a provider-independent LLMProviderFactory (Mock, Ollama, OpenAI)?',
            status: 'Implemented',
            rationale: 'Keeping orchestration decoupled from model vendors allows deterministic offline CI tests (Mock), private 3B Apple Silicon inference (Ollama), and cloud reasoning (OpenAI) via .env config alone.',
            tradeoff: 'Requires maintaining a uniform async adapter contract across provider capabilities.'
          },
          {
            id: 'ADR-03',
            title: 'Why BaseDocumentRetriever + MCP JSON schemas ahead of pgvector & live MCP servers?',
            status: 'Implemented',
            rationale: 'Phase 1 delivers immediate local multi-format ingestion and lexical/filename scoring at ₹0 while isolating retrieval behind BaseDocumentRetriever and tools behind export_mcp_tools() for drop-in upgrades.',
            tradeoff: 'Lexical + filename scoring lacks dense semantic similarity until pgvector embeddings are plugged in.'
          },
          {
            id: 'ADR-04',
            title: 'Why HITL interrupt() gates, AST calculator, and gitignored data/uploads/?',
            status: 'Implemented',
            rationale: 'Blocks arbitrary shell/eval execution, confines writes inside data/outputs/, protects personal uploads from git commits, and guarantees sensitive actions never run without human approval.',
            tradeoff: 'Write-restricted tool workflows intentionally pause for explicit operator approval.'
          }
        ]
      }
    }
  }
};

let activeProject = 'sherlook';
let activeView = 'hld';
let inlineZoom = 1;
let modalZoom = 1;

function statusBadgeClass(status) {
  return status ? 'status-backed' : 'status-backed';
}

function applyInlineZoom() {
  const canvas = document.getElementById('inline-diagram-canvas');
  const label = document.getElementById('inline-zoom-label');
  if (canvas) {
    canvas.style.width = `${Math.round(inlineZoom * 100)}%`;
  }
  if (label) {
    label.textContent = `${Math.round(inlineZoom * 100)}%`;
  }
}

function openDiagramModal(title, svgMarkup) {
  const modal = document.getElementById('diagram-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-diagram-body');
  if (!modal || !modalTitle || !modalBody) return;

  modalZoom = 1;
  modalTitle.textContent = title;
  modalBody.innerHTML = `<div id="modal-diagram-canvas" class="modal-diagram-canvas">${svgMarkup}</div>`;
  const zoomLabel = document.getElementById('modal-zoom-label');
  if (zoomLabel) zoomLabel.textContent = '100%';
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDiagramModal() {
  const modal = document.getElementById('diagram-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function applyModalZoom() {
  const canvas = document.getElementById('modal-diagram-canvas');
  const label = document.getElementById('modal-zoom-label');
  if (canvas) {
    canvas.style.width = `${Math.round(modalZoom * 100)}%`;
  }
  if (label) {
    label.textContent = `${Math.round(modalZoom * 100)}%`;
  }
}

function renderArchitecture() {
  const project = ARCHITECTURES[activeProject];
  const panel = document.getElementById('arch-panel');
  if (!project || !panel) return;

  const view = project.views[activeView] || project.views.hld;
  const viewKeys = ['hld', 'component', 'pipeline', 'workflow', 'deployment', 'adr'];

  const subTabsHtml = viewKeys
    .map((key) => {
      const v = project.views[key];
      const active = key === activeView ? 'active' : '';
      return `<button class="sub-tab ${active}" type="button" data-view="${key}">${v.label}</button>`;
    })
    .join('');

  let visualHtml = '';
  if (view.inventory) {
    visualHtml = `
      <div class="inventory-wrap">
        <table class="inventory-table">
          <thead>
            <tr><th>Resource / Component</th><th>Responsibility</th><th>Status</th></tr>
          </thead>
          <tbody>
            ${view.inventory
              .map(
                ([res, resp, status]) => `
                <tr>
                  <td><strong>${res}</strong></td>
                  <td>${resp}</td>
                  <td><span class="status-tag ${statusBadgeClass(status)}">${status}</span></td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (view.adrs) {
    visualHtml = `
      <div class="adr-list">
        ${view.adrs
          .map(
            (adr) => `
            <article class="adr-card">
              <div class="adr-card-head">
                <span class="adr-id">${adr.id}</span>
                <span class="status-tag ${statusBadgeClass(adr.status)}">${adr.status}</span>
              </div>
              <h5>${adr.title}</h5>
              <p><strong>Rationale:</strong> ${adr.rationale}</p>
              <p class="adr-tradeoff"><strong>Tradeoff:</strong> ${adr.tradeoff}</p>
            </article>`
          )
          .join('')}
      </div>
    `;
  } else {
    visualHtml = `
      <div class="diagram-shell">
        <div class="diagram-toolbar">
          <span class="diagram-hint">Preview · Zoom or expand fullscreen</span>
          <div class="diagram-controls">
            <button id="zoom-out" class="ctrl-btn" type="button" aria-label="Zoom out">−</button>
            <span id="inline-zoom-label" class="zoom-readout">100%</span>
            <button id="zoom-in" class="ctrl-btn" type="button" aria-label="Zoom in">+</button>
            <button id="zoom-reset" class="ctrl-btn" type="button">Reset</button>
            <button id="expand-diagram" class="ctrl-btn ctrl-expand" type="button">Expand ⛶</button>
          </div>
        </div>
        <div class="arch-diagram-box">
          <div id="inline-diagram-canvas" class="inline-diagram-canvas">${view.svg}</div>
        </div>
      </div>
    `;
  }

  panel.innerHTML = `
    <div class="arch-panel-top">
      <div>
        <div class="arch-meta-badges">
          <span class="meta-chip">${project.cloud}</span>
          <span class="meta-chip meta-chip-accent">${project.pattern}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
      </div>
      <div class="sub-tabs" role="tablist" aria-label="Architecture deliverable views">
        ${subTabsHtml}
      </div>
    </div>

    <div class="arch-body-grid">
      ${visualHtml}
      <div class="arch-details">
        <h4>${view.label} — Key Design Decisions</h4>
        <ul class="arch-decisions">
          ${view.decisions.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <div class="tag-row">
          ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  inlineZoom = 1;
  applyInlineZoom();

  panel.querySelectorAll('.sub-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeView = btn.dataset.view;
      renderArchitecture();
    });
  });

  document.getElementById('zoom-in')?.addEventListener('click', () => {
    inlineZoom = Math.min(2, +(inlineZoom + 0.2).toFixed(2));
    applyInlineZoom();
  });

  document.getElementById('zoom-out')?.addEventListener('click', () => {
    inlineZoom = Math.max(0.6, +(inlineZoom - 0.2).toFixed(2));
    applyInlineZoom();
  });

  document.getElementById('zoom-reset')?.addEventListener('click', () => {
    inlineZoom = 1;
    applyInlineZoom();
  });

  document.getElementById('expand-diagram')?.addEventListener('click', () => {
    if (view.svg) {
      openDiagramModal(`${project.title} — ${view.label}`, view.svg);
    }
  });
}

function selectProjectArchitecture(projectKey, viewKey = 'hld', scrollToExplorer = true) {
  if (!ARCHITECTURES[projectKey]) return;
  activeProject = projectKey;
  activeView = viewKey;

  document.querySelectorAll('.arch-tab').forEach((t) => {
    const isMatch = t.dataset.arch === projectKey;
    t.classList.toggle('active', isMatch);
    t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });

  renderArchitecture();

  if (scrollToExplorer) {
    document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Primary project tabs
document.querySelectorAll('.arch-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    selectProjectArchitecture(tab.dataset.arch, 'hld', false);
  });
});

// Card "View Full Architecture" & ADR quick-jump triggers
document.querySelectorAll('[data-open-arch]').forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    const projectKey = trigger.dataset.openArch;
    const viewKey = trigger.dataset.openView || 'hld';
    selectProjectArchitecture(projectKey, viewKey, true);
  });
});

// Modal controls
document.getElementById('modal-close')?.addEventListener('click', closeDiagramModal);
document.getElementById('diagram-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'diagram-modal') closeDiagramModal();
});
document.getElementById('modal-zoom-in')?.addEventListener('click', () => {
  modalZoom = Math.min(2.4, +(modalZoom + 0.25).toFixed(2));
  applyModalZoom();
});
document.getElementById('modal-zoom-out')?.addEventListener('click', () => {
  modalZoom = Math.max(0.6, +(modalZoom - 0.25).toFixed(2));
  applyModalZoom();
});
document.getElementById('modal-zoom-reset')?.addEventListener('click', () => {
  modalZoom = 1;
  applyModalZoom();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDiagramModal();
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

// Mobile navigation drawer
const navToggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('mobile-nav');
navToggle?.addEventListener('click', () => {
  if (!mobileNav) return;
  const open = mobileNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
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
renderArchitecture();
