export const FLAGSHIP_NAMES = ['chatdock', 'avanevis', 'baleRobot', 'irwho', 'pinggrid', 'srcvault'];

export const FLAGSHIP_META = {
  chatdock: {
    labelFa: 'ChatDock',
    labelEn: 'ChatDock',
    tagFa: 'استودیو AI',
    tagEn: 'BYOK AI Studio',
    descFa: 'میزکار محلی AI برای چت، تصویر، ویدیو و صدا با AvalAI، GapGPT، OpenAI، Gemini، Ollama و Base URL دلخواه.',
    descEn: 'Local-first BYOK workbench for chat, image, video, TTS & STT across any OpenAI-compatible or Anthropic provider.',
    demo: 'https://mrhamidrezam.github.io/chatdock/',
    persian: true
  },
  avanevis: {
    labelFa: 'آوانویس',
    labelEn: 'Avanevis',
    tagFa: 'صوت و AI محلی',
    tagEn: 'Local Speech AI',
    descFa: 'تبدیل گفتار فارسی به متن ۱۰۰٪ آفلاین و خصوصی در مرورگر با TinyASR و Silero VAD.',
    descEn: 'Private, in-browser Persian speech-to-text powered by TinyASR & Silero VAD (WASM).',
    demo: 'https://mrhamidrezam.github.io/avanevis/',
    persian: true
  },
  baleRobot: {
    labelFa: 'baleRobot',
    labelEn: 'baleRobot',
    tagFa: 'پایتون · ربات بله',
    tagEn: 'Python · Bale Bot SDK',
    descFa: 'کتابخانه کامل و تایپ‌شده پایتون برای API بازو (ربات‌ساز پیام‌رسان بله) — همزمان و ناهمگام با پوشش ۱۰۰٪ مستندات رسمی.',
    descEn: 'Complete typed Python SDK for the Bale Bot API (Bazoo) — async & sync clients with 100% official docs coverage.',
    demo: 'https://mrhamidrezam.github.io/baleRobot/',
    pypi: 'https://pypi.org/project/baleRobot/',
    persian: true
  },
  irwho: {
    labelFa: 'irwho',
    labelEn: 'irwho',
    tagFa: 'پایتون · دامنه .ir',
    tagEn: 'Python · .ir WHOIS',
    descFa: 'ابزار بدون وابستگی بررسی آزاد بودن دامنه‌های .ir به‌صورت گروهی، راستی‌آزمایی DNS، کش قابل ادامه و پیشنهاد نام برند.',
    descEn: 'Zero-dependency .ir domain WHOIS toolkit: bulk threaded scanner, DNS cross-check, resumable cache & brandable name generator.',
    pypi: 'https://pypi.org/project/irwho/',
    persian: true
  },
  pinggrid: {
    labelFa: 'PingGrid',
    labelEn: 'PingGrid',
    tagFa: 'پایتون · شبکه',
    tagEn: 'Python · Network',
    descFa: 'پینگ و تست HTTP/TCP از نودهای ایران و جهان (Check-Host & Globalping)، DNS، WHOIS بومی .ir و بررسی SSL.',
    descEn: 'Zero-dependency multi-source ping, Check-Host (Iran nodes), Globalping, DoH DNS, .ir WHOIS & TLS/SSL CLI.',
    demo: 'https://mrhamidrezam.github.io/pinggrid/',
    pypi: 'https://pypi.org/project/pinggrid/',
    persian: true
  },
  srcvault: {
    labelFa: 'SrcVault',
    labelEn: 'SrcVault',
    tagFa: 'پایتون · بکاپ',
    tagEn: 'Python · Backup',
    descFa: 'تحلیل پروژه (خطوط کد و زبان‌ها)، بکاپ تمیز سورس با gitignore، پشتیبان دیتابیس و تایید SHA-256.',
    descEn: 'Gitignore-aware code analyzer (tokei-style LOC), clean archiving, hot SQLite/PG/MySQL backups & SHA-256 verifier.',
    demo: 'https://mrhamidrezam.github.io/srcvault/',
    pypi: 'https://pypi.org/project/srcvault/',
    persian: false
  }
};

export const LIVE_PYPI = new Set(["pinggrid", "briefwire", "tldscout", "srcvault", "hookseal", "typeloom", "patchloom", "spanwire", "chunkstream", "burstgate", "baleRobot", "eventwire", "taskmesh", "envshield", "faultshield", "hmh", "irwho"]);

export const PERSIAN_NAMES = new Set(["avanevis", "chatdock", "pinggrid", "roozgrid", "parsfin", "avalai-dashboard", "irwho", "baleRobot", "tldscout"]);

export const INITIAL_REPOS = [
  {
    "name": "pinggrid",
    "description": "Zero-dependency multi-source network, ping & domain intelligence toolkit for Python 3.12+: Check-Host.net, Globalping, DoH DNS, RDAP/.ir WHOIS, IP/ASN & TLS/SSL inspector.",
    "language": "Python",
    "homepage": "https://mrhamidrezam.github.io/pinggrid/",
    "stars": 0,
    "topics": [
      "check-host",
      "dns",
      "globalping",
      "network-diagnostics",
      "ping",
      "python",
      "whois"
    ],
    "pushedAt": "2026-12-31T07:32:15Z"
  },
  {
    "name": "chatdock",
    "description": "Private, local-first BYOK AI studio in the browser — Chat, Image, Video & Audio for AvalAI, GapGPT, OpenAI, Gemini, Claude, Ollama & custom Base URL.",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/chatdock/",
    "stars": 0,
    "topics": [
      "ai-chat",
      "avalai",
      "byok",
      "local-first",
      "ollama",
      "openai-compatible",
      "persian"
    ],
    "pushedAt": "2026-12-30T20:15:04Z"
  },
  {
    "name": "avanevis",
    "description": "آوانویس | Private, in-browser Persian speech to text powered by TinyASR",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/avanevis/",
    "stars": 1,
    "topics": [],
    "pushedAt": "2026-12-30T17:55:32Z"
  },
  {
    "name": "siteprobe",
    "description": "⚡ Zero-dependency website uptime, redirect chain, SSL/TLS certificate, HTTP security headers, RFC 9309 robots.txt, sitemap.xml & HTML5 UTF-8/RTL SEO auditor with CI/SLA gates & JUnit/Markdown/JSON reporters for PHP 8.4+",
    "language": "PHP",
    "homepage": "",
    "stars": 0,
    "topics": [
      "php84",
      "robots-txt",
      "security-headers",
      "seo-audit",
      "ssl-checker",
      "uptime-monitor",
      "zero-dependency"
    ],
    "pushedAt": "2026-12-30T06:42:12Z"
  },
  {
    "name": "roozgrid",
    "description": "⚡ Zero-dependency client-side Jalali (Shamsi) Calendar, Iranian Holiday, Business-Day, Payroll Duty-Hours & Developer Timestamp Studio (RTL/LTR)",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/roozgrid",
    "stars": 0,
    "topics": [
      "business-days",
      "developer-tools",
      "iran",
      "jalali",
      "persian-calendar",
      "shamsi",
      "zero-dependency"
    ],
    "pushedAt": "2026-12-29T06:44:29Z"
  },
  {
    "name": "briefwire",
    "description": "⚡ Zero-dependency async AI & tech news radar monitoring official AI labs, arXiv, Hacker News & RSS/Atom/JSON feeds with story clustering, signal scoring, SQLite archive & daily digests for Python 3.12+",
    "language": "Python",
    "homepage": "",
    "stars": 0,
    "topics": [
      "ai-news",
      "arxiv",
      "cli",
      "hackernews",
      "python",
      "rss",
      "zero-dependency"
    ],
    "pushedAt": "2026-12-28T06:42:27Z"
  },
  {
    "name": "parsfin",
    "description": "⚡ Zero-dependency Iranian fintech, banking & identity toolkit for PHP 8.4+: Sheba/IBAN generator & validator, Shetab BIN/Luhn engine, National/Legal ID, Rial/Toman words, CBI fees & PII redactor",
    "language": "PHP",
    "homepage": "",
    "stars": 0,
    "topics": [
      "fintech",
      "iran",
      "persian",
      "php",
      "php84",
      "sheba",
      "shetab"
    ],
    "pushedAt": "2026-12-27T09:40:24Z"
  },
  {
    "name": "avalai-dashboard",
    "description": "داشبورد فارسی و محلی مصرف و هزینه AvalAI با گزارش تومانی، تاریخ شمسی و خروجی CSV",
    "language": "JavaScript",
    "homepage": "",
    "stars": 0,
    "topics": [],
    "pushedAt": "2026-12-27T08:33:12Z"
  },
  {
    "name": "tldscout",
    "description": "⚡ Zero-dependency async bulk domain availability checker, .ir (IRNIC) & global RDAP/WHOIS scout, DNS verifier & brandable startup name generator for Python 3.12+",
    "language": "Python",
    "homepage": "",
    "stars": 0,
    "topics": [
      "dns",
      "domain-availability",
      "iran",
      "irnic",
      "python",
      "rdap",
      "whois"
    ],
    "pushedAt": "2026-12-26T06:43:01Z"
  },
  {
    "name": "srcvault",
    "description": "⚡ Zero-dependency gitignore-aware project analyzer, clean source archiver (.zip/.tar.gz), database backup engine (SQLite/PostgreSQL/MySQL/MongoDB) & SHA-256 manifest verifier for Python 3.12+",
    "language": "Python",
    "homepage": "https://mrhamidrezam.github.io/srcvault/",
    "stars": 0,
    "topics": [
      "archive",
      "backup",
      "cli",
      "database-backup",
      "gitignore",
      "python312",
      "zero-dependency"
    ],
    "pushedAt": "2026-12-23T10:54:38Z"
  },
  {
    "name": "hookseal",
    "description": "⚡ Zero-dependency webhook signature verifier, multi-provider signer (Stripe, GitHub, Slack, Shopify, Standard Webhooks), secret rotation & replay-attack guard for Python 3.12+",
    "language": "Python",
    "homepage": "",
    "stars": 0,
    "topics": [
      "hmac",
      "python312",
      "security",
      "standard-webhooks",
      "stripe",
      "webhooks",
      "zero-dependency"
    ],
    "pushedAt": "2026-12-22T12:08:01Z"
  },
  {
    "name": "lockwire",
    "description": "⚡ Zero-dependency SemVer 2.0.0 engine, exact constraint interval algebra, backtracking SAT dependency solver & lockfile diff auditor for PHP 8.4+",
    "language": "PHP",
    "homepage": "",
    "stars": 0,
    "topics": [
      "cli",
      "dependency-resolver",
      "php",
      "php84",
      "sat-solver",
      "semver",
      "zero-dependency"
    ],
    "pushedAt": "2026-12-17T09:48:37Z"
  },
  {
    "name": "cachepulse",
    "description": "⚡ The Modern Client-Side RFC 9111 HTTP Caching Studio, Multi-Tier CDN Lifecycle Simulator, OWASP Cache Linter & Middleware Generator",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/cachepulse",
    "stars": 0,
    "topics": [
      "cache-control",
      "cdn",
      "developer-tools",
      "http-caching",
      "rfc9111",
      "security-linter",
      "web-performance"
    ],
    "pushedAt": "2026-12-16T09:45:12Z"
  },
  {
    "name": "typeloom",
    "description": "⚡ Zero-dependency runtime type validator, dataclass hydrator, Annotated constraint engine & JSON Schema Draft 2020-12 synthesizer for Python 3.12+",
    "language": "Python",
    "homepage": "",
    "stars": 0,
    "topics": [
      "dataclass",
      "json-schema",
      "python312",
      "structured-output",
      "typeddict",
      "validation",
      "zero-dependency"
    ],
    "pushedAt": "2026-12-15T12:18:56Z"
  },
  {
    "name": "rulewire",
    "description": "⚡ Zero-dependency sandboxed expression language compiler, AST explainability engine & ABAC Policy RuleSet evaluator for PHP 8.4+",
    "language": "PHP",
    "homepage": "",
    "stars": 1,
    "topics": [
      "abac",
      "ast",
      "expression-language",
      "php84",
      "policy-engine",
      "rule-engine",
      "zero-dependency"
    ],
    "pushedAt": "2026-11-26T11:41:38Z"
  },
  {
    "name": "csppulse",
    "description": "⚡ The Modern Client-Side Content Security Policy Studio, OWASP XSS Linter, Live Attack Simulator & Middleware Generator",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/csppulse",
    "stars": 1,
    "topics": [
      "content-security-policy",
      "csp",
      "owasp",
      "security-headers",
      "web-security",
      "xss",
      "zero-dependency"
    ],
    "pushedAt": "2026-11-23T12:48:12Z"
  },
  {
    "name": "patchloom",
    "description": "⚡ Zero-dependency RFC 6902 JSON Patch, RFC 7396 Merge Patch, reversible structural diff & three-way merge engine for Python 3.12+",
    "language": "Python",
    "homepage": "https://pypi.org/project/patchloom/",
    "stars": 1,
    "topics": [
      "json-merge-patch",
      "json-patch",
      "python",
      "rfc6902",
      "structural-diff",
      "three-way-merge",
      "zero-dependency"
    ],
    "pushedAt": "2026-11-18T06:52:16Z"
  },
  {
    "name": "statewire",
    "description": "⚡ Zero-dependency Finite State Machine (FSM), guarded transition lifecycle, state graph validation & visual export engine for PHP 8.2+",
    "language": "PHP",
    "homepage": "",
    "stars": 1,
    "topics": [
      "finite-state-machine",
      "fsm",
      "mermaid",
      "php82",
      "state-machine",
      "workflow-engine",
      "graph-validator"
    ],
    "pushedAt": "2026-11-17T06:46:16Z"
  },
  {
    "name": "corspulse",
    "description": "⚡ The Modern Client-Side CORS Studio, Preflight Simulator, Security Linter & Cross-Origin Middleware Generator",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/corspulse",
    "stars": 1,
    "topics": [
      "client-side",
      "cors",
      "developer-tools",
      "http-headers",
      "owasp",
      "preflight",
      "web-security"
    ],
    "pushedAt": "2026-11-16T09:42:02Z"
  },
  {
    "name": "spanwire",
    "description": "⚡ Zero-dependency micro-tracing, distributed context propagation & breadcrumb telemetry engine for Python 3.10+",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "breadcrumbs",
      "distributed-tracing",
      "opentelemetry",
      "python",
      "telemetry",
      "tracing",
      "w3c-trace-context"
    ],
    "pushedAt": "2026-11-15T09:42:34Z"
  },
  {
    "name": "dagwire",
    "description": "⚡ Zero-dependency Directed Acyclic Graph (DAG) execution engine, topological dependency resolver & workflow pipeline for PHP 8.2+",
    "language": "PHP",
    "homepage": "",
    "stars": 1,
    "topics": [
      "dag",
      "kahn-algorithm",
      "mermaid",
      "php8",
      "pipeline",
      "topological-sort",
      "workflow"
    ],
    "pushedAt": "2026-11-14T05:49:34Z"
  },
  {
    "name": "cidrpulse",
    "description": "⚡ The Modern Client-Side CIDR Studio, Visual Subnet Partitioning Map, Overlap Collision Detector & Cloud VPC Planner",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/cidrpulse",
    "stars": 1,
    "topics": [
      "cidr",
      "devops",
      "ipv4",
      "ipv6",
      "subnet-calculator",
      "terraform",
      "vlsm"
    ],
    "pushedAt": "2026-11-12T09:58:32Z"
  },
  {
    "name": "chunkstream",
    "description": "Zero-dependency streaming chunk buffer, delimiter-aware frame accumulator, and Server-Sent Events (SSE) parser for Python.",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "async",
      "buffer",
      "chunk",
      "llm",
      "python",
      "sse",
      "streaming",
      "zero-dependency"
    ],
    "pushedAt": "2026-11-12T08:55:27Z"
  },
  {
    "name": "resiliens",
    "description": "Zero-dependency fault-tolerance & resilience toolkit for PHP 8.2+: Circuit Breaker, Exponential Retry with Jitter, Bulkhead Semaphore, and Rate Limiter.",
    "language": "PHP",
    "homepage": "",
    "stars": 1,
    "topics": [
      "bulkhead",
      "circuit-breaker",
      "fault-tolerance",
      "php",
      "rate-limiter",
      "resilience",
      "retry",
      "zero-dependency"
    ],
    "pushedAt": "2026-11-10T10:00:36Z"
  },
  {
    "name": "envpulse",
    "description": "⚡ The Modern .env Studio, Security Linter, Multi-Environment Diff Engine & Schema Generator (100% Client-Side)",
    "language": "JavaScript",
    "homepage": "",
    "stars": 1,
    "topics": [],
    "pushedAt": "2026-11-09T10:09:52Z"
  },
  {
    "name": "cronpulse",
    "description": "Interactive Cron Expression Studio, Visual Schedule Simulator, Collision Detector & Multi-Platform Exporter",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/cronpulse",
    "stars": 1,
    "topics": [
      "cron",
      "crontab",
      "developer-tools",
      "github-actions",
      "schedule",
      "visualizer",
      "zero-dependency"
    ],
    "pushedAt": "2026-11-08T09:41:13Z"
  },
  {
    "name": "burstgate",
    "description": "Resilient, zero-dependency rate limiting, dual-budget LLM traffic shaping (RPM/TPM), and adaptive concurrency engine for Python.",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "asyncio",
      "concurrency",
      "llm",
      "rate-limiter",
      "rate-limiting",
      "sliding-window",
      "token-bucket"
    ],
    "pushedAt": "2026-11-07T07:02:42Z"
  },
  {
    "name": "jsonflux",
    "description": "Zero-dependency streaming JSON parser, partial chunk reader, and resilient repair engine for PHP 8.2+ and LLM outputs.",
    "language": "PHP",
    "homepage": "",
    "stars": 1,
    "topics": [
      "json",
      "json-repair",
      "llm",
      "php8",
      "sse",
      "streaming",
      "zero-dependencies"
    ],
    "pushedAt": "2026-11-06T09:51:33Z"
  },
  {
    "name": "promptlens",
    "description": "Zero-dependency client-side LLM tokenizer, context window planner, pricing calculator, and prompt compression optimizer.",
    "language": "JavaScript",
    "homepage": "https://mrhamidrezam.github.io/promptlens",
    "stars": 1,
    "topics": [
      "claude",
      "context-window",
      "developer-tools",
      "llm",
      "openai",
      "prompt-engineering",
      "tokenizer"
    ],
    "pushedAt": "2026-11-05T15:52:57Z"
  },
  {
    "name": "baleRobot",
    "description": "کتابخانه کامل پایتون برای API بازو (ربات‌ساز پیام‌رسان بله) | Complete Python SDK for the Bale Bot API",
    "language": "Python",
    "homepage": "https://mrhamidrezam.github.io/baleRobot",
    "stars": 1,
    "topics": [],
    "pushedAt": "2026-11-05T13:22:25Z"
  },
  {
    "name": "eventwire",
    "description": "Zero-dependency async & sync in-process event bus, decoupled messaging, and DLQ error recovery for Python.",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "asyncio",
      "dead-letter-queue",
      "decoupled",
      "event-bus",
      "events",
      "messaging",
      "middleware",
      "pubsub",
      "python"
    ],
    "pushedAt": "2026-11-04T19:33:40Z"
  },
  {
    "name": "taskmesh",
    "description": "Zero-dependency directed acyclic graph (DAG) workflow orchestration and concurrent pipeline execution engine for Python.",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "asyncio",
      "concurrency",
      "dag",
      "pipeline",
      "python",
      "task-orchestrator",
      "workflow-engine"
    ],
    "pushedAt": "2026-10-24T08:09:15Z"
  },
  {
    "name": "envshield",
    "description": "",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [],
    "pushedAt": "2026-10-24T08:02:51Z"
  },
  {
    "name": "cacheforge",
    "description": "Zero-dependency multi-tier caching (LRU, LFU, TTL, Disk) and cache stampede protection (SingleFlight) for Python.",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "cache-stampede",
      "caching",
      "disk-cache",
      "lru-cache",
      "performance",
      "python",
      "singleflight",
      "ttl-cache"
    ],
    "pushedAt": "2026-10-24T07:58:33Z"
  },
  {
    "name": "faultshield",
    "description": "Lightweight, zero-dependency resilience & fault-tolerance toolkit for Python (Circuit Breaker, Retry with Jitter, Bulkhead, Rate Limiter).",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "circuit-breaker",
      "fault-tolerance",
      "python",
      "rate-limiter",
      "reliability",
      "resilience",
      "retry"
    ],
    "pushedAt": "2026-10-24T07:50:31Z"
  },
  {
    "name": "hami",
    "description": "Reserved name. The project moved to https://github.com/mrhamidrezam/hmh",
    "language": "Other",
    "homepage": "",
    "stars": 1,
    "topics": [],
    "pushedAt": "2026-10-18T18:28:21Z"
  },
  {
    "name": "hmh",
    "description": "Read-only project analyzer - lines of code, languages, sizes and structure, without ever touching your files.",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "cli",
      "code-analysis",
      "developer-tools",
      "loc",
      "python",
      "read-only",
      "sloc",
      "static-analysis",
      "statistics"
    ],
    "pushedAt": "2026-10-18T18:18:27Z"
  },
  {
    "name": "irwho",
    "description": "Zero-dependency .ir domain WHOIS toolkit for Python: bulk threaded availability scanner, DNS cross-check, resumable cache & brandable name generator.",
    "language": "Python",
    "homepage": "",
    "stars": 1,
    "topics": [
      "domain-availability",
      "ir",
      "irnic",
      "python",
      "whois",
      "zero-dependency"
    ],
    "pushedAt": "2026-10-18T15:40:22Z"
  },
  {
    "name": "h4midrezam",
    "description": "Config files for my GitHub profile.",
    "language": "Other",
    "homepage": "https://github.com/h4midrezam",
    "stars": 1,
    "topics": [
      "config",
      "github-config"
    ],
    "pushedAt": "2024-06-21T23:02:46Z"
  }
];
