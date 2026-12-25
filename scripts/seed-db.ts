import { db, tables } from '../src/db/index.js';
import { eq } from 'drizzle-orm';

/**
 * Pilot-ready marketplace templates (Phase 1).
 * Node `type` values must match StrategyFactory keys (see docs/NODE_TYPES.md).
 */
const SEED_TEMPLATES = [
  {
    id: 'simple-chatbot',
    name: 'Simple Chatbot',
    description:
      'A plug-and-play chatbot template. Accepts a user message and returns a grounded, friendly reply.',
    type: 'agent',
    author: 'agentforge44_core',
    downloads: 1420,
    rating: 4.8,
    reviews: '[]',
    createdAt: new Date().toISOString(),
    data: JSON.stringify({
      name: 'Simple Chatbot',
      tags: ['chatbot', 'fundamental', 'starter'],
      nodes: [
        {
          id: 'cb-input',
          type: 'input',
          title: 'User Prompt Input',
          x: 100,
          y: 200,
          fields: {
            variables: [
              {
                key: 'message',
                value: 'Hello! Tell me an interesting fact about deep space.',
                label: 'User Message',
              },
            ],
          },
        },
        {
          id: 'cb-prompt',
          type: 'prompt',
          title: 'Prompt Constructor',
          x: 350,
          y: 205,
          fields: {
            template:
              'You are a friendly astronomer. Respond to this query in a humorous & smart way:\n\n"{message}"',
          },
        },
        {
          id: 'cb-gemini',
          type: 'gemini',
          title: 'LLM Chat Engine',
          x: 600,
          y: 200,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.7,
            useSearchGrounding: false,
            systemInstruction:
              'Always answer keeping details scientific but easily understandable.',
          },
        },
        {
          id: 'cb-output',
          type: 'output',
          title: 'Chat Output Panel',
          x: 850,
          y: 210,
          fields: { format: 'markdown', value: '' },
        },
      ],
      connections: [
        { id: 'cb-c1', sourceId: 'cb-input', targetId: 'cb-prompt' },
        { id: 'cb-c2', sourceId: 'cb-prompt', targetId: 'cb-gemini' },
        { id: 'cb-c3', sourceId: 'cb-gemini', targetId: 'cb-output' },
      ],
    }),
  },
  {
    id: 'support-agent',
    name: 'Support Agent',
    description:
      'Pilot template: classify intent → draft support reply. Ideal for agency demos.',
    type: 'agent',
    author: 'agentforge44_core',
    downloads: 0,
    rating: 5.0,
    reviews: '[]',
    createdAt: new Date().toISOString(),
    data: JSON.stringify({
      name: 'Support Agent',
      tags: ['support', 'pilot', 'customer-service'],
      nodes: [
        {
          id: 'sup-input',
          type: 'input',
          title: 'Customer Message',
          x: 80,
          y: 180,
          fields: {
            variables: [
              {
                key: 'ticket',
                value:
                  'Hi, I was charged twice for order #48219. Can you refund the duplicate?',
                label: 'Ticket body',
              },
              {
                key: 'policy',
                value:
                  'Refunds for duplicate charges within 14 days are approved automatically after order ID verification.',
                label: 'Policy snippet',
              },
            ],
          },
        },
        {
          id: 'sup-classify',
          type: 'prompt',
          title: 'Intent Classifier',
          x: 320,
          y: 120,
          fields: {
            template:
              'Classify this support ticket.\nReturn JSON with keys: intent (billing|shipping|product|other), priority (low|medium|high), summary (one sentence).\n\nTicket:\n{ticket}',
          },
        },
        {
          id: 'sup-classify-llm',
          type: 'gemini',
          title: 'Classifier LLM',
          x: 560,
          y: 120,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.1,
            systemInstruction: 'Output valid JSON only. No markdown fences.',
          },
        },
        {
          id: 'sup-reply-prompt',
          type: 'prompt',
          title: 'Reply Drafter Prompt',
          x: 320,
          y: 320,
          fields: {
            template:
              'You are a professional support agent.\nPolicy:\n{policy}\n\nCustomer ticket:\n{ticket}\n\nWrite a concise, empathetic reply. If you cannot resolve from policy alone, say you will escalate and list the missing facts.',
          },
        },
        {
          id: 'sup-reply-llm',
          type: 'gemini',
          title: 'Reply LLM',
          x: 560,
          y: 320,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.4,
            systemInstruction:
              'Be brief, professional, no invented refunds beyond policy.',
          },
        },
        {
          id: 'sup-output',
          type: 'output',
          title: 'Support Package',
          x: 800,
          y: 220,
          fields: { format: 'markdown', value: '' },
        },
      ],
      connections: [
        { id: 'sup-c1', sourceId: 'sup-input', targetId: 'sup-classify' },
        { id: 'sup-c2', sourceId: 'sup-classify', targetId: 'sup-classify-llm' },
        { id: 'sup-c3', sourceId: 'sup-input', targetId: 'sup-reply-prompt' },
        { id: 'sup-c4', sourceId: 'sup-reply-prompt', targetId: 'sup-reply-llm' },
        { id: 'sup-c5', sourceId: 'sup-classify-llm', targetId: 'sup-output' },
        { id: 'sup-c6', sourceId: 'sup-reply-llm', targetId: 'sup-output' },
      ],
    }),
  },
  {
    id: 'research-agent',
    name: 'Research Agent',
    description:
      'Pilot template: research plan + Markdown brief from a user question.',
    type: 'agent',
    author: 'agentforge44_core',
    downloads: 0,
    rating: 5.0,
    reviews: '[]',
    createdAt: new Date().toISOString(),
    data: JSON.stringify({
      name: 'Research Agent',
      tags: ['research', 'pilot', 'report'],
      nodes: [
        {
          id: 'res-input',
          type: 'input',
          title: 'Research Question',
          x: 100,
          y: 200,
          fields: {
            variables: [
              {
                key: 'question',
                value:
                  'What are the main trade-offs between self-hosted multi-agent orchestrators and hosted SaaS agent platforms in 2026?',
                label: 'Question',
              },
            ],
          },
        },
        {
          id: 'res-plan',
          type: 'prompt',
          title: 'Research Planner',
          x: 340,
          y: 200,
          fields: {
            template:
              'Create a research plan for:\n{question}\n\nReturn:\n1) 5 sub-questions\n2) Likely source types\n3) Risks of bias\nKeep it under 250 words.',
          },
        },
        {
          id: 'res-plan-llm',
          type: 'gemini',
          title: 'Planner LLM',
          x: 580,
          y: 120,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.3,
            systemInstruction: 'Be structured and practical.',
          },
        },
        {
          id: 'res-synth',
          type: 'prompt',
          title: 'Synthesis Prompt',
          x: 340,
          y: 360,
          fields: {
            template:
              'Write a short Markdown research brief answering:\n{question}\n\nSections: Summary, Key trade-offs, When to choose self-host, When to choose SaaS, Open questions.\nDo not invent citations; mark claims as hypotheses if unsure.',
          },
        },
        {
          id: 'res-synth-llm',
          type: 'gemini',
          title: 'Synthesizer LLM',
          x: 580,
          y: 360,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.4,
            systemInstruction: 'Clear Markdown. No fake URLs.',
          },
        },
        {
          id: 'res-output',
          type: 'output',
          title: 'Research Brief',
          x: 820,
          y: 240,
          fields: { format: 'markdown', value: '' },
        },
      ],
      connections: [
        { id: 'res-c1', sourceId: 'res-input', targetId: 'res-plan' },
        { id: 'res-c2', sourceId: 'res-plan', targetId: 'res-plan-llm' },
        { id: 'res-c3', sourceId: 'res-input', targetId: 'res-synth' },
        { id: 'res-c4', sourceId: 'res-synth', targetId: 'res-synth-llm' },
        { id: 'res-c5', sourceId: 'res-plan-llm', targetId: 'res-output' },
        { id: 'res-c6', sourceId: 'res-synth-llm', targetId: 'res-output' },
      ],
    }),
  },
  {
    id: 'code-review-agent',
    name: 'Code Review Agent',
    description:
      'Pilot template: draft review of a diff, then reviewer node scores against criteria.',
    type: 'agent',
    author: 'agentforge44_core',
    downloads: 0,
    rating: 5.0,
    reviews: '[]',
    createdAt: new Date().toISOString(),
    data: JSON.stringify({
      name: 'Code Review Agent',
      tags: ['code-review', 'pilot', 'engineering'],
      nodes: [
        {
          id: 'cr-input',
          type: 'input',
          title: 'Diff Input',
          x: 80,
          y: 200,
          fields: {
            variables: [
              {
                key: 'diff',
                value:
                  '--- a/src/auth.ts\n+++ b/src/auth.ts\n@@ -10,6 +10,9 @@\n export function login(user, pass) {\n+  // TODO: remove debug log\n+  console.log(pass);\n   return db.users.find({ user, pass });\n }',
                label: 'Unified diff',
              },
            ],
          },
        },
        {
          id: 'cr-prompt',
          type: 'prompt',
          title: 'Review Prompt',
          x: 300,
          y: 200,
          fields: {
            template:
              'You are a senior engineer. Review this diff. List: (1) security issues (2) correctness (3) style. Be specific.\n\n{diff}',
          },
        },
        {
          id: 'cr-llm',
          type: 'gemini',
          title: 'Review LLM',
          x: 520,
          y: 200,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.2,
            systemInstruction: 'Prioritize security. Never invent files not in the diff.',
          },
        },
        {
          id: 'cr-reviewer',
          type: 'reviewer',
          title: 'Quality Gate',
          x: 740,
          y: 200,
          fields: {
            criteria:
              'Must mention credential/password logging if present; must be actionable; no fake line numbers.',
            threshold: 70,
            maxIterations: 1,
          },
        },
        {
          id: 'cr-output',
          type: 'output',
          title: 'Review Output',
          x: 960,
          y: 200,
          fields: { format: 'markdown', value: '' },
        },
      ],
      connections: [
        { id: 'cr-c1', sourceId: 'cr-input', targetId: 'cr-prompt' },
        { id: 'cr-c2', sourceId: 'cr-prompt', targetId: 'cr-llm' },
        { id: 'cr-c3', sourceId: 'cr-llm', targetId: 'cr-reviewer' },
        { id: 'cr-c4', sourceId: 'cr-reviewer', targetId: 'cr-output' },
      ],
    }),
  },
  {
    id: 'rag-qa',
    name: 'RAG Q&A',
    description:
      'Pilot template: retrieve knowledge chunks then answer with grounding. Uses DEMO_MODE fallback if KB empty.',
    type: 'agent',
    author: 'agentforge44_core',
    downloads: 0,
    rating: 5.0,
    reviews: '[]',
    createdAt: new Date().toISOString(),
    data: JSON.stringify({
      name: 'RAG Q&A',
      tags: ['rag', 'pilot', 'knowledge'],
      nodes: [
        {
          id: 'rag-input',
          type: 'input',
          title: 'User Question',
          x: 80,
          y: 200,
          fields: {
            variables: [
              {
                key: 'topic',
                value: 'How does AgentForge44 isolate untrusted tool code?',
                label: 'Question',
              },
            ],
          },
        },
        {
          id: 'rag-retrieve',
          type: 'rag',
          title: 'Vector Retrieve',
          x: 300,
          y: 200,
          fields: {
            searchQuery: '{topic}',
            limit: 3,
          },
        },
        {
          id: 'rag-prompt',
          type: 'prompt',
          title: 'Grounded Answer Prompt',
          x: 520,
          y: 200,
          fields: {
            template:
              'Answer the question using ONLY the retrieved context below. If context is insufficient, say what is missing.\n\nQuestion: {topic}\n\nContext from retrieval will arrive from the previous node.',
          },
        },
        {
          id: 'rag-llm',
          type: 'gemini',
          title: 'Answer LLM',
          x: 740,
          y: 200,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.2,
            systemInstruction: 'Do not invent policies. Prefer “I do not know” over fiction.',
          },
        },
        {
          id: 'rag-output',
          type: 'output',
          title: 'Answer',
          x: 960,
          y: 200,
          fields: { format: 'markdown', value: '' },
        },
      ],
      connections: [
        { id: 'rag-c1', sourceId: 'rag-input', targetId: 'rag-retrieve' },
        { id: 'rag-c2', sourceId: 'rag-retrieve', targetId: 'rag-prompt' },
        { id: 'rag-c3', sourceId: 'rag-prompt', targetId: 'rag-llm' },
        { id: 'rag-c4', sourceId: 'rag-llm', targetId: 'rag-output' },
      ],
    }),
  },
  {
    id: 'hitl-approval',
    name: 'HITL Approval',
    description:
      'Pilot template: draft action then pause on human_confirmation until operator resumes.',
    type: 'agent',
    author: 'agentforge44_core',
    downloads: 0,
    rating: 5.0,
    reviews: '[]',
    createdAt: new Date().toISOString(),
    data: JSON.stringify({
      name: 'HITL Approval',
      tags: ['hitl', 'pilot', 'approval'],
      nodes: [
        {
          id: 'hitl-input',
          type: 'input',
          title: 'Action Request',
          x: 80,
          y: 200,
          fields: {
            variables: [
              {
                key: 'request',
                value: 'Refund $120 to order #48219 and email the customer.',
                label: 'Requested action',
              },
            ],
          },
        },
        {
          id: 'hitl-prompt',
          type: 'prompt',
          title: 'Draft Plan',
          x: 300,
          y: 200,
          fields: {
            template:
              'Draft a short execution plan for this request. List side effects and rollback.\n\nRequest:\n{request}',
          },
        },
        {
          id: 'hitl-llm',
          type: 'gemini',
          title: 'Planner LLM',
          x: 520,
          y: 200,
          fields: {
            model: 'gemini-2.0-flash',
            temperature: 0.3,
            systemInstruction: 'Be conservative. Flag irreversible steps.',
          },
        },
        {
          id: 'hitl-confirm',
          type: 'human_confirmation',
          title: 'Operator Approval',
          x: 740,
          y: 200,
          fields: {
            message: 'Approve plan before any external side effect?',
          },
        },
        {
          id: 'hitl-output',
          type: 'output',
          title: 'Approved Package',
          x: 960,
          y: 200,
          fields: { format: 'markdown', value: '' },
        },
      ],
      connections: [
        { id: 'hitl-c1', sourceId: 'hitl-input', targetId: 'hitl-prompt' },
        { id: 'hitl-c2', sourceId: 'hitl-prompt', targetId: 'hitl-llm' },
        { id: 'hitl-c3', sourceId: 'hitl-llm', targetId: 'hitl-confirm' },
        { id: 'hitl-c4', sourceId: 'hitl-confirm', targetId: 'hitl-output' },
      ],
    }),
  },
];

async function seed() {
  console.log('🌌 Seed script started...');
  try {
    const wsCheck = await db
      .select()
      .from(tables.workspaces)
      .where(eq(tables.workspaces.id, 'default-workspace'))
      .limit(1);
    if (wsCheck.length === 0) {
      console.log('Inserting default workspace...');
      await db.insert(tables.workspaces).values({
        id: 'default-workspace',
        name: 'Default Workspace',
        createdAt: new Date().toISOString(),
      });
    }

    const list = await db.select().from(tables.marketplaceItems);
    const existingIds = new Set(list.map((row: { id: string }) => row.id));

    let inserted = 0;
    for (const item of SEED_TEMPLATES) {
      if (existingIds.has(item.id)) {
        console.log(`⏭️  Skip existing template: ${item.id}`);
        continue;
      }
      await db.insert(tables.marketplaceItems).values(item);
      inserted += 1;
      console.log(`✅ Inserted template: ${item.id}`);
    }

    if (inserted === 0) {
      console.log('ℹ️ No new templates to insert.');
    } else {
      console.log(`✅ Seeding completed. New templates: ${inserted}`);
    }
  } catch (err: unknown) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
  process.exit(0);
}

seed();
