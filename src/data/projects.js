export const projectsData = [
    {
        id: 'medlens',
        title: 'MedLens',
        tagline: 'Verification-First Pharmaceutical Safety & Clinical AI Engine',
        featured: true,
        description: 'Verification-first medicine composition analyzer decoding micro-printed blister foils and bottles via OpenCV quality gating, spatial OCR, canonical INN salt normalization, duplicate-therapy alerts, and section-level PubChem/DailyMed/WHO provenance.',
        image: '/projects/medlens-hero.png',
        tags: ['Next.js 16', 'FastAPI', 'OpenCV', 'Tesseract OCR', 'PostgreSQL', 'MongoDB', 'RAG'],
        link: 'https://med-lens-drab.vercel.app/',
        github: 'https://github.com/UdeepChowdary/MedLens',
        award: 'Flagship Clinical AI Capstone · 269 Tests Passing',
        metrics: 'Deterministic INN Normalization · Duplicate-Therapy Alerts · Zero-Mock Safety',
        architecture: [
            'Dual Next.js 16 + FastAPI verification pipeline anchored on PostgreSQL 16 (14 relational clinical tables) and MongoDB.',
            'Strict zero-mock clinical boundary: Laplacian blur gating, deskewing, CLAHE contrast normalization, and explicit UNABLE_TO_VERIFY states.',
            'Canonical International Nonproprietary Name (INN) salt normalization paired with hybrid BM25 + synonym RAG grounded in PubChem, DailyMed FDA, WHO EML, and IPC monographs.',
            'Validated continuously against a physically procured retail medicine dataset with 247 backend + 22 Vitest tests passing.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Multimodal Intake & Manual Grounding',
                description: 'Optimizes packaging photos client-side (<=1600px) with Laplacian blur checks (variance >= 100) and instant manual brand/salt search fallback for cut strips.'
            },
            {
                step: '02',
                title: 'OpenCV Preprocessing & Spatial OCR',
                description: 'Deskews curved reflective metallic foils with CLAHE contrast normalization and dispatches Tesseract-OCR / PaddleOCR spatial token extraction.'
            },
            {
                step: '03',
                title: 'Canonical INN Normalization & Provenance RAG',
                description: 'Maps trade brands and regional salts via RapidFuzz + salt graph indexing and fetches section-level warnings from PubChem, DailyMed, WHO EML, and IPC.'
            },
            {
                step: '04',
                title: 'Confidence Verification & Regimen Safety',
                description: 'Computes multidimensional confidence (optical, extraction, identity, evidence coverage) and triggers cumulative duplicate-therapy overdose warnings.'
            }
        ],
        tradeoffs: 'Enforced a strict zero-mock verification boundary rather than letting general LLMs guess illegible pill foil strengths: degraded captures fail transparently to NEEDS_CONFIRMATION or UNABLE_TO_VERIFY with inline salt confirmation chips.'
    },
    {
        id: 'devpilot-ai',
        title: 'DevPilot AI',
        tagline: 'Offline-First Career & Engineering Intelligence Platform (v4.0)',
        featured: true,
        description: 'Full-stack Next.js 15 and stateless FastAPI career copilot delivering offline-first ATS resume scoring, GitHub repo/CI tree audits, adaptive mock interviews, Python AST complexity analysis, and placement readiness tracking with zero fabricated metrics.',
        image: '/projects/devpilot-v4.png',
        tags: ['Next.js 15', 'React 19', 'TypeScript', 'FastAPI', 'Python AST', 'Firebase', 'Gemini API'],
        link: 'https://www.devpilotai.app',
        github: 'https://github.com/UdeepChowdary/DevPilot_AI',
        award: 'Flagship Career Engineering Platform · 292 Tests Passing',
        metrics: 'v4.0 Next.js 15 + FastAPI · 5 Core Offline Modules · Zero Metric Fabrication',
        architecture: [
            'Full-stack Next.js 15 (React 19, TypeScript, Tailwind CSS) and stateless FastAPI backend wrapping pure-Python domain engines in shared utils/.',
            'Five 100% offline-capable modules with 1-click Demo Mode: Resume Analyzer, GitHub Repo Auditor, AI Mock Interviewer, LeetCode AST Coach, and Placement ERS Dashboard.',
            'Real Python ast.NodeVisitor complexity analyzer, exact GitHub Link-header commit counting, CI/Dockerfile detection, and grounded resume bullet verification.',
            'Browser-only BYOK Gemini/GitHub credentials strictly in sessionStorage with optional Firebase Auth/Firestore sync and 292 passing Python/FastAPI tests.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Signal Ingestion & AST Parsing',
                description: 'Parses PDF/DOCX resumes, scans GitHub file trees for tests/CI/Dockerfiles, and inspects Python submissions via ast.NodeVisitor.'
            },
            {
                step: '02',
                title: 'Deterministic Offline Evaluation Engine',
                description: 'Computes proven-vs-claimed ATS overlap, skill alias graphs, exact commit metrics, and algorithmic complexity with zero API keys required.'
            },
            {
                step: '03',
                title: 'Optional BYOK Gemini Adaptive Coaching',
                description: 'Uses client-supplied browser keys strictly in sessionStorage for tailored bullet rewrites, audio mock interview scoring, and 4-week sprint synthesis.'
            },
            {
                step: '04',
                title: 'ERS Placement Dossier & Cloud Sync',
                description: 'Aggregates 4-pillar dual-trace ECharts telemetry, Kanban/Table application tracking, and structured PDF career dossier exports via Firebase.'
            }
        ],
        tradeoffs: 'Migrated from monolithic Streamlit to decoupled Next.js 15 + stateless FastAPI wrapping pure-Python engines so every score traces to verifiable artifacts (CSV/PDF/GitHub trees/AST nodes) cleanly with zero silent AI metric invention.'
    },
    {
        id: 'campushub',
        title: 'CampusHub',
        tagline: 'Verified Campus Event Discovery & Clash-Free Scheduling Ecosystem',
        featured: true,
        description: 'Production campus event discovery platform built with Next.js 14, TypeScript, Firebase, and Google Gemini Vision. Replaces scattered chat announcements with multimodal flyer parsing, duplicate collision checks, manager approval studio, and schedule clash detection.',
        image: '/projects/campushub-dark.webp',
        imageLight: '/projects/campushub-light.webp',
        imageDark: '/projects/campushub-dark.webp',
        tags: ['Next.js 14', 'TypeScript', 'Firebase', 'Gemini Vision', 'Tailwind CSS'],
        link: 'https://campus-hub-lilac.vercel.app/',
        github: 'https://github.com/UdeepChowdary/CampusHub',
        award: 'Verified Production Campus Ecosystem',
        metrics: 'Multimodal Gemini Vision · Pre-Submit Collision Check · Clash Matrix Engine',
        architecture: [
            'Built with Next.js 14, TypeScript, Firebase Auth/Firestore/Storage, and Tailwind CSS for Kalvium and SRM AP AIFT students (co-developed with Mageshwaran).',
            'Multimodal Gemini Vision pipeline extracting event titles, venues, and time slots directly from uploaded posters with field confidence badges.',
            'Pre-submission duplicate & venue collision detector plus deterministic schedule overlap verification (startA < endB && startB < endA).',
            'Three dedicated workspaces: Public Student Event Feed, Organizer Submission Portal, and Campus Manager Verification Studio.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Multimodal Poster Ingestion',
                description: 'Accepts raw club flyers and campus notices via image upload or drag-and-drop in the Organizer Portal.'
            },
            {
                step: '02',
                title: 'Gemini Vision & Confidence Tagging',
                description: 'Extracts structured event dates, times, venues, and tags via Gemini multimodal vision with explicit confidence indicators.'
            },
            {
                step: '03',
                title: 'Duplicate, Venue & Verification Studio',
                description: 'Flags pre-submission venue collisions and routes drafts to Campus Managers for in-place scrutiny and CAMPUS VERIFIED approval.'
            },
            {
                step: '04',
                title: 'Mathematical Schedule Clash Guard',
                description: 'Checks saved student schedules in real time using interval overlap math before confirming event RSVPs.'
            }
        ],
        tradeoffs: 'Paired frictionless Gemini Vision poster extraction for organizers with a mandatory human Campus Manager verification gate and deterministic interval clash math—preventing schedule confusion across 270+ active students.'
    },
    {
        id: 'derm-ai',
        title: 'Derm.AI',
        tagline: 'Local 3-Model ONNX Ensemble Dermatological Screening Assistant',
        featured: false,
        description: '2nd Runner-Up in AIFT Summer Challenge 2025. Evolved into a privacy-first Next.js 15 skin screening assistant powered by an unlimited local 3-model ONNX ensemble (ConvNeXt-Base, DINOv2-Base, ViT-Base) across 28 ICD-10 clinical classes, UV/AQI telemetry, and A4 PDF clinical reports.',
        image: '/projects/dermai.webp',
        tags: ['Next.js 15', 'TypeScript', 'ONNX Runtime', 'Computer Vision', 'Tailwind CSS'],
        link: 'https://derm-ai-eight-ashen.vercel.app/',
        github: 'https://github.com/UdeepChowdary/derm_ai',
        award: '2nd Runner-Up · AIFT Summer Challenge 2025',
        metrics: '3-Model ONNX Ensemble · 28 ICD-10 Clinical Classes · Zero External API Limits',
        architecture: [
            'Unlimited local inference engine via onnxruntime-node and sharp evaluating 3-view Test-Time Augmentation (center crop, mirror, full-frame resize).',
            'Combines ConvNeXt-Base, DINOv2-Base, and ViT-Base weights projected onto 28 canonical clinical classes with ICD-10 codes and Top-3 differentials.',
            'Real-time UV Index & Air Quality environmental tracking (/uv), private IndexedDB history storage, and accessibility preferences suite.',
            'Print-ready multi-page A4 vector clinical PDF generation using jsPDF for symptom tracking.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Client Capture & Illumination Check',
                description: 'Guides camera/photo capture with lighting quality validation directly in the browser without external tracking.'
            },
            {
                step: '02',
                title: '3-View Test-Time Augmentation',
                description: 'Generates center-crop, horizontal-flip, and full-frame image tensors via sharp for robust classification consistency.'
            },
            {
                step: '03',
                title: '3-Model ONNX Ensemble Consensus',
                description: 'Runs ConvNeXt-Base, DINOv2-Base, and ViT-Base inference via onnxruntime-node across 28 ICD-10 dermatology classes.'
            },
            {
                step: '04',
                title: 'Differential Report & A4 Clinical PDF',
                description: 'Surfaces Top-3 consensus findings paired with live UV/AQI risk guidance and IndexedDB history + vector PDF export.'
            }
        ],
        tradeoffs: 'Replaced external skin-API quotas with a local 3-model ONNX Runtime ensemble + sharp 3-view TTA (~1.04 GB quantized weights), achieving zero-cost unlimited inference, higher consensus robustness, and private client-side history.'
    },
    {
        id: 'opspilot',
        title: 'OpsPilot',
        tagline: 'Autonomous AIOps Correlation & Self-Healing Infrastructure Engine',
        featured: false,
        description: '1st Place Winner in the AI/ML Track at IEEE Genesis Hackathon 2026. Autonomous AIOps platform executing Grafana-assisted dynamic topology discovery, 8-dimensional causal correlation (96.6% alert noise compression), DAG RCA, 10-rule safety gating, and self-healing remediation.',
        image: '/projects/opspilot.webp',
        tags: ['FastAPI', 'React 19', 'Python', 'Tailwind CSS', 'AIOps', 'SQLite'],
        link: 'https://github.com/UdeepChowdary/OPSPILOT_Udeep',
        github: 'https://github.com/UdeepChowdary/OPSPILOT_Udeep',
        award: '1st Place (AI/ML Track) · IEEE Genesis 2026',
        metrics: '96.6% Alert Noise Compression (<100ms) · 102 Automated Tests Passing',
        architecture: [
            'FastAPI + React 19 AIOps platform validated continuously by 102 automated tests (76 OpsPilot backend + 26 ShopFlow microservice tests).',
            'Grafana-assisted dynamic topology discovery accumulating service dependency confidence empirically (50% -> 99%) with offline fallback.',
            '8-dimensional topological-causal incident correlation compressing 29 raw cascade alerts across 8 microservices into 1 coherent root cause in <100ms.',
            '10-condition deterministic safety gate governing allowlisted remediation actions, synthetic checkout verification, and immutable SQLite audit logs.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Telemetry Storm Ingestion & Topology Discovery',
                description: 'Consumes microservice logs, health checks, alerts, and optional read-only Grafana metrics to update runtime service graphs.'
            },
            {
                step: '02',
                title: '8-D Topological-Causal Correlation',
                description: 'Scores graph distance, causal sequencing, and temporal proximity to compress 29 alert storms into 1 root-cause incident in under 100ms.'
            },
            {
                step: '03',
                title: 'DAG Root-Cause & 10-Rule Safety Gate',
                description: 'Diagnoses blast-radius origin deterministically offline (or with grounded LLM explanations) and checks 10 safety/allowlist gates.'
            },
            {
                step: '04',
                title: 'Remediation, Probe Verify & SQLite Audit',
                description: 'Executes allowlisted healing workflows, verifies 4 live recovery signals + synthetic 200 OK checkout probes, and commits audit trails.'
            }
        ],
        tradeoffs: 'Enforced strict separation of concerns ("Grafana observes; OpsPilot reasons and controls") alongside a 10-condition deterministic safety matrix and air-gapped DAG fallback, preventing runaway remediation loops during live outages.'
    },
    {
        id: 'emotion-detection',
        title: 'MindLearn AI — Emotion Detection Engine',
        tagline: 'Hybrid BiLSTM + BERT & Gemini 2.5 Flash Adaptive Learning Support',
        featured: false,
        description: 'Google Cloud & APSCHE Internship flagship (v2.0). Detects five student affective states using a 3-Tier Model Zoo (fine-tuned compact Transformer <=60ms CPU + BiLSTM/BERT) with mixed-emotion thresholding, Gemini 2.5 Flash empathetic coaching, and offline pedagogical fallback.',
        image: '/projects/emotionDetection.webp',
        tags: ['Python', 'PyTorch', 'Transformers', 'Gemini 2.5 Flash', 'Streamlit', 'SQLite'],
        link: 'https://emotiondetectionlearningsupportengine-ja6yagovp7z3ow6vjgme8p.streamlit.app/',
        github: 'https://github.com/UdeepChowdary/emotionDetectionLearningSupportEngine',
        award: 'Google Cloud & APSCHE Internship Project',
        metrics: '5-Class Affective Classifier (<=60ms CPU) · 3-Tier Model Zoo · Gemini 2.5 Flash',
        architecture: [
            'Decoupled ModelRegistry supporting a 3-Tier Model Zoo: fine-tuned compact Transformer (<=60ms CPU inference), BiLSTM, and BERT models.',
            'Real-time 5-class affective classification flagging mixed secondary emotions whenever probability exceeds a 15% threshold.',
            '3-part empathetic pedagogical coaching orchestrated via Gemini 2.5 Flash with graceful fallback to an offline pedagogical matrix.',
            'Built-in benchmarking & audit lab featuring radar breakdowns, confusion heatmaps, SQLite telemetry, and programmatic Python SDK.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Study Friction & Input Capture',
                description: 'Captures raw student study blockers and emotional frustration descriptions cleanly in the Streamlit interface.'
            },
            {
                step: '02',
                title: '3-Tier Transformer + BiLSTM Classification',
                description: 'Evaluates 5-class emotional logits locally in <=60ms CPU latency and flags co-occurring emotions >=15% probability.'
            },
            {
                step: '03',
                title: 'Affective State Routing & Fallback Matrix',
                description: 'Maps emotional intensity scores onto structured teaching strategies with deterministic offline resilience.'
            },
            {
                step: '04',
                title: 'Gemini 2.5 Flash Empathetic Coaching',
                description: 'Synthesizes 3-part validation, reframing, and guided next-step hints tuned to reduce learner frustration.'
            }
        ],
        tradeoffs: 'Paired sub-60ms local Transformer/BiLSTM classification with conditional Gemini 2.5 Flash synthesis and an offline strategy matrix—eliminating API blocking on emotion detection while ensuring empathetic guidance never crashes.'
    },
    {
        id: 'algoviz',
        title: 'AlgoViz Studio',
        tagline: 'Interactive 20+ Algorithm Visualizer & DSA Prep Engine',
        featured: false,
        description: 'Interactive Data Structures & Algorithms visualization studio built with React 18, Vite, and Tailwind CSS. Features 20+ algorithms across 7 categories, step-by-step live pseudocode tracing, variable scope inspection, curated DSA prep sheets, and Web Audio synthesis.',
        image: '/projects/algoviz.webp',
        tags: ['React 18', 'Vite', 'Tailwind CSS', 'Web Audio API', 'Algorithms'],
        link: 'https://algo-viz-zz.vercel.app/',
        github: 'https://github.com/UdeepChowdary/algoVizZZ',
        award: 'Interactive Engineering Tool',
        metrics: '20+ Algorithms · Curated DSA Prep Sheets · Live Variable & Sound Engine',
        architecture: [
            'Covers 20+ classic algorithms across 7 categories (Sorting, Searching, Graphs/Pathfinding, Dynamic Programming, Backtracking, Greedy, Trees & Linked Lists).',
            'Frame-by-frame async execution engine paired with live line-by-line pseudocode highlighting and variable scope watching.',
            'Built-in curated DSA interview preparation sheets, core pattern reference guides, and interactive speed scrubbing.',
            'Real-time Web Audio API pitch synthesis mapping array comparisons and graph traversal frontiers to acoustic feedback.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Graph, Grid & Sheet Initialization',
                description: 'Configures custom obstacle matrices, array distributions, heuristic presets, or curated interview DSA sheet problems.'
            },
            {
                step: '02',
                title: 'Deterministic Execution Snapshotting',
                description: 'Produces discrete step states tracking active pointers, recursion stack depth, DP tables, and variable mutations.'
            },
            {
                step: '03',
                title: 'Timeline Control & Web Audio Feedback',
                description: 'Synchronizes play/pause/step frame ticks with throttled speed sliders and Web Audio API frequency synthesis.'
            },
            {
                step: '04',
                title: 'Live Pseudocode & Frontier Rendering',
                description: 'Highlights active pseudocode lines beside real-time state visualizers and variable watchers at 60 FPS.'
            }
        ],
        tradeoffs: 'Engineered deterministic state snapshotting decoupled from render ticks rather than timer-coupled mutations, supporting smooth 60 FPS canvas/DOM synchronization, backward step scrubbing, and synchronized audio cues.'
    }
];
