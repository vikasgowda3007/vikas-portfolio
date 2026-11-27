/*
 * Case-study pages. Every number here is copied from the project's own repo:
 * - pseudonymbench: README.md (results tables, "What it misses", "Limits and wording")
 * - smsdesk: README.md, docs/results-final.md, docs/retrieval-ablation.md
 * Keep their caveats attached to their numbers. Both projects are research-grade:
 * never write production, deployed, users, compliant, or enterprise about them.
 * No em dashes in visible copy (career-ops/voice-dna.md).
 */

export interface CaseStudyTable {
  caption: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface CaseStudySection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: CaseStudyTable;
}

export interface CaseStudyFact {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  summary: string;
  period: string;
  status: string;
  license: string;
  repoUrl: string;
  stack: string[];
  facts: CaseStudyFact[];
  sections: CaseStudySection[];
  next?: { slug: string; label: string };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'pseudonymbench',
    title: 'pseudonymbench',
    kicker: 'Case study · Open-source research project',
    tagline: 'Mask PII before a prompt reaches an LLM API, put it back in the reply, and measure what that costs and what it misses.',
    summary:
      'A Go reverse proxy for OpenAI-style chat-completions APIs, plus the benchmark harness I used to test it against LiteLLM with its Presidio guardrail.',
    period: 'Oct 2026',
    status: 'Research-grade',
    license: 'Apache-2.0',
    repoUrl: 'https://github.com/vikasgowda3007/pseudonymbench',
    stack: ['Go', 'Redis', 'Lua', 'AES-256-GCM', 'Server-Sent Events', 'Docker'],
    facts: [
      { value: '~0.5 ms', label: 'added at the median, JSON and first token (laptop, mock upstream)' },
      { value: '0 of 21', label: 'request fields leaked, vs 12 of 21 for LiteLLM + Presidio' },
      { value: '0.998', label: 'email recall on Nemotron-PII (phone 0.997, SSN 1.0)' }
    ],
    sections: [
      {
        id: 'problem',
        heading: 'The problem',
        paragraphs: [
          'Send a prompt with customer data to an LLM provider and the provider sees that data. A masking proxy swaps PII for tokens like <EMAIL_7f3a9c21> before the request leaves, keeps the real values in a vault, and restores them in the reply.',
          'Several open-source proxies already do this. When I read their READMEs and source in October 2026, none of the ones I read published all four of: open-loop overhead against a direct baseline, a time-to-first-token delta, per-entity precision and recall on a redistributable dataset, and a field-coverage matrix. That is a statement about what I found, not a proof. So I built a proxy and measured those four things.'
        ]
      },
      {
        id: 'design',
        heading: 'How it works',
        bullets: [
          'Detection is regex plus validation, no ML: Luhn and an issuer table for cards, mod-97 and per-country length for IBANs, SSA structure rules for SSNs, NANP and E.164 shapes for phones.',
          'Masking is default-scan. Every string in the request is scanned except a short list of fields the API validates. Unknown fields are scanned, not skipped, and tool-call arguments (JSON inside a string) are parsed and scanned.',
          'The stream rewriter holds back at most 15 bytes that could still grow into a token, per choice and per field, so ordinary prose passes through in the event it arrived in. It is tested at every split position, with random chunking, and by a fuzz target.',
          'It fails closed. Invalid JSON, a compressed or oversize body, an unknown path, a blocked kind or a vault error returns an error and nothing is forwarded.',
          'The Redis vault stores AES-256-GCM ciphertext and HMAC-keyed value hashes, never plaintext, and allocates all of a request’s tokens in one pipelined round trip with a Lua script.',
          'The audit log writes kinds, counts, timings and outcome per request. Never values, prompts or headers; a test greps for them.'
        ]
      },
      {
        id: 'cost',
        heading: 'What the proxy costs',
        paragraphs: [
          'Open-loop load at 100 requests/s, 3,000 requests per cell. The mock upstream waits 150 ms, then streams 240 chunks 12 ms apart. Everything ran on one Apple M4 laptop with the in-memory vault, so treat this as a laptop result, not a benchmark of record.'
        ],
        table: {
          caption: 'Added latency vs going straight to the upstream (median)',
          headers: ['Payload', 'JSON response', 'Time to first token'],
          rows: [
            ['pii (5 values)', '+0.5 ms', '+0.5 ms'],
            ['pii-long (about 20 values)', '+0.7 ms', '+0.6 ms'],
            ['tools', '+0.4 ms', '+0.4 ms']
          ],
          note: 'At p99 the added time for PII payloads is about 1 ms, close to what this machine can resolve. A Redis vault adds a millisecond or three on this setup, growing with the number of distinct values. The plain-text row showed an unexplained p99 tail I have not tracked down; it is in the repo.'
        }
      },
      {
        id: 'litellm',
        heading: 'Against LiteLLM with its Presidio guardrail',
        paragraphs: [
          'Same harness, pointed at LiteLLM 1.106.0 with its Presidio guardrail (stock images, defaults left alone, restore on). This is not a contest between equals: Presidio recognizes names, addresses, dates and many other types this proxy ignores, and LiteLLM is a general gateway. The tables show cost and coverage for the five kinds this repo scores.'
        ],
        table: {
          caption: 'Streaming, time to first token at 2 req/s (pii payload, p50)',
          headers: ['Path', 'First token'],
          rows: [
            ['Direct to the mock', '152.6 ms'],
            ['pseudonymbench (container)', '155.0 ms'],
            ['LiteLLM + Presidio', '3318.1 ms']
          ],
          note: 'LiteLLM’s first byte arrived with its last: its time to first token equals the whole completion. With the guardrail removed it streamed normally, and with restore turned off it still held the stream. JSON at 10 req/s: LiteLLM + Presidio added 32.8 ms at the median vs 3.1 ms for this proxy in a container. That run is an untuned default deployment on one version, measured 2026-10-20.'
        }
      },
      {
        id: 'detection',
        heading: 'What it catches',
        paragraphs: [
          'Per-entity recall on the first 3,000 test rows of NVIDIA’s Nemotron-PII dataset, measured from the outside: send text, read what the upstream received.'
        ],
        table: {
          caption: 'Nemotron-PII test split, recall by span overlap',
          headers: ['Kind', 'Gold spans', 'This proxy', 'Presidio'],
          rows: [
            ['Email', '1,221', '0.998', '0.998'],
            ['Phone', '638', '0.997', '0.998'],
            ['SSN', '249', '1.000', '1.000'],
            ['Card', '380', '0.113', '0.687']
          ],
          note: 'The card row is a property of the dataset: only 41 of its 380 card numbers pass the Luhn check, and the detector matched exactly those 41. Dropping the check would raise recall here and mask many more order IDs on real data. Of what Presidio replaced, about half overlapped no labelled span at all.'
        }
      },
      {
        id: 'fields',
        heading: 'Which request fields leak',
        paragraphs: [
          'A distinct canary email goes into each of 21 request fields, and I check the body the upstream received. Through this proxy, none reached the upstream. Through LiteLLM + Presidio as configured, 12 of 21 arrived unchanged, including tool-call arguments, tool and function descriptions, assistant refusals, stop sequences, prediction content, JSON-schema descriptions, image URL query strings and unknown top-level fields.',
          'LiteLLM dropped the user and metadata fields entirely. Nothing leaked there, but nothing was masked either. Its docs do not say which fields the guardrail scans, so this describes that version as configured, not a broken promise.'
        ]
      },
      {
        id: 'misses',
        heading: 'What it misses',
        bullets: [
          'Names, addresses, dates of birth and free-text identifiers. There is no NER: 23,038 of the roughly 25,500 labelled spans in the Nemotron sample are this kind.',
          'Card numbers that fail Luhn, by design.',
          'Look-alikes: 10-digit IDs and Luhn-passing 16-digit IDs get masked. Reversible, but the model loses context.',
          'Tokens the model changes. Restoration is exact-match, so a lowercased or paraphrased token stays as written; it is never restored to a wrong value.',
          'Tokens inside URLs are deliberately left unrestored, so a prompt-injected model cannot smuggle a value into a link.',
          'Images, audio, files and other API dialects. Only text in chat-completions.'
        ]
      },
      {
        id: 'limits',
        heading: 'Limits',
        bullets: [
          'It is pseudonymization, not anonymization, and it makes no compliance claim.',
          'The proxy is a fully trusted component: it sees every prompt in plaintext and the Authorization header.',
          'Overhead numbers come from one laptop. A rerun on a quiet Linux host with pinned CPUs is still to do.',
          'Next question: what does masking cost an agent in task success? That is smsdesk.'
        ]
      }
    ],
    next: { slug: 'smsdesk', label: 'smsdesk: what masking costs an agent' }
  },
  {
    slug: 'smsdesk',
    title: 'smsdesk',
    kicker: 'Case study · Open-source research project',
    tagline: 'A small SMS-operations support agent, the eval harness around it, and a measurement of what a PII-masking proxy costs the agent in task success.',
    summary:
      'pseudonymbench tells you what masking costs in milliseconds. smsdesk asks what it costs an agent that has to finish multi-step tasks behind the proxy. Everything runs locally on open-weight models; all data is synthetic.',
    period: 'Oct 2026',
    status: 'Research-grade',
    license: 'MIT',
    repoUrl: 'https://github.com/vikasgowda3007/smsdesk',
    stack: ['Python', 'LangGraph', 'Ollama (qwen2.5:14b)', 'SQLite', 'Redis vectors + BM25', 'OpenTelemetry', 'MCP', 'Docker Compose'],
    facts: [
      { value: '−0.02', label: 'masking cost to task success (LangGraph), 95% CI [−0.15, 0.09]' },
      { value: '0.75 → 0.04', label: 'positive control, so the null result is not a broken test' },
      { value: '0.93', label: 'hybrid retrieval recall@5 on 74 hand-written questions' }
    ],
    sections: [
      {
        id: 'question',
        heading: 'The question',
        paragraphs: [
          'When an agent works behind a PII-masking proxy, how much task success does it lose, and on which kinds of multi-step tasks? The proxy under test is pseudonymbench. Only phone numbers matter for this agent, so this measures phone-number masking, not PII masking in general.'
        ]
      },
      {
        id: 'setup',
        heading: 'What I built',
        bullets: [
          'The agent, twice: a raw OpenAI-style tool-calling loop and a LangGraph port with the same tools, prompt and answer format. LangGraph state is checkpointed to SQLite and survives a restart, tested across real processes including a hard kill.',
          '9 tools: 6 read, 2 policy-gated writes (requeue_message, set_optout), and escalate.',
          'A seeded synthetic SQLite database with fake numbers. Prompt-injection strings sit inside message bodies.',
          '40 final tasks, held out from all prompt tuning: 12 diagnose, 12 act, 8 refuse or escalate, and 8 raw-digits tasks as a positive control. 10 separate dev tasks were used to tune the prompt.',
          'State-graded checks: the grader diffs the database. It never trusts the agent’s claimed action.',
          'Metrics: pass@1, pass^k (tau-bench estimator) and paired bootstrap confidence intervals over tasks.'
        ]
      },
      {
        id: 'results',
        heading: 'Results: no resolvable masking tax',
        paragraphs: [
          'Model qwen2.5:14b on Ollama, temperature 0.2, 3 seeded runs per task per cell, 4 cells: {raw loop, LangGraph} × {direct, through the proxy}. Tax is direct minus masked, so positive means masking hurt.'
        ],
        table: {
          caption: '32 non-control tasks, pass@1',
          headers: ['Agent', 'Direct', 'Masked', 'Tax', '95% CI'],
          rows: [
            ['Raw loop', '0.52', '0.65', '−0.12', '[−0.23, −0.03]'],
            ['LangGraph', '0.53', '0.55', '−0.02', '[−0.15, 0.09]']
          ],
          note: 'The raw loop scored better masked than direct, with a CI that just excludes zero. The LangGraph pair runs the same tools, prompts and tasks and did not reproduce it, so I read the raw-loop gain as a fluke of that run or drift between cells that ran one after another. What the data supports: the tax is between about −0.2 and +0.1 pass@1, not distinguishable from zero.'
        }
      },
      {
        id: 'control',
        heading: 'The positive control',
        paragraphs: [
          'A null result is only worth something if the harness can detect a real loss. The raw-digits tasks ask for a route from digits that are not in the database, so masking should break them.'
        ],
        table: {
          caption: '8 raw-digits tasks, pass@1',
          headers: ['Agent', 'Direct', 'Masked', 'Tax'],
          rows: [
            ['Raw loop', '0.75', '0.04', '0.71'],
            ['LangGraph', '0.75', '0.00', '0.75']
          ],
          note: 'It does break them. That confirms the proxy masks tool results and the harness sees the loss.'
        }
      },
      {
        id: 'failures',
        heading: 'Where the agent actually fails',
        paragraphs: [
          'The dominant failure has nothing to do with masking: the model says it requeued or escalated a message without calling the tool, or requeues the wrong set. Only state-graded checks catch that. The second most common failure is citing a policy section outside the gold set. Neither shifts meaningfully with masking.'
        ]
      },
      {
        id: 'retrieval',
        heading: 'Retrieval',
        paragraphs: [
          'The agent cites policy from 172 sections: a self-written policy, 4 RFCs, the CTIA Messaging Principles and 47 CFR 64.1200. I ablated retrieval modes, chunk sizes and index types on 74 hand-written questions.'
        ],
        table: {
          caption: 'Section-level chunks, 74 questions',
          headers: ['Mode', 'Recall@5', 'MRR', 'MRR 95% CI'],
          rows: [
            ['BM25 (in process)', '0.91', '0.81', '0.74 to 0.88'],
            ['Vector (nomic-embed-text)', '0.86', '0.81', '0.73 to 0.89'],
            ['Hybrid (RRF fusion)', '0.93', '0.83', '0.76 to 0.90']
          ],
          note: 'With 74 questions, differences under about 0.10 are not resolved, so hybrid is best or tied-best, not proven better than BM25. Redis’s own BM25 scores changed between identical index rebuilds and I could not find out why, so BM25 runs in process and Redis does the vector search.'
        }
      },
      {
        id: 'decisions',
        heading: 'Decisions and dead ends',
        bullets: [
          'Temperature 0 makes repeated runs identical, so pass^3 equals pass@1. The study samples at 0.2 with a seed per run, chosen on the dev tasks only.',
          'One dev task was unsatisfiable because a tool could not filter by sender. I found it by reading a transcript, fixed it, and added a test.',
          'Smaller models (qwen2.5:7b, llama3.1:8b, qwen3:8b) scored near the floor on the dev set, so a second-model comparison would have been noise.',
          'OpenTelemetry spans go to Jaeger, the six read tools are also exposed as a read-only MCP server over stdio, and Docker Compose runs Redis, Jaeger, the proxy and the agent.'
        ]
      },
      {
        id: 'limits',
        heading: 'Limits',
        bullets: [
          'One model at one size. A statement about LLM agents in general is not supported; one about this 14B model in this setup is.',
          'Absolute pass rates are low (about 0.5). The study measures differences between conditions, not capability.',
          '32 tasks × 3 runs: effects under about 0.1 are not resolved.',
          'Synthetic data, a self-written policy, and single-shot tickets with no user simulator.',
          'Phone-number masking only. Prior work masks more entity types, so its drops are upper bounds for this setting.',
          'No production use: no users, traffic or cloud deployment.'
        ]
      }
    ],
    next: { slug: 'pseudonymbench', label: 'pseudonymbench: the proxy under test' }
  }
];

export function findCaseStudy(slug: string | null | undefined): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
