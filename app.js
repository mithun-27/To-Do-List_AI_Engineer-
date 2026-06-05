// Promise-based IndexedDB helper class
class RoadmapDB {
    constructor() {
        this.dbName = "AIRoadmapDB_v2";
        this.storeName = "roadmapStore";
        this.db = null;
    }

    init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);
            request.onerror = (e) => reject(e);
            request.onsuccess = (e) => {
                this.db = e.target.result;
                resolve(this.db);
            };
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                db.createObjectStore(this.storeName);
            };
        });
    }

    get(key) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], "readonly");
            const store = transaction.objectStore(this.storeName);
            const request = store.get(key);
            request.onerror = (e) => reject(e);
            request.onsuccess = () => resolve(request.result);
        });
    }

    set(key, value) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], "readwrite");
            const store = transaction.objectStore(this.storeName);
            const request = store.put(value, key);
            request.onerror = (e) => reject(e);
            request.onsuccess = () => resolve(request.result);
        });
    }
}

const db = new RoadmapDB();

// Dynamic Phase Groups mapping for the accordion sidebar
const CATEGORY_GROUPS = {
    foundations: { title: "1. Foundations & Mathematics", icon: "📐" },
    software: { title: "2. Software & Backend Engineering", icon: "💻" },
    "ml-dl": { title: "3. ML & Deep Learning Foundations", icon: "🧠" },
    "llms-transformers": { title: "4. Transformers & LLM Architectures", icon: "🧬" },
    "genai-agents": { title: "5. Generative AI & Agents Stack", icon: "🤖" },
    "ops-infra": { title: "6. MLOps, Containerization & Infra", icon: "⚙️" },
    specialized: { title: "7. Advanced Systems & Specialized Domains", icon: "⚡" },
    career: { title: "8. Placement & Career Prep", icon: "💼" }
};

// Raw Curriculum Metadata strictly matching user input bullet points
const INITIAL_CURRICULUM = [
    {
        id: "phase-0",
        title: "Phase 0 — Computer Science Fundamentals",
        description: "Core concepts of computer engineering, operating systems, networks, shells, and software design principles.",
        category: "foundations",
        subtasks: [
            "Computer Architecture", "Operating Systems", "Networking", "Linux", 
            "Shell Scripting", "Git", "GitHub", "Software Engineering Principles", 
            "Design Patterns", "OOP", "Functional Programming Basics"
        ]
    },
    {
        id: "phase-1",
        title: "Phase 1 — Python Mastery",
        description: "Deep dive into language mechanics, concurrency, testing, memory optimization, and modules.",
        category: "foundations",
        subtasks: [
            "Core Python", "Advanced Python", "OOP", "Memory Management", 
            "Async Programming", "Multithreading", "Multiprocessing", "Type Hints", 
            "Testing", "Packaging", "Logging"
        ]
    },
    {
        id: "phase-2",
        title: "Phase 2 — Mathematics",
        description: "Mathematical foundations driving statistical machine learning models and deep neural nets.",
        category: "foundations",
        subtasks: [
            "Linear Algebra", "Probability", "Statistics", "Calculus", 
            "Optimization", "Information Theory"
        ]
    },
    {
        id: "phase-3",
        title: "Phase 3 — Data Structures & Algorithms",
        description: "Fundamental computational abstractions, lists, trees, graphs, searches, and complexity control methods.",
        category: "foundations",
        subtasks: [
            "Arrays", "Strings", "Linked Lists", "Stacks", "Queues", "Trees", 
            "Heaps", "Tries", "Graphs", "Hashing", "Dynamic Programming", 
            "Greedy Algorithms", "Backtracking", "Bit Manipulation"
        ]
    },
    {
        id: "phase-4",
        title: "Phase 4 — Databases",
        description: "Relational storage systems, transactional consistency, indexing, caching, and document engines.",
        category: "software",
        subtasks: [
            "PostgreSQL", "MySQL", "Query Optimization", "Indexing", "Transactions", 
            "MongoDB", "Redis", "Elasticsearch", "OpenSearch"
        ]
    },
    {
        id: "phase-5",
        title: "Phase 5 — Backend Engineering",
        description: "Production web applications, REST framework architectures, caching layers, and security tokens.",
        category: "software",
        subtasks: [
            "REST APIs", "FastAPI", "Django", "Authentication", "Authorization", 
            "JWT", "OAuth", "WebSockets", "Caching", "Rate Limiting", "API Design"
        ]
    },
    {
        id: "phase-6",
        title: "Phase 6 — Software Engineering",
        description: "Clean code structures, structural design patterns, microservices architecture, and event-driven patterns.",
        category: "software",
        subtasks: [
            "Clean Code", "Refactoring", "SOLID Principles", "Design Patterns", 
            "Testing", "System Design Basics", "Microservices", "Event-Driven Architecture"
        ]
    },
    {
        id: "phase-7",
        title: "Phase 7 — Data Analysis",
        description: "Manipulating numerical structures, cleaning datasets, extracting properties, and charts.",
        category: "ml-dl",
        subtasks: [
            "NumPy", "Pandas", "Data Cleaning", "Feature Engineering", "Data Visualization"
        ]
    },
    {
        id: "phase-8",
        title: "Phase 8 — Machine Learning",
        description: "Classical modeling concepts, predictive validations, ensembles, and ranking functions.",
        category: "ml-dl",
        subtasks: [
            "Supervised Learning", "Unsupervised Learning", "Ensemble Methods", 
            "Model Evaluation", "Hyperparameter Tuning", "Time Series", "Recommendation Systems"
        ]
    },
    {
        id: "phase-9",
        title: "Phase 9 — Deep Learning",
        description: "Deep neural networks, backpropagation networks, convolution grids, recurrent states, and focus mechanisms.",
        category: "ml-dl",
        subtasks: [
            "Neural Networks", "CNN", "RNN", "LSTM", "GRU", "GANs", "Autoencoders", "Attention"
        ]
    },
    {
        id: "phase-10",
        title: "Phase 10 — NLP Foundations",
        description: "Text processing pipelines, tokenization grids, word representations, and transformer models.",
        category: "ml-dl",
        subtasks: [
            "Text Processing", "Tokenization", "Embeddings", "Attention Mechanisms", 
            "Sequence Models", "BERT", "T5", "Transformer Architecture"
        ]
    },
    {
        id: "phase-11",
        title: "Phase 11 — Transformer Engineering",
        description: "Attention channels, positional coordinates, translation frameworks, and computational constraints.",
        category: "llms-transformers",
        subtasks: [
            "Self Attention", "Multi Head Attention", "Positional Encoding", 
            "Encoder Models", "Decoder Models", "Encoder-Decoder Models", "Scaling Laws"
        ]
    },
    {
        id: "phase-12",
        title: "Phase 12 — Large Language Models",
        description: "Modern model architectures, parameter scaling bounds, context sizes, and compression metrics.",
        category: "llms-transformers",
        subtasks: [
            "GPT Family", "LLaMA Family", "Mistral", "Qwen", "Gemma", "DeepSeek", 
            "MoE Architectures", "Quantization", "Distillation", "Context Engineering"
        ]
    },
    {
        id: "phase-37",
        title: "Phase 37 — LLM Internals (Expert Level)",
        description: "Mathematical configurations, cache optimizations, memory bounds, and expert designs.",
        category: "llms-transformers",
        subtasks: [
            "Rotary Positional Embeddings (RoPE)", "RMSNorm", "SwiGLU", 
            "Flash Attention", "Speculative Decoding", "KV Cache Optimization", 
            "Sparse Attention", "Mixture of Experts (Deep Dive)", "Long Context Architectures"
        ]
    },
    {
        id: "phase-13",
        title: "Phase 13 — Prompt Engineering",
        description: "Context optimization, reflection cycles, function parameters, and structured completions.",
        category: "genai-agents",
        subtasks: [
            "Zero Shot", "Few Shot", "Chain of Thought", "ReAct", 
            "Self Reflection", "Structured Outputs", "Function Calling"
        ]
    },
    {
        id: "phase-14",
        title: "Phase 14 — Embeddings & Vector Search",
        description: "Multidimensional spaces, similarity operations, index grids, and semantic queries.",
        category: "genai-agents",
        subtasks: [
            "Embeddings", "Similarity Search", "ANN Search", "Semantic Search", "Hybrid Search"
        ]
    },
    {
        id: "phase-15",
        title: "Phase 15 — RAG Engineering",
        description: "Knowledge updates, source extractions, query maps, reranking layers, and graph indices.",
        category: "genai-agents",
        subtasks: [
            "Chunking", "Retrieval", "Re-ranking", "Query Transformation", 
            "Agentic RAG", "Graph RAG", "Corrective RAG", "Adaptive RAG"
        ]
    },
    {
        id: "phase-16",
        title: "Phase 16 — AI Agents",
        description: "Autonomous reasoning configurations, memory files, tools, and multi-agent coordination frameworks.",
        category: "genai-agents",
        subtasks: [
            "Agent Architectures", "Planning", "Memory", "Tool Calling", 
            "Multi-Agent Systems", "Agent Evaluation", "LangGraph", "CrewAI", 
            "AutoGen", "PydanticAI"
        ]
    },
    {
        id: "phase-17",
        title: "Phase 17 — MCP",
        description: "Model Context Protocol frameworks, service nodes, client tools, and storage layers.",
        category: "genai-agents",
        subtasks: [
            "MCP Architecture", "MCP Servers", "MCP Clients", "Tool Exposure", "Resource Handling"
        ]
    },
    {
        id: "phase-39",
        title: "Phase 39 — Advanced Agent Engineering",
        description: "Structural memory units, reflection cycles, and coordination models.",
        category: "genai-agents",
        subtasks: [
            "Agent Memory Systems", "Episodic Memory", "Semantic Memory", 
            "Reflection Loops", "Self Improvement Systems", "Agent Planning", 
            "Agent Evaluation", "Agent Governance"
        ]
    },
    {
        id: "phase-22",
        title: "Phase 22 — MLOps",
        description: "Version pipelines, model tracking, production monitoring registries, and test validations.",
        category: "ops-infra",
        subtasks: [
            "Experiment Tracking", "Model Registry", "Data Versioning", 
            "Monitoring", "CI/CD", "MLflow", "DVC", "Weights & Biases"
        ]
    },
    {
        id: "phase-23",
        title: "Phase 23 — Cloud Engineering",
        description: "Hyperscalers infrastructure operations, server hosting nodes, storage nodes, and cloud functions.",
        category: "ops-infra",
        subtasks: [
            "EC2", "S3", "Lambda", "ECS", "EKS", "Azure", "GCP"
        ]
    },
    {
        id: "phase-24",
        title: "Phase 24 — Containerization",
        description: "Isolated environments, registry files, deployment orchestrations, and container security controls.",
        category: "ops-infra",
        subtasks: [
            "Docker", "Kubernetes", "Helm", "Container Security"
        ]
    },
    {
        id: "phase-25",
        title: "Phase 25 — AI Infrastructure",
        description: "Hardware processing architectures, GPU kernel compilations, inference runtimes, and distributed clusters.",
        category: "ops-infra",
        subtasks: [
            "GPUs", "CUDA", "TensorRT", "ONNX", "vLLM", "Triton", "Ray"
        ]
    },
    {
        id: "phase-26",
        title: "Phase 26 — Distributed AI Systems",
        description: "Distributed weight optimizations, batch communications, parallel layers, and throughput scales.",
        category: "ops-infra",
        subtasks: [
            "Distributed Training", "Distributed Inference", "Parallelism", "Scaling"
        ]
    },
    {
        id: "phase-41",
        title: "Phase 41 — Hardware for AI",
        description: "Tensor core processing architecture, TPU modules, and physical cache topologies.",
        category: "ops-infra",
        subtasks: [
            "GPU Architecture", "CUDA Kernels", "Tensor Cores", "TPU Architecture", "Memory Hierarchy"
        ]
    },
    {
        id: "phase-18",
        title: "Phase 18 — Fine Tuning",
        description: "Parameter-efficient updates, base alignments, fine-tuning scripts, and human feedback loops.",
        category: "specialized",
        subtasks: [
            "PEFT", "LoRA", "QLoRA", "SFT", "DPO", "RLHF", "Reward Models"
        ]
    },
    {
        id: "phase-19",
        title: "Phase 19 — Multimodal AI",
        description: "Image-to-text alignments, transcription engines, and cross-attention generation frameworks.",
        category: "specialized",
        subtasks: [
            "Vision Language Models", "Audio Models", "Speech Models", 
            "Image Generation", "Video Models", "CLIP", "SAM", "Whisper", 
            "Flux", "Stable Diffusion"
        ]
    },
    {
        id: "phase-20",
        title: "Phase 20 — Computer Vision",
        description: "Object trackings, instance segmentations, image filters, and vision transformer grids.",
        category: "specialized",
        subtasks: [
            "OpenCV", "Detection", "Segmentation", "OCR", "Tracking", "Vision Transformers"
        ]
    },
    {
        id: "phase-21",
        title: "Phase 21 — Speech AI",
        description: "Voice-to-text models, synthesis nodes, speaker IDs, and low-latency audio processing loops.",
        category: "specialized",
        subtasks: [
            "STT", "TTS", "Speaker Recognition", "Voice Agents", "Real-Time Audio Processing"
        ]
    },
    {
        id: "phase-28",
        title: "Phase 28 — AI Security",
        description: "Jailbreaks, injection filters, model parameter extraction mitigations, and access controls.",
        category: "specialized",
        subtasks: [
            "Prompt Injection", "Jailbreaking", "Adversarial ML", "Data Leakage", "Model Security"
        ]
    },
    {
        id: "phase-29",
        title: "Phase 29 — System Design for AI",
        description: "Inference architectures, scaling variables, vector searches, caching policies, and latency bounds.",
        category: "specialized",
        subtasks: [
            "High-Level Design", "Low-Level Design", "AI Architecture Design", "Scalability", "Reliability"
        ]
    },
    {
        id: "phase-35",
        title: "Phase 35 — Advanced System Design",
        description: "Distributed consensus databases, coordination graphs, queue brokers, and stream processors.",
        category: "specialized",
        subtasks: [
            "Distributed Systems", "CAP Theorem", "Consensus Algorithms", "Load Balancing", 
            "Service Discovery", "Message Queues", "Event Streaming", "Apache Kafka", 
            "RabbitMQ", "NATS"
        ]
    },
    {
        id: "phase-36",
        title: "Phase 36 — Advanced Databases",
        description: "Internals of vector indices, database engine locks, plans, and partition strategies.",
        category: "specialized",
        subtasks: [
            "Database Internals", "Query Planners", "Vector Database Internals", 
            "Distributed Databases", "PostgreSQL Internals", "Cassandra", "CockroachDB"
        ]
    },
    {
        id: "phase-38",
        title: "Phase 38 — Reinforcement Learning",
        description: "Bellman processes, utility policies, critic networks, and reward models.",
        category: "specialized",
        subtasks: [
            "Markov Decision Process", "Q Learning", "DQN", "PPO", "Actor-Critic", "RLHF"
        ]
    },
    {
        id: "phase-40",
        title: "Phase 40 — AI Safety",
        description: "Guardrails, constitutional rules, red teamings, and hallucination reduction methods.",
        category: "specialized",
        subtasks: [
            "Alignment", "Constitutional AI", "Safety Guardrails", 
            "AI Governance", "Red Teaming", "Hallucination Reduction"
        ]
    },
    {
        id: "phase-42",
        title: "Phase 42 — Advanced Computer Vision",
        description: "Generative canvas models, segmentation tasks, and vision transformers.",
        category: "specialized",
        subtasks: [
            "Vision Transformers", "Diffusion Models", "Multimodal Systems", 
            "Image Segmentation", "Video Understanding"
        ]
    },
    {
        id: "phase-43",
        title: "Phase 43 — Advanced Speech AI",
        description: "Synthetic audio generators, low-latency stream servers, and diary divisions.",
        category: "specialized",
        subtasks: [
            "Real-Time Voice Agents", "Streaming Inference", "Speaker Diarization", 
            "Voice Cloning", "Emotion Detection"
        ]
    },
    {
        id: "phase-47",
        title: "Phase 47 — Domain-Specific AI",
        description: "Healthcare LLMs, diagnostic systems, finance analytics, ROS, and legal parsing tools.",
        category: "specialized",
        subtasks: [
            "Medical LLMs", "Diagnosis Systems", "Risk Analysis", "Trading Systems", 
            "ROS", "Autonomous Systems", "AI Tutors", "Document Analysis"
        ]
    },
    {
        id: "phase-27",
        title: "Phase 27 — LLM Evaluation",
        description: "Evaluation frameworks, automated scores, validation tests, and benchmark metrics.",
        category: "career",
        subtasks: [
            "RAGAS", "DeepEval", "Benchmarks", "Human Evaluation", "A/B Testing"
        ]
    },
    {
        id: "phase-30",
        title: "Phase 30 — Research Skills",
        description: "Scientific paper analysis, logic setups, and literature reviews.",
        category: "career",
        subtasks: [
            "Reading Papers", "Reproducing Papers", "Experiment Design", "Literature Review"
        ]
    },
    {
        id: "phase-31",
        title: "Phase 31 — Production AI",
        description: "High-performance setups, server costs, monitoring indicators, and APIs.",
        category: "career",
        subtasks: [
            "Serving Models", "AI APIs", "Monitoring", "Observability", "Cost Optimization", "Latency Optimization"
        ]
    },
    {
        id: "phase-32",
        title: "Phase 32 — Current 2026 Trends",
        description: "The cutting-edge frontier of agent swarms, computer-use agents, and synthetic datasets.",
        category: "career",
        subtasks: [
            "Agentic AI", "Agent Swarms", "MCP", "Browser Agents", "Computer Use Agents", 
            "Voice Agents", "AI Operating Systems", "World Models", "Long Context Models", 
            "Small Language Models", "On-Device AI", "Edge AI", "Synthetic Data", "AI Coding Agents"
        ]
    },
    {
        id: "phase-33",
        title: "Phase 33 — Placement Preparation",
        description: "Mock coding questions, SQL drills, ML design questions, and resume guides.",
        category: "career",
        subtasks: [
            "Aptitude", "DSA Interviews", "SQL Interviews", "ML Interviews", "LLM Interviews", 
            "System Design Interviews", "Behavioral Interviews", "Resume Building", 
            "Portfolio Building", "Open Source Contributions"
        ]
    },
    {
        id: "phase-34",
        title: "Phase 34 — Portfolio & Projects",
        description: "Create real-world applications showing fine-tuning, vector database usage, and serving frameworks.",
        category: "career",
        subtasks: [
            "1. AI Chatbot", "2. RAG System", "3. Multi-Agent System", "4. Voice Agent", 
            "5. MCP Server", "6. Fine-Tuned LLM", "7. AI SaaS Product", 
            "8. AI Research Project", "9. Vision AI Project", "10. Production AI Deployment"
        ]
    },
    {
        id: "phase-44",
        title: "Phase 44 — Research Engineering",
        description: "Evaluating SOTA models, reading NeurIPS/ICML/ICLR papers, and experimental designs.",
        category: "career",
        subtasks: [
            "Paper Reading", "Reproducing SOTA Models", "Benchmarking", "Experimental Design"
        ]
    },
    {
        id: "phase-45",
        title: "Phase 45 — AI Entrepreneurship",
        description: "Launching AI SaaS models, calculating API fees, and product-market fit.",
        category: "career",
        subtasks: [
            "AI SaaS", "AI Product Design", "AI Monetization", "AI Infrastructure Costs", 
            "Product-Market Fit", "AI Business Models"
        ]
    },
    {
        id: "phase-46",
        title: "Phase 46 — Open Source AI Ecosystem",
        description: "Contributing to repositories, benchmarks, and Hugging Face library maps.",
        category: "career",
        subtasks: [
            "Hugging Face ecosystem", "Open-source LLM deployment", 
            "Contributing to AI projects", "AI benchmarking"
        ]
    },
    {
        id: "phase-48",
        title: "Phase 48 — Engineering Excellence",
        description: "Documentation patterns, technical writings, code reviews, and scale debuggings.",
        category: "career",
        subtasks: [
            "Documentation", "Technical Writing", "Code Reviews", 
            "Architecture Decisions", "Debugging at Scale"
        ]
    }
];

// App State (In-Memory Copy - Synced with IndexedDB)
let state = {
    topics: [],
    activeTopicId: "phase-0",
    activeSubtaskId: "",
    generalTasks: [],
    theme: "dark",
    searchQuery: ""
};

// DOM Cache
const dom = {
    overallPercentage: document.getElementById("overall-percentage"),
    completedTopicsCount: document.getElementById("completed-topics-count"),
    totalSubtasksChecked: document.getElementById("total-subtasks-checked"),
    activeTopicTitle: document.getElementById("active-topic-title"),
    activeTopicDescription: document.getElementById("active-topic-description"),
    activeTopicBadge: document.getElementById("active-topic-badge"),
    activeTopicFraction: document.getElementById("active-topic-fraction"),
    activeTopicProgressBar: document.getElementById("active-topic-progress-bar"),
    subtasksList: document.getElementById("subtasks-list"),
    addMilestoneForm: document.getElementById("add-milestone-form"),
    newMilestoneInput: document.getElementById("new-milestone-input"),
    notesTextarea: document.getElementById("notes-textarea"),
    saveIndicator: document.getElementById("save-indicator"),
    resourcesList: document.getElementById("resources-list"),
    resourcesTextarea: document.getElementById("resources-textarea"),
    linksSaveIndicator: document.getElementById("links-save-indicator"),
    resourcesConceptSubtitle: document.getElementById("resources-concept-subtitle"),
    generalTasksList: document.getElementById("general-tasks-list"),
    addGeneralTaskForm: document.getElementById("add-general-task-form"),
    newGeneralTaskInput: document.getElementById("new-general-task-input"),
    generalPlannerCount: document.getElementById("general-planner-count"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    searchInput: document.getElementById("search-input"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    headerGlow: document.getElementById("header-glow"),
    
    // Collapsible navigation container
    phasesAccordionContainer: document.getElementById("phases-accordion-container"),
    
    // Attachments elements
    attachmentsGrid: document.getElementById("attachments-grid"),
    dropZone: document.getElementById("drop-zone"),
    fileUploadInput: document.getElementById("file-upload-input"),
    
    // Modal boxes
    customPhaseModal: document.getElementById("custom-phase-modal"),
    btnAddPhase: document.getElementById("btn-add-phase"),
    btnClosePhaseModal: document.getElementById("close-phase-modal"),
    createPhaseForm: document.getElementById("create-phase-form"),
    modalPhaseTitle: document.getElementById("modal-phase-title"),
    modalPhaseCategory: document.getElementById("modal-phase-category"),
    modalPhaseDescription: document.getElementById("modal-phase-description"),
    modalPhaseMilestones: document.getElementById("modal-phase-milestones"),
    
    // Lightbox modal
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxImg: document.getElementById("lightbox-img"),
    btnCloseLightbox: document.getElementById("close-lightbox"),
    lightboxDownload: document.getElementById("lightbox-download"),
    lightboxFilename: document.getElementById("lightbox-filename"),
    
    // Data operations
    btnExportBackup: document.getElementById("btn-export-backup"),
    btnImportBackup: document.getElementById("btn-import-backup"),
    importBackupInput: document.getElementById("import-backup-input")
};

// Confetti Particle Physics System
let particles = [];
let animationFrameId = null;
const ctx = dom.confettiCanvas.getContext("2d");

function resizeCanvas() {
    dom.confettiCanvas.width = window.innerWidth;
    dom.confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * dom.confettiCanvas.width;
        this.y = -10 - Math.random() * 20;
        this.size = Math.random() * 6 + 4;
        this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 5 + 3;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function startConfettiShower() {
    particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, dom.confettiCanvas.width, dom.confettiCanvas.height);
    let activeParticles = false;
    particles.forEach(p => {
        p.update();
        p.draw();
        if (p.y < dom.confettiCanvas.height) {
            activeParticles = true;
        }
    });

    if (activeParticles) {
        animationFrameId = requestAnimationFrame(animateConfetti);
    } else {
        ctx.clearRect(0, 0, dom.confettiCanvas.width, dom.confettiCanvas.height);
    }
}

// Database schema migration helper
function migrateTopicsSchema(topics) {
    if (!topics) return;
    topics.forEach(topic => {
        if (topic.subtasks) {
            topic.subtasks.forEach(sub => {
                if (sub.notes === undefined) sub.notes = "";
                if (sub.attachments === undefined) sub.attachments = [];
                if (sub.resourcesText === undefined) {
                    if (sub.resources && sub.resources.length > 0) {
                        sub.resourcesText = sub.resources.map(res => {
                            if (res.url) {
                                return res.title ? `${res.url} - ${res.title}` : res.url;
                            }
                            return "";
                        }).filter(Boolean).join("\n");
                    } else {
                        sub.resourcesText = "";
                    }
                }
            });
        }
    });
}

// Database Loading & Backups
async function loadStateFromDB() {
    await db.init();
    
    // Load state configurations
    const activeId = await db.get("activeTopicId");
    const activeSubId = await db.get("activeSubtaskId");
    const general = await db.get("generalTasks");
    const storedTheme = await db.get("theme");
    const topicsObj = await db.get("topics_data");

    state.activeTopicId = activeId || "phase-0";
    state.activeSubtaskId = activeSubId || "";
    state.generalTasks = general || [];
    state.theme = storedTheme || "dark";

    // Set document theme
    document.documentElement.setAttribute("data-theme", state.theme);

    // Initial setup check or database migration
    if (!topicsObj) {
        // Look for older version localStorage data
        const oldStateStr = localStorage.getItem("cs_phase0_tracker_state");
        let migratedDataMap = {};
        
        if (oldStateStr) {
            try {
                const oldStateObj = JSON.parse(oldStateStr);
                if (oldStateObj && oldStateObj.topics) {
                    // Pull Phase 0 notes and milestones
                    const phase0Old = oldStateObj.topics.find(t => t.id === "computer-architecture");
                    if (phase0Old) {
                        migratedDataMap["phase-0"] = {
                            notes: phase0Old.notes || "",
                            checkedMilestones: (phase0Old.subtasks || []).filter(s => s.checked).map(s => s.title)
                        };
                    }
                }
            } catch (err) {
                console.error("Local storage migration parse error:", err);
            }
        }

        // Initialize from template
        state.topics = INITIAL_CURRICULUM.map(phase => {
            const migrated = migratedDataMap[phase.id];
            const subtasks = phase.subtasks.map((name, index) => {
                const isChecked = migrated ? migrated.checkedMilestones.includes(name) : false;
                return {
                    id: `${phase.id}-sub-${index}`,
                    title: name,
                    description: "Standard curriculum milestone",
                    checked: isChecked,
                    notes: "",
                    attachments: [],
                    resources: [],
                    resourcesText: ""
                };
            });

            // If migrating, migrate the old phase notes to the first subtask
            if (migrated && subtasks.length > 0) {
                subtasks[0].notes = migrated.notes || "";
            }

            return {
                id: phase.id,
                title: phase.title,
                description: phase.description,
                category: phase.category,
                subtasks: subtasks,
                resources: []
            };
        });

        // Set default active subtask
        if (state.topics.length > 0 && state.topics[0].subtasks.length > 0) {
            state.activeSubtaskId = state.topics[0].subtasks[0].id;
        }

        await saveAllTopicsToDB();
    } else {
        // Load dynamically from IndexedDB
        state.topics = Object.values(topicsObj);

        // Migrate old phase-level notes/attachments to first milestone of each phase if found
        state.topics.forEach(topic => {
            if ((topic.notes || (topic.attachments && topic.attachments.length > 0)) && topic.subtasks && topic.subtasks.length > 0) {
                const firstSub = topic.subtasks[0];
                if (!firstSub.notes) firstSub.notes = topic.notes || "";
                if (!firstSub.attachments || firstSub.attachments.length === 0) firstSub.attachments = topic.attachments || [];
                
                // Clear old root keys
                delete topic.notes;
                delete topic.attachments;
            }
        });

        // Migrate subtask fields (resources to resourcesText)
        migrateTopicsSchema(state.topics);

        // Verify state active subtask ID is set
        if (!state.activeSubtaskId) {
            const activeTopic = state.topics.find(t => t.id === state.activeTopicId);
            if (activeTopic && activeTopic.subtasks && activeTopic.subtasks.length > 0) {
                state.activeSubtaskId = activeTopic.subtasks[0].id;
            }
        }

        await saveAllTopicsToDB();
    }
}

async function saveAllTopicsToDB() {
    const dataMap = {};
    state.topics.forEach(topic => {
        dataMap[topic.id] = topic;
    });
    await db.set("topics_data", dataMap);
    await db.set("activeTopicId", state.activeTopicId);
    await db.set("activeSubtaskId", state.activeSubtaskId);
    await db.set("generalTasks", state.generalTasks);
    await db.set("theme", state.theme);
}

// Utility calculators
function getTopicStats(topic) {
    const total = topic.subtasks.length;
    const completed = topic.subtasks.filter(t => t.checked).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percentage };
}

// Render Accordions on the Sidebar
function renderSidebarAccordions() {
    dom.phasesAccordionContainer.innerHTML = "";

    // 1. Group topics by category
    const grouped = {};
    Object.keys(CATEGORY_GROUPS).forEach(catId => {
        grouped[catId] = [];
    });

    state.topics.forEach(topic => {
        const cat = topic.category || "specialized";
        if (grouped[cat]) {
            grouped[cat].push(topic);
        } else {
            // fallback
            grouped["specialized"].push(topic);
        }
    });

    // Get currently active accordion state from memory if available
    const activeAccordionKey = "active_accordion_groups";
    let activeAccordionGroups = JSON.parse(localStorage.getItem(activeAccordionKey)) || ["foundations"];

    // 2. Render each group
    Object.entries(CATEGORY_GROUPS).forEach(([catId, catInfo]) => {
        const topicsInGroup = grouped[catId] || [];
        if (topicsInGroup.length === 0) return; // skip empty groups

        // Calculate progress stats for this category group
        let totalSub = 0;
        let checkedSub = 0;
        topicsInGroup.forEach(t => {
            const stats = getTopicStats(t);
            totalSub += stats.total;
            checkedSub += stats.completed;
        });
        const groupPct = totalSub === 0 ? 0 : Math.round((checkedSub / totalSub) * 100);

        const groupDiv = document.createElement("div");
        const isOpen = activeAccordionGroups.includes(catId);
        groupDiv.className = `accordion-group ${isOpen ? 'active' : ''}`;
        groupDiv.setAttribute("data-group-id", catId);

        groupDiv.innerHTML = `
            <div class="accordion-header">
                <div class="accordion-title-box">
                    <span class="accordion-title">${catInfo.icon} ${catInfo.title}</span>
                    <span class="accordion-subtitle">${topicsInGroup.length} Phases • ${groupPct}% done</span>
                </div>
                <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </div>
            <ul class="accordion-content">
                <!-- Phases injected here -->
            </ul>
        `;

        const contentUl = groupDiv.querySelector(".accordion-content");

        topicsInGroup.forEach(topic => {
            const stats = getTopicStats(topic);
            let statusClass = "not-started";
            if (stats.completed === stats.total && stats.total > 0) {
                statusClass = "completed";
            } else if (stats.completed > 0) {
                statusClass = "in-progress";
            }

            const li = document.createElement("li");
            li.className = `topic-item ${topic.id === state.activeTopicId ? 'active' : ''}`;
            li.setAttribute("data-id", topic.id);
            li.innerHTML = `
                <div class="topic-item-left">
                    <span class="topic-status-indicator ${statusClass}" title="${statusClass.replace('-', ' ')}"></span>
                    <span class="topic-name" title="${topic.title}">${topic.title}</span>
                </div>
                <span class="topic-fraction">${stats.completed}/${stats.total}</span>
            `;

            li.addEventListener("click", (e) => {
                e.stopPropagation();
                selectTopic(topic.id);
            });

            contentUl.appendChild(li);
        });

        // Accordion header toggle listener
        groupDiv.querySelector(".accordion-header").addEventListener("click", () => {
            const isGroupOpen = groupDiv.classList.contains("active");
            if (isGroupOpen) {
                groupDiv.classList.remove("active");
                activeAccordionGroups = activeAccordionGroups.filter(id => id !== catId);
            } else {
                groupDiv.classList.add("active");
                activeAccordionGroups.push(catId);
            }
            localStorage.setItem(activeAccordionKey, JSON.stringify(activeAccordionGroups));
        });

        dom.phasesAccordionContainer.appendChild(groupDiv);
    });
}

function renderActiveTopic() {
    const topic = state.topics.find(t => t.id === state.activeTopicId);
    if (!topic) return;

    // Header Content
    dom.activeTopicTitle.textContent = topic.title;
    dom.activeTopicDescription.textContent = topic.description;
    
    // Categorized Group Badge text
    const catBadge = CATEGORY_GROUPS[topic.category] ? CATEGORY_GROUPS[topic.category].title : "Specialized Domain";
    dom.activeTopicBadge.textContent = catBadge;

    // Stats calculations
    const stats = getTopicStats(topic);
    dom.activeTopicFraction.textContent = `${stats.completed}/${stats.total} Tasks`;
    dom.activeTopicProgressBar.style.width = `${stats.percentage}%`;

    // Glow effects
    if (stats.percentage === 100) {
        dom.headerGlow.style.background = "radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%)";
    } else {
        dom.headerGlow.style.background = "radial-gradient(circle, var(--accent-purple-glow) 0%, transparent 70%)";
    }

    // Render components
    renderSubtasks(topic);
    
    // Scoped to active concept subtask
    const subtask = topic.subtasks.find(s => s.id === state.activeSubtaskId);
    if (subtask) {
        // Update headers to show current concept
        document.querySelector(".notes-header h2").innerHTML = `Study & Revision Notes <span class="notes-concept-subtitle" style="color: var(--accent-purple); font-size: 0.95rem; display: block; font-weight: 500; margin-top: 4px;">Concept: ${subtask.title}</span>`;
        document.querySelector(".attachments-header h2").innerHTML = `Image & Doc Attachments <span class="attachments-concept-subtitle" style="color: var(--accent-cyan); font-size: 0.95rem; display: block; font-weight: 500; margin-top: 4px;">Concept: ${subtask.title}</span>`;
        
        dom.notesTextarea.value = subtask.notes || "";
        dom.notesTextarea.disabled = false;
        dom.notesTextarea.placeholder = "Paste command lists, write code snippets, summarize textbooks, or write review questions...";
        
        dom.resourcesTextarea.value = subtask.resourcesText || "";
        dom.resourcesTextarea.disabled = false;
        dom.resourcesTextarea.placeholder = "Paste URLs here (one per line). Optionally add descriptions next to them, e.g.\nhttps://example.com - Useful guide";
        
        renderAttachments(subtask);
        renderResources(subtask);
        
        dom.dropZone.style.pointerEvents = "auto";
        dom.dropZone.style.opacity = "1";
        dom.resourcesTextarea.style.pointerEvents = "auto";
        dom.resourcesTextarea.style.opacity = "1";
        dom.resourcesConceptSubtitle.textContent = `Concept: ${subtask.title}`;
    } else {
        document.querySelector(".notes-header h2").textContent = "Study & Revision Notes";
        document.querySelector(".attachments-header h2").textContent = "Image & Doc Attachments";
        dom.notesTextarea.value = "";
        dom.notesTextarea.disabled = true;
        dom.notesTextarea.placeholder = "Select a milestone concept on the left to edit notes.";
        
        dom.resourcesTextarea.value = "";
        dom.resourcesTextarea.disabled = true;
        dom.resourcesTextarea.placeholder = "Select a milestone concept to add links";
        
        renderAttachments({ attachments: [] });
        renderResources({ resourcesText: "" });
        
        dom.dropZone.style.pointerEvents = "none";
        dom.dropZone.style.opacity = "0.5";
        dom.resourcesTextarea.style.pointerEvents = "none";
        dom.resourcesTextarea.style.opacity = "0.5";
        dom.resourcesConceptSubtitle.textContent = "Select a milestone concept to add links";
    }
}

function renderSubtasks(topic) {
    dom.subtasksList.innerHTML = "";

    const filteredSubtasks = topic.subtasks.filter(subtask => {
        if (!state.searchQuery) return true;
        const q = state.searchQuery.toLowerCase();
        return subtask.title.toLowerCase().includes(q) || 
               (subtask.description && subtask.description.toLowerCase().includes(q));
    });

    if (filteredSubtasks.length === 0) {
        const placeholder = document.createElement("li");
        placeholder.className = "helper-text";
        placeholder.style.textAlign = "center";
        placeholder.style.padding = "24px";
        placeholder.textContent = state.searchQuery ? "No milestones matched your search." : "No milestones added yet.";
        dom.subtasksList.appendChild(placeholder);
        return;
    }

    filteredSubtasks.forEach(subtask => {
        const li = document.createElement("li");
        const isActive = subtask.id === state.activeSubtaskId;
        li.className = `subtask-item ${subtask.checked ? 'checked' : ''} ${isActive ? 'active-concept' : ''}`;

        li.innerHTML = `
            <div class="checkbox-wrapper-circle" style="padding: 2px; display: flex; align-items: center; cursor: pointer; flex-shrink: 0;">
                <span class="custom-checkbox" style="margin-top: 0;"></span>
            </div>
            <div class="subtask-text-container" style="flex: 1;">
                <span class="subtask-title">${subtask.title}</span>
                <span class="subtask-description">${subtask.description || 'Curriculum Milestone'}</span>
            </div>
            <div class="subtask-actions">
                <button class="btn-action btn-delete" title="Delete Milestone">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        `;

        // Toggle checkbox state
        li.querySelector(".checkbox-wrapper-circle").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleSubtask(topic.id, subtask.id);
        });

        // Select active concept milestone
        li.addEventListener("click", () => {
            selectConcept(subtask.id);
        });

        // Delete milestone
        li.querySelector(".btn-delete").addEventListener("click", (e) => {
            e.stopPropagation();
            deleteSubtask(topic.id, subtask.id);
        });

        dom.subtasksList.appendChild(li);
    });
}

function renderAttachments(subtask) {
    dom.attachmentsGrid.innerHTML = "";

    if (!subtask.attachments || subtask.attachments.length === 0) {
        dom.attachmentsGrid.innerHTML = `<span class="helper-text" style="grid-column: 1/-1; text-align: center; padding: 12px 0;">No attachments uploaded yet.</span>`;
        return;
    }

    subtask.attachments.forEach(file => {
        const div = document.createElement("div");
        div.className = "attachment-item";

        const isImage = file.type.startsWith("image/");
        const sizeString = formatBytes(file.size);

        if (isImage) {
            div.innerHTML = `
                <img src="${file.dataUrl}" class="attachment-img-preview" alt="${file.name}">
                <button class="attachment-delete-overlay" title="Delete Attachment">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;

            // Open full size lightbox preview
            div.querySelector(".attachment-img-preview").addEventListener("click", () => {
                openLightbox(file.dataUrl, file.name);
            });
        } else {
            // Render non-image document card
            div.innerHTML = `
                <div class="attachment-file-box">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    <span class="attachment-file-name" title="${file.name}">${file.name}</span>
                    <span class="attachment-file-size">${sizeString}</span>
                </div>
                <button class="attachment-delete-overlay" title="Delete Attachment">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;

            // Download trigger
            div.querySelector(".attachment-file-box").addEventListener("click", () => {
                downloadFile(file.dataUrl, file.name);
            });
        }

        // Delete trigger
        div.querySelector(".attachment-delete-overlay").addEventListener("click", (e) => {
            e.stopPropagation();
            deleteAttachment(subtask.id, file.id);
        });

        dom.attachmentsGrid.appendChild(div);
    });
}

function parseResourcesText(text) {
    if (!text) return [];
    const lines = text.split("\n");
    const parsed = [];
    const urlRegex = /(https?:\/\/[^\s]+)/gi;

    lines.forEach(line => {
        const trimmedLine = line.trim();
        if (!trimmedLine) return;

        urlRegex.lastIndex = 0;
        const match = urlRegex.exec(trimmedLine);
        if (match) {
            const url = match[1];
            
            let description = trimmedLine.replace(url, "").trim();
            description = description.replace(/^[\s\-:|]+|[\s\-:|]+$/g, "").trim();

            let domain = "link";
            try {
                domain = new URL(url).hostname.replace("www.", "");
            } catch (err) {
                domain = "link";
            }

            const title = description || domain;

            parsed.push({
                url,
                title,
                domain
            });
        }
    });
    return parsed;
}

function renderResources(subtask) {
    dom.resourcesList.innerHTML = "";

    const text = subtask.resourcesText || "";
    const resources = parseResourcesText(text);

    if (resources.length === 0) {
        dom.resourcesList.innerHTML = `<span class="helper-text" style="text-align: center; padding: 12px 0;">No study links added yet.</span>`;
        return;
    }

    resources.forEach(res => {
        const a = document.createElement("a");
        a.href = res.url;
        a.target = "_blank";
        a.className = "resource-item";
        
        a.innerHTML = `
            <div class="resource-left">
                <div class="resource-icon-box">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                </div>
                <div class="resource-text">
                    <span class="resource-title">${res.title}</span>
                    <span class="resource-domain">${res.domain}</span>
                </div>
            </div>
            <div class="resource-right-box">
                <svg class="resource-link-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
            </div>
        `;

        dom.resourcesList.appendChild(a);
    });
}

function renderGeneralTasks() {
    dom.generalTasksList.innerHTML = "";
    const activeTasks = state.generalTasks.filter(t => !t.checked);
    dom.generalPlannerCount.textContent = activeTasks.length;

    if (state.generalTasks.length === 0) {
        dom.generalTasksList.innerHTML = `<li class="helper-text" style="text-align: center; padding: 12px;">No active study tasks.</li>`;
        return;
    }

    state.generalTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = `general-task-item ${task.checked ? 'checked' : ''}`;
        li.innerHTML = `
            <div class="general-task-left">
                <span class="general-task-checkbox"></span>
                <span class="general-task-title">${task.title}</span>
            </div>
            <button class="btn-action btn-delete" title="Delete Task">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
            </button>
        `;

        li.querySelector(".general-task-left").addEventListener("click", () => {
            toggleGeneralTask(task.id);
        });
        li.querySelector(".btn-delete").addEventListener("click", (e) => {
            e.stopPropagation();
            deleteGeneralTask(task.id);
        });

        dom.generalTasksList.appendChild(li);
    });
}

function updateOverallProgress() {
    let totalMilestones = 0;
    let checkedMilestones = 0;
    let completedTopics = 0;

    state.topics.forEach(topic => {
        const stats = getTopicStats(topic);
        totalMilestones += stats.total;
        checkedMilestones += stats.completed;
        if (stats.completed === stats.total && stats.total > 0) {
            completedTopics++;
        }
    });

    dom.completedTopicsCount.textContent = completedTopics;
    dom.totalSubtasksChecked.textContent = `${checkedMilestones}/${totalMilestones}`;

    const percent = totalMilestones === 0 ? 0 : Math.round((checkedMilestones / totalMilestones) * 100);
    dom.overallPercentage.textContent = `${percent}%`;

    // Circular SVG Progress Ring calculation
    const circle = document.querySelector(".progress-ring-bar");
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
}

// User Actions Handlers
async function selectTopic(topicId) {
    state.activeTopicId = topicId;
    await db.set("activeTopicId", topicId);
    
    // Automatically select the first concept milestone of this phase
    const topic = state.topics.find(t => t.id === topicId);
    if (topic && topic.subtasks && topic.subtasks.length > 0) {
        state.activeSubtaskId = topic.subtasks[0].id;
    } else {
        state.activeSubtaskId = "";
    }
    
    // Refresh Sidebar highlights
    document.querySelectorAll(".topic-item").forEach(el => {
        el.classList.toggle("active", el.getAttribute("data-id") === topicId);
    });
    
    renderActiveTopic();
}

function selectConcept(subtaskId) {
    state.activeSubtaskId = subtaskId;
    renderActiveTopic();
}

async function toggleSubtask(topicId, subtaskId) {
    const topic = state.topics.find(t => t.id === topicId);
    if (!topic) return;

    const subtask = topic.subtasks.find(s => s.id === subtaskId);
    if (!subtask) return;

    const statsBefore = getTopicStats(topic);
    subtask.checked = !subtask.checked;
    
    await saveAllTopicsToDB();
    renderActiveTopic();
    renderSidebarAccordions();
    updateOverallProgress();

    // Confetti shower triggers when completing the entire phase
    const statsAfter = getTopicStats(topic);
    if (statsBefore.percentage < 100 && statsAfter.percentage === 100) {
        startConfettiShower();
    }
}

async function addSubtask(topicId, title) {
    const topic = state.topics.find(t => t.id === topicId);
    if (!topic) return;

    const newId = `${topicId}-sub-${Date.now()}`;
    topic.subtasks.push({
        id: newId,
        title: title,
        description: "Custom user milestone",
        checked: false,
        notes: "",
        attachments: [],
        resources: [],
        resourcesText: ""
    });

    state.activeSubtaskId = newId; // Select the newly created milestone

    await saveAllTopicsToDB();
    renderActiveTopic();
    renderSidebarAccordions();
    updateOverallProgress();
}

async function deleteSubtask(topicId, subtaskId) {
    const topic = state.topics.find(t => t.id === topicId);
    if (!topic) return;

    topic.subtasks = topic.subtasks.filter(s => s.id !== subtaskId);

    // If we deleted the active subtask, select another one if available
    if (state.activeSubtaskId === subtaskId) {
        if (topic.subtasks.length > 0) {
            state.activeSubtaskId = topic.subtasks[0].id;
        } else {
            state.activeSubtaskId = "";
        }
    }

    await saveAllTopicsToDB();
    renderActiveTopic();
    renderSidebarAccordions();
    updateOverallProgress();
}

// General study tasks planners
async function toggleGeneralTask(taskId) {
    const task = state.generalTasks.find(t => t.id === taskId);
    if (!task) return;

    task.checked = !task.checked;
    await db.set("generalTasks", state.generalTasks);
    renderGeneralTasks();
}

async function addGeneralTask(title) {
    const newId = `gen-task-${Date.now()}`;
    state.generalTasks.push({
        id: newId,
        title: title,
        checked: false
    });

    await db.set("generalTasks", state.generalTasks);
    renderGeneralTasks();
}

async function deleteGeneralTask(taskId) {
    state.generalTasks = state.generalTasks.filter(t => t.id !== taskId);
    await db.set("generalTasks", state.generalTasks);
    renderGeneralTasks();
}

// Dynamic Custom Phase Creator
async function createCustomPhase(title, category, description, milestonesString) {
    const cleanId = `custom-phase-${Date.now()}`;
    const milestoneLines = milestonesString.split("\n").map(l => l.trim()).filter(l => l !== "");
    
    const subtasks = milestoneLines.map((line, index) => {
        return {
            id: `${cleanId}-sub-${index}`,
            title: line,
            description: "Custom phase milestone",
            checked: false,
            notes: "",
            attachments: [],
            resources: [],
            resourcesText: ""
        };
    });

    const newPhase = {
        id: cleanId,
        title: title,
        description: description,
        category: category,
        subtasks: subtasks,
        resources: []
    };

    state.topics.push(newPhase);
    state.activeTopicId = cleanId;
    if (subtasks.length > 0) {
        state.activeSubtaskId = subtasks[0].id;
    } else {
        state.activeSubtaskId = "";
    }

    await saveAllTopicsToDB();
    
    // Automatically open accordion group of the new phase
    const activeAccordionKey = "active_accordion_groups";
    let activeAccordionGroups = JSON.parse(localStorage.getItem(activeAccordionKey)) || [];
    if (!activeAccordionGroups.includes(category)) {
        activeAccordionGroups.push(category);
        localStorage.setItem(activeAccordionKey, JSON.stringify(activeAccordionGroups));
    }

    renderSidebarAccordions();
    selectTopic(cleanId);
    updateOverallProgress();
}

// File Attachment managers
async function handleFileAttachments(files) {
    const topic = state.topics.find(t => t.id === state.activeTopicId);
    if (!topic) return;

    const subtask = topic.subtasks.find(s => s.id === state.activeSubtaskId);
    if (!subtask) return;

    if (!subtask.attachments) subtask.attachments = [];

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Exclude file sizes exceeding 10MB to maintain smooth local DB transactions
        if (file.size > 10 * 1024 * 1024) {
            alert(`File "${file.name}" exceeds the 10MB attachment size limit.`);
            continue;
        }

        try {
            const dataUrl = await readFileAsDataURL(file);
            const newAttachment = {
                id: `attach-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
                name: file.name,
                type: file.type || "application/octet-stream",
                size: file.size,
                dataUrl: dataUrl
            };
            subtask.attachments.push(newAttachment);
        } catch (err) {
            console.error("File loading failure:", err);
        }
    }

    await saveAllTopicsToDB();
    renderActiveTopic();
}

async function deleteAttachment(subtaskId, attachmentId) {
    const topic = state.topics.find(t => t.id === state.activeTopicId);
    if (!topic) return;

    const subtask = topic.subtasks.find(s => s.id === subtaskId);
    if (!subtask) return;

    subtask.attachments = subtask.attachments.filter(a => a.id !== attachmentId);
    await saveAllTopicsToDB();
    renderActiveTopic();
}



// Helper utility: Read local files as DataURL (Base64)
function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (e) => reject(e);
        reader.readAsDataURL(file);
    });
}

function formatBytes(bytes) {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function downloadFile(dataUrl, filename) {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Lightbox Modal Managers
function openLightbox(dataUrl, filename) {
    dom.lightboxImg.src = dataUrl;
    dom.lightboxFilename.textContent = filename;
    dom.lightboxDownload.href = dataUrl;
    dom.lightboxDownload.download = filename;
    dom.lightboxModal.classList.add("active");
}

function closeLightbox() {
    dom.lightboxModal.classList.remove("active");
    dom.lightboxImg.src = "";
}

// Backup / Import JSON managers
async function exportBackupJSON() {
    const exportState = {
        topics: state.topics,
        generalTasks: state.generalTasks,
        activeTopicId: state.activeTopicId,
        theme: state.theme
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportState));
    const dlAnchorElem = document.createElement("a");
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `ai_roadmap_backup_${Date.now()}.json`);
    dlAnchorElem.click();
}

async function importBackupJSON(file) {
    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const parsed = JSON.parse(e.target.result);
                if (parsed && parsed.topics) {
                    state.topics = parsed.topics;
                    migrateTopicsSchema(state.topics);
                    state.generalTasks = parsed.generalTasks || [];
                    state.activeTopicId = parsed.activeTopicId || "phase-0";
                    state.theme = parsed.theme || "dark";

                    await saveAllTopicsToDB();
                    
                    // Apply theme setting
                    document.documentElement.setAttribute("data-theme", state.theme);

                    // Re-render layout completely
                    renderSidebarAccordions();
                    renderActiveTopic();
                    renderGeneralTasks();
                    updateOverallProgress();

                    alert("Backup file successfully imported!");
                } else {
                    alert("Invalid backup JSON format. Must contain roadmap phase structures.");
                }
            } catch (err) {
                alert("Failed to parse backup file as valid JSON.");
            }
        };
        reader.readAsText(file);
    } catch (e) {
        console.error("Backup import error:", e);
    }
}

// Debounced Notes Autosave
let saveTimeout = null;
dom.notesTextarea.addEventListener("input", (e) => {
    dom.saveIndicator.textContent = "Saving...";
    dom.saveIndicator.className = "save-indicator saving";

    if (saveTimeout) clearTimeout(saveTimeout);

    saveTimeout = setTimeout(async () => {
        const topic = state.topics.find(t => t.id === state.activeTopicId);
        if (topic) {
            const subtask = topic.subtasks.find(s => s.id === state.activeSubtaskId);
            if (subtask) {
                subtask.notes = e.target.value;
                await saveAllTopicsToDB();
                dom.saveIndicator.textContent = "Saved";
                dom.saveIndicator.className = "save-indicator success";

                setTimeout(() => {
                    if (dom.saveIndicator.textContent === "Saved") {
                        dom.saveIndicator.className = "save-indicator";
                    }
                }, 2000);
            }
        }
    }, 800);
});

// Clipboard Pasting Listener on Notes Editor
dom.notesTextarea.addEventListener("paste", async (e) => {
    const clipboardItems = e.clipboardData.items;
    const filesToUpload = [];

    for (let i = 0; i < clipboardItems.length; i++) {
        const item = clipboardItems[i];
        if (item.type.indexOf("image") !== -1) {
            const blob = item.getAsFile();
            // Assign dummy screenshot name
            const file = new File([blob], `screenshot_${Date.now()}.png`, { type: "image/png" });
            filesToUpload.push(file);
        }
    }

    if (filesToUpload.length > 0) {
        e.preventDefault(); // prevent pasting raw binary characters inside textarea
        await handleFileAttachments(filesToUpload);
    }
});

// Drag and Drop files uploads
dom.dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dom.dropZone.classList.add("dragover");
});

dom.dropZone.addEventListener("dragleave", () => {
    dom.dropZone.classList.remove("dragover");
});

dom.dropZone.addEventListener("drop", async (e) => {
    e.preventDefault();
    dom.dropZone.classList.remove("dragover");
    if (e.dataTransfer.files.length > 0) {
        await handleFileAttachments(e.dataTransfer.files);
    }
});

document.getElementById("drop-zone-browse").addEventListener("click", () => {
    dom.fileUploadInput.click();
});

dom.fileUploadInput.addEventListener("change", async (e) => {
    if (e.target.files.length > 0) {
        await handleFileAttachments(e.target.files);
        dom.fileUploadInput.value = ""; // reset input
    }
});

// Dynamic forms actions
dom.addMilestoneForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = dom.newMilestoneInput.value.trim();
    if (title) {
        await addSubtask(state.activeTopicId, title);
        dom.newMilestoneInput.value = "";
    }
});

dom.addGeneralTaskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = dom.newGeneralTaskInput.value.trim();
    if (title) {
        await addGeneralTask(title);
        dom.newGeneralTaskInput.value = "";
    }
});

// Debounced Resources/Links Autosave
let resourcesSaveTimeout = null;
dom.resourcesTextarea.addEventListener("input", (e) => {
    dom.linksSaveIndicator.textContent = "Saving...";
    dom.linksSaveIndicator.className = "save-indicator saving";

    if (resourcesSaveTimeout) clearTimeout(resourcesSaveTimeout);

    resourcesSaveTimeout = setTimeout(async () => {
        const topic = state.topics.find(t => t.id === state.activeTopicId);
        if (topic) {
            const subtask = topic.subtasks.find(s => s.id === state.activeSubtaskId);
            if (subtask) {
                subtask.resourcesText = e.target.value;
                await saveAllTopicsToDB();
                dom.linksSaveIndicator.textContent = "Saved";
                dom.linksSaveIndicator.className = "save-indicator success";

                renderResources(subtask);

                setTimeout(() => {
                    if (dom.linksSaveIndicator.textContent === "Saved") {
                        dom.linksSaveIndicator.className = "save-indicator";
                    }
                }, 2000);
            }
        }
    }, 800);
});

// Modal UI Handlers
dom.btnAddPhase.addEventListener("click", () => {
    dom.customPhaseModal.classList.add("active");
});

function closePhaseModal() {
    dom.customPhaseModal.classList.remove("active");
    dom.createPhaseForm.reset();
}

dom.customPhaseModal.addEventListener("click", (e) => {
    if (e.target === dom.customPhaseModal) {
        closePhaseModal();
    }
});

// Close button bindings
document.getElementById("close-phase-modal").addEventListener("click", closePhaseModal);

dom.createPhaseForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = dom.modalPhaseTitle.value.trim();
    const category = dom.modalPhaseCategory.value;
    const description = dom.modalPhaseDescription.value.trim();
    const milestones = dom.modalPhaseMilestones.value;

    if (title && category && description && milestones) {
        await createCustomPhase(title, category, description, milestones);
        closePhaseModal();
    }
});

// Lightbox triggers
dom.btnCloseLightbox.addEventListener("click", closeLightbox);
dom.lightboxModal.addEventListener("click", (e) => {
    if (e.target === dom.lightboxModal) closeLightbox();
});

// Theme selector
dom.themeToggleBtn.addEventListener("click", async () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    await db.set("theme", state.theme);
});

// Backups bindings
dom.btnExportBackup.addEventListener("click", exportBackupJSON);
dom.btnImportBackup.addEventListener("click", () => {
    dom.importBackupInput.click();
});
dom.importBackupInput.addEventListener("change", async (e) => {
    if (e.target.files.length > 0) {
        await importBackupJSON(e.target.files[0]);
        dom.importBackupInput.value = "";
    }
});

// Search inputs
dom.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    const topic = state.topics.find(t => t.id === state.activeTopicId);
    if (topic) {
        renderSubtasks(topic);
    }
});

// Application Init
let initialized = false;
async function init() {
    if (initialized) return;
    initialized = true;

    try {
        await loadStateFromDB();
        renderSidebarAccordions();
        renderActiveTopic();
        renderGeneralTasks();
        updateOverallProgress();
    } catch (err) {
        console.error("Initialization failure:", err);
    }
}

document.addEventListener("DOMContentLoaded", init);
init();
