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
      const dash = node.proposed ? ' stroke-dasharray="5 3"' : '';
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
          'Solid borders represent resume/implementation-backed services; dashed borders indicate proposed hardening (Service Bus, Redis, APIM).'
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
                { title: 'Service Bus / Redis', sub: 'Proposed Scale Layer', tone: 'slate', proposed: true }
              ]
            }
          ]
        })
      },
      component: {
        label: '02. Component & Agent Architecture',
        decisions: [
          'Modular analysis workers (LAH, Bundling/RSC, CBD, Offer Comparison) run behind a unified Case Processing API.',
          'Proposed LangGraph Supervisor formalizes state transitions and retry policies across procurement adapters.',
          'Buyer review gate supports Approve, Skip, or Rerun on individual analysis modules.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'Sherlook AI 2.0 Component Architecture',
          layers: [
            { nodes: [{ title: 'FastAPI Case Service', sub: 'Case Trigger · Status Polling · RBAC', tone: 'cyan' }] },
            { nodes: [{ title: 'LangGraph Supervisor (Proposed Evolution)', sub: 'Coordinates Extraction, Retrieval & Modular Analysis', tone: 'indigo', proposed: true }] },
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
          'Core runtime, AI services, PostgreSQL Flexible Server, and Blob Storage Gen2 are resume/architecture-backed.',
          'Service Bus, Managed Redis, and API Management are explicitly marked Proposed for high-concurrency enterprise scale.'
        ],
        inventory: [
          ['Azure App Service', 'React UI + FastAPI Case API', 'Resume-Backed'],
          ['Azure Functions', 'Asynchronous Python processing workers', 'Resume-Backed'],
          ['Azure OpenAI', 'LLM reasoning & supplier comparison synthesis', 'Resume-Backed'],
          ['Azure AI Search', 'Hybrid vector + keyword retrieval indexes', 'Resume-Backed'],
          ['Azure Document Intelligence', 'RFP parsing & structured table extraction', 'Resume-Backed'],
          ['Azure PostgreSQL Flexible Server', 'Case persistence & audit history', 'Resume-Backed'],
          ['Azure Blob Storage Gen2 + Event Grid', 'Document storage & ingestion events', 'Resume-Backed'],
          ['Azure Service Bus / Managed Redis / APIM', 'Case queuing, live progress cache & API governance', 'Proposed']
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
          'Separates resume-backed AWS services (IoT Core, ECS, SageMaker, RDS) from the extended target streaming/agent platform (MSK, Flink, EKS, Bedrock).',
          'Agents consume SageMaker numerical failure risk & RUL predictions rather than estimating probabilities with an LLM.',
          'Layer 07 User Channels connects Fleet Manager Dashboard, Workshop Portal, WhatsApp Integration (driver alerts & replies), and Email/SMS via SQS/EventBridge.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'FleetPulse Nexus High-Level Architecture',
          layers: [
            { nodes: [{ title: '01 · Fleet & External Sources', sub: 'OEM Telematics · Workshop DMS/ERP · Weather/Traffic · Parts', tone: 'cyan' }] },
            { nodes: [{ title: '02 · AWS Ingestion & Streaming', sub: 'AWS IoT Core · API Gateway · MSK / Managed Flink (Target)', tone: 'indigo' }] },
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
          'Clearly distinguishes resume-backed AWS services from HTML target-architecture components.',
          'SQS / EventBridge decouples Action Executor from WhatsApp Business API & Email/SMS notification delivery.'
        ],
        inventory: [
          ['AWS IoT Core', 'Vehicle telemetry ingestion', 'Resume-Backed'],
          ['Amazon ECS', 'Containerized application & FastAPI hosting', 'Resume-Backed'],
          ['Amazon SageMaker', 'Failure probability & RUL model inference', 'Resume-Backed'],
          ['Amazon RDS PostgreSQL', 'Fleet state, maintenance cases & audit trail', 'Resume-Backed'],
          ['Amazon MSK + Managed Flink', 'Kafka streaming & stateful stream processing', 'Target Design'],
          ['Amazon EKS + Bedrock / GPT-4o', 'LangGraph multi-agent runtime & LLM inference', 'Target Design'],
          ['SQS / EventBridge + WhatsApp Integration', 'Async action dispatch, WhatsApp driver alerts & reply webhook', 'Target Design'],
          ['pgvector + S3 + DynamoDB', 'Repair-history RAG, data lake & idempotency', 'Target Design'],
          ['Cognito + ALB/WAF + CloudWatch/Langfuse', 'RBAC, edge security & full observability', 'Target Design']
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
          'Kubernetes (proposed Amazon EKS) hosts FastAPI services, LangGraph orchestrator, and Argo Workflows.',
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
          'Core Kubernetes, FastAPI, LangGraph, Kafka, Argo Workflows, and observability stack are resume-backed.',
          'Specific AWS managed backing services (EKS, MSK, S3, RDS, ECR) represent a proposed AWS deployment mapping.'
        ],
        inventory: [
          ['FastAPI + LangChain + LangGraph', 'Core backend API & multi-agent orchestrator', 'Resume-Backed'],
          ['Kafka + Argo Workflows + Docker', 'Event-driven ingestion & pipeline orchestration', 'Resume-Backed'],
          ['LLM Gateway + Agent Memory + Vector DB', 'Model routing, fallback, cost control & RAG store', 'Resume-Backed'],
          ['OpenTelemetry + Prometheus + Grafana + Langfuse', 'Distributed tracing, SLOs & agent observability', 'Resume-Backed'],
          ['Amazon EKS + ECR + ALB/WAF', 'Proposed AWS Kubernetes runtime & edge security', 'Proposed'],
          ['Amazon MSK + S3 + RDS + Secrets Manager', 'Proposed AWS managed messaging, storage & secrets', 'Proposed']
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
          'OpenShift RBAC, ConfigMaps/Secrets, and proposed HPA govern security and horizontal pod scaling.'
        ],
        svg: buildFlowSvg({
          ariaLabel: 'OpenShift Deployment Architecture',
          layers: [
            { nodes: [{ title: 'OpenShift Router + RBAC', sub: 'TLS Termination · Service Accounts · Secrets', tone: 'cyan' }] },
            {
              nodes: [
                { title: 'Application Namespace', sub: 'FastAPI · UI · Formatter', tone: 'indigo' },
                { title: 'AI Processing Namespace', sub: 'Agent Worker Pods · HPA (Proposed)', tone: 'emerald' }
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
          'Red Hat OpenShift & Kubernetes orchestration confirmed alongside resume-backed FastAPI, LangChain, GPT-4o, Pydantic, OTel, Prometheus, Grafana, and Unleash.',
          'HPA autoscaling marked Proposed; persistent storage and CI/CD runners adaptable to cluster standards.'
        ],
        inventory: [
          ['Red Hat OpenShift / Kubernetes', 'Enterprise container cluster & namespace isolation', 'Confirmed'],
          ['FastAPI + LangChain + GPT-4o', 'Backend API & Planner-Executor-Reflection runtime', 'Resume-Backed'],
          ['Pydantic', 'Strict structured specification schema validation', 'Resume-Backed'],
          ['OpenTelemetry + Prometheus + Grafana', 'Distributed tracing, metrics & alerting', 'Resume-Backed'],
          ['Unleash', 'Feature flags & safe prompt/model rollout', 'Resume-Backed'],
          ['Kubernetes HPA', 'Horizontal pod autoscaling for agent workers', 'Proposed']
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
            { nodes: [{ title: '04–05 · AI, Retrieval & Azure Infra', sub: 'Transformers · PyTorch · FAISS · Multimodal LLM · Blob / Key Vault (Proposed)', tone: 'amber' }] }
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
          'Clear separation between confirmed ML/OCR stack and proposed Azure operational hardening.'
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
          'FastAPI, EasyOCR, PyMuPDF, FAISS, Transformers, PyTorch, and LangChain are resume-backed capabilities.',
          'Azure Blob Storage, Key Vault, and Azure Monitor are labeled Proposed operational hardening.'
        ],
        inventory: [
          ['Azure Application Hosting', 'Cloud hosting for FastAPI & multimodal UI', 'Resume-Backed'],
          ['FastAPI + LangChain', 'Backend API & dynamic tool orchestration', 'Resume-Backed'],
          ['EasyOCR + PyMuPDF', 'Image OCR & PDF parsing pipelines', 'Resume-Backed'],
          ['FAISS + Transformers + PyTorch', 'Local/high-speed vector index & deep learning embeddings', 'Resume-Backed'],
          ['Azure OpenAI / Multimodal Endpoint', 'Multimodal LLM reasoning', 'Target Design'],
          ['Azure Blob Storage + Key Vault + Monitor', 'Document persistence, secrets & telemetry', 'Proposed']
        ]
      }
    }
  }
};

let activeProject = 'sherlook';
let activeView = 'hld';

function statusBadgeClass(status) {
  const s = status.toLowerCase();
  if (s.includes('confirmed') || s.includes('resume')) return 'status-backed';
  if (s.includes('proposed')) return 'status-proposed';
  return 'status-target';
}

function renderArchitecture() {
  const project = ARCHITECTURES[activeProject];
  const panel = document.getElementById('arch-panel');
  if (!project || !panel) return;

  const view = project.views[activeView] || project.views.hld;
  const viewKeys = ['hld', 'component', 'pipeline', 'workflow', 'deployment'];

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
  } else {
    visualHtml = `<div class="arch-diagram-box">${view.svg}</div>`;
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

  panel.querySelectorAll('.sub-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeView = btn.dataset.view;
      renderArchitecture();
    });
  });
}

// Primary project tabs
document.querySelectorAll('.arch-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.arch-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    activeProject = tab.dataset.arch;
    activeView = 'hld';
    renderArchitecture();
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
renderArchitecture();
