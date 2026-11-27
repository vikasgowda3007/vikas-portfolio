import { Resume } from '../models/resume/resume.module';

/*
 * Source of truth for every claim on this page: career-ops/cv.md and
 * career-ops/article-digest.md. Rules carried over from career-ops/modes/_profile.md:
 * - pseudonymbench and smsdesk are research-grade. Never say production,
 *   deployed, users, compliant, or enterprise about them.
 * - Quote their numbers only with the conditions the READMEs state
 *   (laptop + mock upstream; one 14B model, synthetic data).
 * - Team projects list only Vikas's own parts.
 * - No em dashes in visible copy (voice-dna.md).
 */
export const RESUME: Resume = {
  name: 'Vikas Keshavamurthy',
  role: 'I build secure, dependable product software',
  location: 'Tempe, AZ',
  summary:
    'Six years shipping enterprise software in data security and telecom, now finishing an M.S. in Computer Science at Arizona State University. I work across the full stack: Angular frontends, Java and Node.js services, and lately LLM systems I measure before I trust them.',
  profileStatement:
    'I spent six years shipping enterprise software: the Masking Engine at Delphix and telecom messaging at Comviva. Then I moved to Tempe for grad school. These days I split my time between coursework, running sponsor relations for sunhacks, and building and measuring LLM systems. Last spring I was a TA for ASU’s Software Security course. I’m looking for a new-grad software engineering role starting after I graduate in May 2027.',
  portrait: {
    src: 'assets/portraits/vikas-hero-1120.jpg',
    srcSet: 'assets/portraits/vikas-hero-760.jpg 760w, assets/portraits/vikas-hero-1120.jpg 1120w',
    avifSrcSet: 'assets/portraits/vikas-hero-760.avif 760w, assets/portraits/vikas-hero-1120.avif 1120w',
    alt: 'Portrait of Vikas Keshavamurthy smiling in a warm indoor setting',
    width: 1120,
    height: 1382,
    objectPosition: 'center 16%'
  },
  metrics: [
    {
      value: '6',
      label: 'years shipped',
      detail: 'Enterprise data security and telecom platforms'
    },
    {
      value: '~20',
      label: 'releases a month',
      detail: 'Coordinated across 8 teams as Masking Engine release engineer'
    },
    {
      value: '30%',
      label: 'bug backlog reduction',
      detail: 'Driven through Angular UI modernization'
    }
  ],
  coursework: [
    'Software Security',
    'Advanced Computer Network Security',
    'Distributed Database Systems',
    'Statistical Machine Learning',
    'Semantic Web Mining',
    'Artificial Intelligence',
    'Knowledge Representation',
    'Information Assurance & Security',
    'Software Design'
  ],
  currentFocus: [
    'M.S. in Computer Science at Arizona State University (May 2027)',
    'Applying for new-grad software engineering roles, 2027 start',
    'Director of Industry for sunhacks, ASU’s largest annual hackathon',
    'Building and measuring LLM systems: pseudonymbench and smsdesk'
  ],
  links: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/vikas-keshavamurthy/',
      external: true
    },
    {
      label: 'GitHub',
      href: 'https://github.com/vikasgowda3007',
      external: true
    },
    {
      label: 'Resume PDF',
      href: 'assets/Vikas-Keshavamurthy-Resume.pdf',
      external: false
    }
  ],
  experience: [
    {
      company: 'Delphix by Perforce',
      role: 'Senior Software Development Engineer',
      period: 'Jul 2021 – Jun 2025',
      location: 'Remote',
      description:
        'Owned full-stack delivery for the Masking Engine: the Angular frontend, the Spring services behind it, and the release process that shipped them.',
      impact:
        'Lifted customer satisfaction 15%, cut the bug backlog 30%, and reduced testing time 20%. Engineering Excellence Award (2024).',
      highlights: [
        'Remodeled the Masking Engine UI end to end in Angular and Java, from requirements through production release.',
        'Delivered REST and data-access workflows across 30+ API endpoints in Spring MVC, Spring JDBC and Hibernate/JPA, plus 140+ JUnit and Mockito unit and integration tests.',
        'Served as designated release engineer for about 20 monthly releases across 8 teams, owning QA signoff, deployment scheduling and cross-team handoffs.',
        'Wrote Terraform and Helm charts for shared CI infrastructure on AWS EKS and Azure AKS, ran deployments, and debugged pods.',
        'Worked in the Gradle build code that connects to Docker, exports images and tears down Compose resources for local runtime tooling.',
        'Built internal Python automation for masking configuration and QA workflows, and mentored junior developers on the Masking Engine codebase.'
      ],
      technologies: [
        'Angular',
        'Java',
        'Spring MVC',
        'Hibernate/JPA',
        'JUnit',
        'Docker',
        'Kubernetes',
        'Helm',
        'Terraform',
        'Jenkins',
        'Python'
      ]
    },
    {
      company: 'Comviva, A Tech Mahindra Company',
      role: 'Senior Software Developer',
      period: 'Aug 2019 – Jul 2021',
      location: 'Bangalore, India',
      description:
        'Built telecom messaging infrastructure for SMS, MMS and USSD, from high-throughput routing services down to pricing and operations tooling.',
      impact:
        'Became the SMSC subject-matter expert, leading firewall and SMSHub integrations across multiple telecom client deployments. Best Talent Award (FY20-21).',
      highlights: [
        'Designed high-throughput message-routing pipelines for UNO, a 4G messaging platform, on GoLang, Redis and Oracle DB, with a Spring Boot Java API layer.',
        'Delivered SMS compliance controls: time and volume throttling plus an Opt-In / Opt-Out Do Not Disturb feature, in Java and MySQL.',
        'Automated supplier price uploads and SMS cost application with Node.js, React.js and Oracle DB.'
      ],
      technologies: ['GoLang', 'Java', 'Spring Boot', 'Node.js', 'React.js', 'Redis', 'Oracle DB', 'MySQL', 'Linux/Unix']
    },
    {
      company: 'Comviva, A Tech Mahindra Company',
      role: 'Software Engineering Intern',
      period: 'Jan 2019 – May 2019',
      location: 'Bangalore, India',
      description: 'Worked on audit logging and search for a subscriber-management platform.',
      highlights: [
        'Designed an Elasticsearch-backed activity log that automatically recorded every user-initiated change.',
        'Integrated Lucene search to speed up queries and data retrieval on the platform.'
      ],
      technologies: ['Elasticsearch', 'Lucene', 'Java']
    }
  ],
  projects: [
    {
      name: 'pseudonymbench',
      type: 'Open-source research project',
      featured: true,
      status: 'Research-grade',
      tagline: 'Masks PII before a prompt reaches an LLM API, then puts it back in the reply.',
      description:
        'A Go reverse proxy for OpenAI-style chat-completions APIs. It swaps emails, phone numbers, SSNs, card numbers and IBANs for random tokens on the way out and restores them on the way back, including tokens split across streamed (SSE) chunks. It fails closed, and the Redis vault stores AES-256-GCM ciphertext only. I benchmarked it against LiteLLM’s Presidio guardrail in the same harness and published what it misses (no NER, Luhn-failing cards) in a threat model.',
      period: 'Oct 2026',
      repoUrl: 'https://github.com/vikasgowda3007/pseudonymbench',
      caseStudySlug: 'pseudonymbench',
      metrics: [
        { value: '~0.5 ms', label: 'added median latency (laptop, mock upstream)' },
        { value: '0 of 21', label: 'request fields leaked, vs 12 of 21 for LiteLLM + Presidio' },
        { value: '0.998', label: 'email recall on Nemotron-PII (phone 0.997, SSN 1.0)' }
      ],
      technologies: ['Go', 'Redis', 'AES-256-GCM', 'Server-Sent Events', 'Benchmarking']
    },
    {
      name: 'smsdesk',
      type: 'Open-source research project',
      featured: true,
      status: 'Research-grade',
      tagline: 'Then I measured what that masking costs an AI agent.',
      description:
        'A support agent for a synthetic SMS-operations database, built twice: a raw tool-calling loop and a LangGraph port whose SQLite checkpoints survive a hard process kill. The 40-task eval suite was held out from prompt tuning and grades the final database state, not what the agent claims it did. Masking showed no resolvable task-success loss on 32 non-control tasks, while a raw-digits positive control fell from 0.75 to 0.04. One 14B model, synthetic data, small scale.',
      period: 'Oct 2026',
      repoUrl: 'https://github.com/vikasgowda3007/smsdesk',
      caseStudySlug: 'smsdesk',
      metrics: [
        { value: '−0.02', label: 'masking cost to task success, 95% CI [−0.15, 0.09]' },
        { value: '0.75 → 0.04', label: 'positive control, so the null result is not a broken test' },
        { value: '0.93', label: 'hybrid retrieval recall@5 over 172 sections' }
      ],
      technologies: ['Python', 'LangGraph', 'Ollama', 'Redis vectors + BM25', 'OpenTelemetry', 'MCP', 'Docker Compose']
    },
    {
      name: 'ClickLess AI',
      type: 'Class project · CSE 573 Semantic Web Mining',
      tagline: 'Grocery search that only returns products meeting every constraint.',
      description:
        'A local LLM pulls the constraints out of a request like “cheap vegan snacks under $5, no peanuts”, a validator checks them, and a knowledge graph built from Open Food Facts returns only products that pass. The full pipeline reached 0.929 task success versus 0.629 for an LLM picking from TF-IDF results (Holm-corrected p = 0.0001) and refused every infeasible request. Error analysis traced 4 of its 5 failures to one extractor bug that read “plant-based milk” as “milk”.',
      period: 'Fall 2026',
      team: {
        size: 4,
        myRole:
          'I built the 80-prompt gold test set, the benchmark runner and statistics, the TF-IDF baseline, Apriori add-on suggestions, and the UI integration.'
      },
      technologies: ['Python', 'Ollama', 'TF-IDF', 'Apriori (mlxtend)', 'McNemar + bootstrap']
    },
    {
      name: 'Fairness: bias detection in AI QA',
      type: 'Class project · CSE 575 Statistical Machine Learning',
      tagline: 'Catching stereotyped wrong answers from an LLM on the BBQ benchmark.',
      description:
        'An LLM (Qwen2.5) answers BBQ questions, a detector flags answers that are wrong and match a stereotype, and a rewriter corrects them. My feature pipeline builds a 1158-dimension vector per row from MiniLM embeddings, cosine similarities and DeBERTa-v3 NLI probabilities across 69,240 rows. XGBoost reached 0.525 test PR-AUC (random is 0.25) against 0.568 for the team’s fine-tuned DeBERTa, and the analysis showed the classical models mostly catch wrong answers rather than stereotyped ones.',
      period: 'Fall 2026',
      repoUrl: 'https://github.com/hima0921/Fairness',
      team: {
        size: 6,
        myRole:
          'I built the feature pipeline, the logistic regression, random forest and XGBoost detectors, and the cluster-bootstrap and McNemar statistics.'
      },
      technologies: ['Python', 'scikit-learn', 'XGBoost', 'Hugging Face Transformers', 'pandas']
    },
    {
      name: 'Card Arena',
      type: 'Personal project',
      tagline: 'AI agents compete to be a player’s first credit card.',
      description:
        'A Claude Code plugin. A qualifier ranks every card dossier, then the top 3 meet in a pairwise final judged against the player’s weighted requirements. A fact-checker agent verifies each card’s numbers against live web sources and caches its verdict by a hash of the dossier, so reruns skip unchanged cards. Claims below about 95% confidence get tagged unverified and discounted. The player’s spending profile stays in a gitignored folder, off GitHub.',
      period: 'Jun 2026',
      repoUrl: 'https://github.com/vikasgowda3007/card-arena',
      technologies: ['Claude Code plugins', 'Multi-agent orchestration', 'Web fact-checking']
    },
    {
      name: 'AI Resume Generator',
      type: 'Personal project',
      tagline: 'One command turns a job description into a tailored, truthful resume.',
      description:
        'A local AI product that tailors a resume and cover letter to any job description, using Llama 3.3-70B via Groq and a master-profile schema that keeps every generated line traceable to real experience. It grew from a script into a licensed web app with job-fit scoring, Gmail application tracking, and a memory system that learns preferences over time.',
      period: 'Mar 2026 – Present',
      repoUrl: 'https://github.com/vikasgowda3007/resume-generator',
      technologies: ['Python', 'Groq LLM API', 'Llama 3.3-70B', 'ONNX embeddings', 'Flask / Dash', 'Gmail API']
    },
    {
      name: 'career-ops',
      type: 'Open-source contribution',
      tagline: 'A merged fix in an open-source AI job-search agent with 84K GitHub stars.',
      description:
        'PR #5394 makes the PDF and LaTeX builders include the report number in temp and output CV paths.',
      period: 'Oct 2026',
      linkLabel: 'View PR #5394',
      repoUrl: 'https://github.com/career-ops-hq/career-ops/pull/5394',
      technologies: ['Node.js', 'LaTeX']
    },
    {
      name: 'Kavach Webpage',
      type: 'Earlier work',
      tagline: 'Onboarding site for an open-source authentication library.',
      description:
        'An Angular site introducing the open-source Kavach authentication library, with docs, onboarding and publishing information for new users.',
      period: 'Summer 2020',
      technologies: ['Angular', 'HTML', 'CSS', 'JavaScript']
    }
  ],
  leadership: [
    {
      organization: 'sunhacks, Arizona State University',
      role: 'Director of Industry',
      period: 'Aug 2026 – Present',
      description:
        'I’m the external sponsor liaison for ASU’s largest annual hackathon, a confirmed MLH Member Event.',
      metrics: [
        { value: '15', label: 'sponsor companies signed' },
        { value: '$20K', label: 'raised from sponsors' },
        { value: '591', label: 'attendees at the 2025 event' }
      ]
    }
  ],
  skills: [
    {
      category: 'Frontend',
      items: ['Angular', 'TypeScript', 'React.js', 'HTML', 'CSS', 'Bootstrap']
    },
    {
      category: 'Backend & APIs',
      items: ['Java', 'Spring Boot', 'Spring MVC / JDBC / JPA', 'Node.js', 'GoLang', 'RESTful APIs', 'GraphQL']
    },
    {
      category: 'Data & Search',
      items: ['PostgreSQL', 'Oracle DB', 'MySQL', 'MS SQL', 'Redis', 'Elasticsearch']
    },
    {
      category: 'Cloud & DevOps',
      items: ['Docker', 'Kubernetes', 'Helm', 'Terraform', 'Jenkins', 'CI/CD', 'OpenTelemetry', 'Linux/Unix']
    },
    {
      category: 'AI & ML',
      items: [
        'Python',
        'LLM agents & tool calling (LangGraph)',
        'Hybrid retrieval (vectors + BM25)',
        'Model Context Protocol',
        'LLM evaluation',
        'Ollama',
        'scikit-learn, XGBoost',
        'Bootstrap CIs, McNemar'
      ]
    },
    {
      category: 'Security',
      items: ['PII masking & pseudonymization', 'PII & data protection', 'Web & application security']
    }
  ],
  recognition: [
    'Engineering Excellence Award (2024)',
    'Best Talent Award (FY20-21)',
    'Heroes of MBS Award'
  ],
  education: [
    {
      school: 'Arizona State University',
      degree: 'M.S. in Computer Science',
      period: 'Aug 2025 – May 2027',
      location: 'Tempe, AZ',
      gpa: '3.78',
      highlights: [
        'Teaching Assistant / Grader for Software Security (Spring 2026)',
        'Director of Industry, sunhacks'
      ]
    },
    {
      school: 'R.V. College of Engineering',
      degree: 'B.E. in Computer Science',
      period: 'Aug 2015 – May 2019',
      location: 'Bangalore, India',
      gpa: '3.33'
    }
  ],
  contact: {
    email: 'vikasgowda3007@gmail.com',
    phone: '623-274-7294',
    location: 'Tempe, AZ',
    availability:
      'Open to new-grad software engineering roles starting after I finish my M.S. in Computer Science in May 2027. Remote, hybrid, or relocating anywhere in the US.',
    authorization: 'F-1 student, OPT eligible from May 2027'
  }
};
