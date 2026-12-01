export const projectsData = [
    {
        id: 'opspilot',
        title: 'OpsPilot',
        tagline: 'Autonomous AIOps Engine',
        featured: true,
        description: '1st Place Winner in the AI/ML Track at IEEE Genesis Hackathon 2026. An autonomous AIOps system engineered for real-time telemetry analysis, predictive anomaly detection, and automated self-healing incident remediation.',
        image: '/projects/opspilot.webp',
        tags: ['Python', 'Machine Learning', 'DevOps', 'AIOps'],
        link: 'https://github.com/UdeepChowdary/OPSPILOT_Udeep.git',
        github: 'https://github.com/UdeepChowdary/OPSPILOT_Udeep.git',
        award: '1st Place (AI/ML Track) · IEEE Genesis 2026',
        metrics: 'Autonomous Telemetry & Anomaly Remediation · Zero Downtime',
        architecture: [
            'Autonomous AIOps engine aggregating multi-stream infrastructure telemetry and logs.',
            'Machine learning models for early predictive anomaly detection and failure forecasting.',
            'Automated remediation action pipelines closing the loop without human intervention.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Multi-Stream Telemetry Ingestion',
                description: 'Asynchronously buffers distributed metric feeds, error logs, and cluster events into unified ingestion queues without blocking worker threads.'
            },
            {
                step: '02',
                title: 'ML Anomaly Detection & Forecasting',
                description: 'Runs real-time statistical inference and predictive ML models over rolling sliding windows to classify anomalies before threshold breach.'
            },
            {
                step: '03',
                title: 'Root Cause & Blast-Radius Synthesis',
                description: 'Correlates distributed trace logs across microservice topologies to isolate faulty nodes and evaluate failure impact blast radii.'
            },
            {
                step: '04',
                title: 'Autonomous Remediation & Self-Healing',
                description: 'Triggers declarative remediation workflows (pod restarts, traffic rerouting, auto-scaling) with closed-loop telemetry health validation.'
            }
        ],
        tradeoffs: 'Decoupled high-throughput telemetry ingestion from synchronous ML inference via stream buffering to eliminate backpressure during incident surges; prioritized rule-bounded auto-remediation playbooks over black-box continuous tuning to prevent cascading remediation loops.'
    },
    {
        id: 'devpilot-ai',
        title: 'DevPilot AI',
        tagline: 'AI Career & Developer Acceleration Suite',
        featured: false,
        description: 'An AI-powered developer career platform featuring an offline-capable ATS Resume Analyzer (spaCy, TF-IDF, RAKE), GitHub Profile Analyzer, AI Mock Interviewer, and LeetCode Coach powered by Gemini API. Built with Firebase Auth, Firestore, and automated security CI/CD scanning.',
        image: '/projects/devpilot.webp',
        tags: ['Python', 'Streamlit', 'NLP', 'Gemini API', 'Firebase'],
        link: 'https://devpilot-ai.streamlit.app/',
        github: 'https://github.com/UdeepChowdary/DevPilot_AI',
        award: 'Featured Developer AI Platform',
        metrics: 'spaCy & TF-IDF ATS Engine · Gemini AI Coach · Cloud Sync',
        architecture: [
            'Offline-capable ATS Resume Analyzer combining spaCy, TF-IDF, and RAKE keyword extraction algorithms.',
            'AI Mock Interviewer and LeetCode problem coach orchestrating Gemini API for tailored developer preparation.',
            'Multi-user cloud synchronization with Firebase Auth and Firestore, hardened with HMAC session tokens and CI/CD security pipelines (Semgrep, Gitleaks, pip-audit).'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Document Parsing & Entity Extraction',
                description: 'Extracts unstructured text, skills, education, and work history from PDF and DOCX files using spaCy linguistic pipelines.'
            },
            {
                step: '02',
                title: 'Deterministic ATS Match Engine',
                description: 'Calculates cosine similarity vectors and RAKE keyphrase importance scores offline, scoring resume-to-job alignment without LLM latency.'
            },
            {
                step: '03',
                title: 'Contextual Prompt Assembly',
                description: 'Synthesizes resume deltas, target role rubrics, and previous interview answers into structured context payloads for AI evaluation.'
            },
            {
                step: '04',
                title: 'Gemini AI Coaching & Cloud Sync',
                description: 'Streams real-time adaptive interview responses and problem-solving hints, persisting user session state securely to Firestore.'
            }
        ],
        tradeoffs: 'Employed offline spaCy and TF-IDF for resume parsing and ATS scoring instead of pure LLM prompting, reducing token cost by ~85% and enabling zero-latency instant feedback; reserved Gemini API strictly for dynamic conversational mock interviews and LeetCode problem coaching.'
    },
    {
        id: 'derm-ai',
        title: 'Derm.AI',
        tagline: 'AI Skin Condition Detector',
        featured: false,
        description: '2nd Runner-Up in the AIFT Summer Challenge 2025. An AI skin condition detector and clinical screening tool integrating TensorFlow.js deep learning models and the Autoderm API for fast, accessible dermatological insights.',
        image: '/projects/dermai.webp',
        tags: ['React', 'TensorFlow.js', 'Autoderm API', 'Computer Vision'],
        link: 'https://derm-ai-eight-ashen.vercel.app/',
        github: 'https://github.com/UdeepChowdary/derm_ai',
        award: '2nd Runner-Up · AIFT Summer Challenge 2025',
        metrics: 'Real-Time Diagnostic Screening · Client-Side Inference',
        architecture: [
            'Client-side image tensor preprocessing with responsive React frontend interface.',
            'TensorFlow.js and Autoderm API integration for multi-class dermatological screening.',
            'Confidence thresholding and diagnostic risk scoring to deliver rapid clinical health insights.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Client-Side Camera Capture',
                description: 'Accesses media streams via HTML5 Canvas, cropping regions of interest and normalizing pixel arrays directly on the client device.'
            },
            {
                step: '02',
                title: 'Edge Tensor Preprocessing',
                description: 'Converts RGB frames to normalized floating-point tensors [-1, 1], validates focus and illumination quality in browser memory.'
            },
            {
                step: '03',
                title: 'Dual-Engine Model Inference',
                description: 'Executes fast client-side TensorFlow.js for immediate preliminary classification alongside Autoderm API for clinical-grade evaluation.'
            },
            {
                step: '04',
                title: 'Confidence Calibration & Triage',
                description: 'Applies rigorous softmax probability thresholding to generate categorized risk assessment tiers and actionable medical next steps.'
            }
        ],
        tradeoffs: 'Adopted on-device WebGL TensorFlow.js tensor preprocessing for instantaneous client-side image validation before network dispatch, eliminating transmission of uncompressed photos while maintaining clinical diagnosis reliability through server-side Autoderm ensemble models.'
    },
    {
        id: 'emotion-detection',
        title: 'Emotion Detection & Learning Support Engine',
        tagline: 'Hybrid BiLSTM & BERT Pipeline with Gemini API',
        featured: false,
        description: 'An AI-powered web platform that analyzes student emotional states and learning frustration signals using a hybrid BiLSTM and BERT pipeline, dynamically orchestrating Gemini API for adaptive pedagogical support.',
        image: '/projects/emotionDetection.webp',
        tags: ['Python', 'Streamlit', 'Gemini', 'Machine Learning'],
        link: 'https://emotiondetectionlearningsupportengine-ja6yagovp7z3ow6vjgme8p.streamlit.app/',
        github: 'https://github.com/UdeepChowdary/emotionDetectionLearningSupportEngine',
        award: 'Featured AI Educational System',
        metrics: 'Hybrid BiLSTM + BERT Pipeline · Dynamic Gemini Synthesis',
        architecture: [
            'Hybrid BiLSTM and BERT sentiment classification pipeline detecting cognitive frustration.',
            'Gemini context orchestration to synthesize personalized, empathetic micro-tutoring responses.',
            'Interactive Streamlit UI with low-latency state evaluation and pedagogical telemetry.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Interaction & Sentiment Telemetry',
                description: 'Captures student linguistic inputs, response times, and text revision frequency to detect subtle affective cues.'
            },
            {
                step: '02',
                title: 'Hybrid BiLSTM + BERT Classification',
                description: 'Processes sequential sentiment trajectory through BiLSTM while BERT analyzes deep semantic context for frustration detection.'
            },
            {
                step: '03',
                title: 'Pedagogical State Machine',
                description: 'Maps multi-class sentiment logits to cognitive readiness levels and triggers contextual intervention thresholds (hint vs concept review).'
            },
            {
                step: '04',
                title: 'Gemini Adaptive Micro-Tutoring',
                description: 'Dynamically synthesizes step-by-step guidance tailored to the student\'s cognitive state without revealing complete solutions prematurely.'
            }
        ],
        tradeoffs: 'Combined a fast, localized BiLSTM+BERT hybrid classification layer with dynamic Gemini orchestration: student emotional state is evaluated in milliseconds with zero per-token cost, and LLM calls are invoked conditionally only when cognitive frustration crosses intervention thresholds.'
    },
    {
        id: 'algoviz',
        title: 'AlgoViz Studio',
        tagline: 'Interactive DSA Visualizer',
        featured: false,
        description: 'An interactive data structures and algorithms visualization studio built with React.js, Vite, and Tailwind CSS. Features step-by-step playback for graph pathfinding (Dijkstra, A*), sorting, and tree traversals in 60 FPS real time.',
        image: '/projects/algoviz.webp',
        tags: ['React.js', 'Vite', 'Tailwind CSS', 'Algorithms'],
        link: 'https://algo-viz-zz.vercel.app/',
        github: 'https://github.com/UdeepChowdary/algoVizZZ',
        award: 'Interactive Engineering Tool',
        metrics: '60 FPS Canvas & DOM Engine · Step-by-Step Playback',
        architecture: [
            'Non-blocking async generator architecture enabling frame-by-frame execution control.',
            'Customizable obstacle grids, weighted nodes, speed throttles, and heuristic tuning.',
            'Tailwind CSS-styled responsive interface with modular visualizer components.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Graph & Matrix State Initialization',
                description: 'Builds memory-efficient adjacency structures, weighted grid topologies, and obstacle matrices based on user configuration.'
            },
            {
                step: '02',
                title: 'Async Generator Yield Engine',
                description: 'Executes pathfinding or sorting algorithms as stateful ES6 generator functions yielding immutable state snapshots at each step.'
            },
            {
                step: '03',
                title: 'RAF Tick & Speed Scheduler',
                description: 'Synchronizes generator resumption with requestAnimationFrame ticks, supporting dynamic throttling from 1ms to 1000ms.'
            },
            {
                step: '04',
                title: 'Bidirectional Canvas/DOM Renderer',
                description: 'Diffs algorithm step snapshots to paint frontier cells, shortest paths, and comparison swaps at smooth 60 FPS with scrubbing support.'
            }
        ],
        tradeoffs: 'Implemented algorithm stepping via non-blocking asynchronous generators (`function*`) instead of recursive `setTimeout` loops, enabling zero-overhead instant execution pausing, arbitrary backward scrubbing, and silky 60 FPS rendering completely decoupled from compute overhead.'
    },
    {
        id: 'campushub',
        title: 'CampusHub',
        tagline: 'AI-Powered Campus Event & Activity Ecosystem',
        featured: false,
        description: 'A verified campus event discovery and clash-free scheduling web app engineered for SRM AP AIFT students and juniors. Co-developed with Mageshwaran, featuring client-side Gemini vision flyer parsing, manager verification studio, and dual light/dark themes.',
        image: '/projects/campushub-dark.webp',
        imageLight: '/projects/campushub-light.webp',
        imageDark: '/projects/campushub-dark.webp',
        tags: ['React', 'Next.js', 'Gemini API', 'Tailwind CSS'],
        link: 'https://campus-hub-lilac.vercel.app/',
        github: 'https://github.com/UdeepChowdary/Kalvium_Projuct_MEEvErsion.git',
        award: 'Community & Academic Engineering',
        metrics: 'Gemini Vision Flyer Parsing · 270+ Students · Zero Clash Guarantee',
        architecture: [
            'Centralized campus event discovery and organization platform built specifically for Kalvium and AIFT students, co-developed with Mageshwaran.',
            'Client-side Gemini API vision pipeline parsing physical event posters and extracting structured event metadata directly in browser storage.',
            'Engineered responsive UI and backend event architecture, scaled from 26 students (Squad 83) to 270+ students across junior batches.',
            'Three unified role workspaces: Student clash-free RSVP feed, Organizer Studio, and Manager Verification Studio.'
        ],
        pipeline: [
            {
                step: '01',
                title: 'Multimodal Poster Ingestion',
                description: 'Accepts raw physical event flyers, club posters, and digital notices via device camera or file upload.'
            },
            {
                step: '02',
                title: 'Gemini Vision Structured Parsing',
                description: 'Prompts Gemini Vision with strict JSON schemas to extract event title, venue, date, time slots, and organizer identity directly.'
            },
            {
                step: '03',
                title: 'Deterministic Clash Matrix Check',
                description: 'Cross-checks extracted timetable windows against active campus calendars and student schedules to guarantee zero overlapping clashes.'
            },
            {
                step: '04',
                title: 'Role-Based Workspace Broadcast',
                description: 'Publishes verified events across the Student RSVP feed, Manager Verification Studio, and Organizer analytics workspaces.'
            }
        ],
        tradeoffs: 'Integrated client-side Gemini Vision multimodal parsing directly against raw flyers to eliminate tedious manual clerical entry by club organizers, backed by deterministic local conflict-detection matrix verification guaranteeing zero scheduling overlaps across 270+ students.'
    }
];
