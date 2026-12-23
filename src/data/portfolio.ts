import type {
  CertificationItem,
  EducationEntry,
  ExperienceItem,
  NavItem,
  ProjectItem,
  ResearchItem,
  SkillCategory,
  SocialLink,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Mohana Mahalakshmi S',
  shortName: 'Mohana',
  monogram: 'MH',
  role: 'Artificial Intelligence & Data Science Student | AI/ML Enthusiast | Software Developer',
  roleShort: 'Artificial Intelligence & Data Science',
  tagline: 'Building Intelligent Solutions Through Code, Creativity & AI.',
  heroDescription:
    'I am an Artificial Intelligence and Data Science student passionate about building intelligent applications, solving real-world problems, and developing practical software solutions using AI, machine learning, and modern technologies.',
  location: 'Puducherry, India',
  email: 'mohanamahalakshmi1125@gmail.com',
  phone: '+91 9080668996',
  portfolioUrl: 'https://mohanamahalakshmi1125.github.io/Portfolio-/',
  githubUrl: 'https://github.com/mohanamahalakshmi1125',
  linkedinUrl: 'https://linkedin.com/in/mohana-mahalakshmi-s-0921133b0',
  resumeUrl: './assets/Mohana_Mahalakshmi_S_Resume.pdf',
  profileImageUrl: './assets/profile.jpg',
  summary:
    'I am an aspiring Artificial Intelligence and Data Science professional passionate about transforming ideas into practical technology solutions through continuous learning and innovation. I have hands-on experience in web development and a foundation in Python, SQL, HTML, CSS and JavaScript. I enjoy developing intelligent applications, exploring emerging technologies and solving real-world problems through software and AI.',
  philosophy:
    'Great software sits at the intersection of clarity, reliability, and curiosity. Whether engineering a static analysis platform, a gesture-driven interface, or a clean responsive web app, I focus on readable architecture, thoughtful user experience, and grounded problem-solving.',
  learningMindset:
    'As a B.Tech AI & Data Science undergraduate (2023–2027), I learn by shipping end-to-end projects, reading systems documentation, collaborating in internships, and turning academic research into tangible ideas.',
  goals:
    'Seeking software development, full-stack, and AI/ML engineering opportunities where I can contribute to impactful products while deepening my foundation in intelligent systems and backend engineering.',
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Science',
    'Full-Stack Development',
    'Backend Engineering',
    'Intelligent Automation',
    'Software Engineering',
    'Human-Computer Interaction',
  ],
  highlights: [
    {
      title: 'AI & Data Science',
      description: 'Undergraduate specialization focused on intelligent systems, applied ML, and data quality.',
    },
    {
      title: 'Software Development',
      description: 'End-to-end web engineering with React, TypeScript, FastAPI, Flask, and PostgreSQL.',
    },
    {
      title: 'Intelligent Applications',
      description: 'Practical tools spanning code security scanning, gesture interfaces, and anomaly detection.',
    },
    {
      title: 'Research & Innovation',
      description: 'Co-authored an ICAISDA 2026 conference paper on AI-driven intelligent traffic management.',
    },
  ],
  softSkills: ['Teamwork & Collaboration', 'Time Management', 'Creativity', 'Problem-Solving'],
  languages: [
    { name: 'English', proficiency: 'Working Proficiency' },
    { name: 'French', proficiency: 'Basic' },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'mohanamahalakshmi1125',
    href: PROFILE.githubUrl,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'mohana-mahalakshmi-s',
    href: PROFILE.linkedinUrl,
  },
  {
    id: 'email',
    label: 'Email',
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    handle: 'mohanamahalakshmi1125.github.io',
    href: PROFILE.portfolioUrl,
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'acet',
    institution: 'Achariya College of Engineering Technology',
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    period: '2023 – 2027',
    score: 'CGPA: 8.1',
    location: 'Puducherry, India',
    current: true,
    details: [
      'Core focus on Artificial Intelligence, Data Science, software engineering, and database systems.',
      'Actively building full-stack AI applications alongside co-authoring conference research.',
    ],
  },
  {
    id: 'ihmghss',
    institution: 'Immaculate Heart of Mary Girls Higher Secondary School',
    degree: 'Higher Secondary (HSLC) & Secondary (SSLC)',
    period: '2020 – 2023',
    score: 'HSLC: 64.2%',
    location: 'Puducherry, India',
    details: [
      'Completed Higher Secondary education (HSLC: 64.2%).',
      'Completed Secondary School Leaving Certificate (SSLC: Pass).',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across coursework, algorithms, and application logic.',
    skills: [
      { name: 'Python', iconKey: 'python', level: 'Hands-on' },
      { name: 'C', iconKey: 'c', level: 'Foundational' },
      { name: 'C++', iconKey: 'cpp', level: 'Foundational' },
      { name: 'Java', iconKey: 'java', level: 'Foundational', note: 'Diploma Completed' },
      { name: 'JavaScript', iconKey: 'javascript', level: 'Foundational', note: 'Basics' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Responsive interfaces and modern component-driven frontend architecture.',
    skills: [
      { name: 'HTML5', iconKey: 'html', level: 'Hands-on' },
      { name: 'CSS3', iconKey: 'css', level: 'Hands-on' },
      { name: 'React', iconKey: 'react', level: 'Hands-on' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Frameworks',
    subtitle: 'REST APIs, authentication flows, and server-side services.',
    skills: [
      { name: 'FastAPI', iconKey: 'fastapi', level: 'Hands-on' },
      { name: 'Flask', iconKey: 'flask', level: 'Hands-on' },
      { name: 'Spring Boot', iconKey: 'spring', level: 'Foundational' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Data Structures',
    subtitle: 'Relational persistence, structured queries, and efficient lookup patterns.',
    skills: [
      { name: 'SQL', iconKey: 'sql', level: 'Hands-on' },
      { name: 'PostgreSQL', iconKey: 'postgresql', level: 'Hands-on' },
      { name: 'HashMap', iconKey: 'hashmap', level: 'Foundational', note: 'Data Structure' },
    ],
  },
  {
    id: 'tools',
    title: 'Automation & Design Tools',
    subtitle: 'RPA automation, visual prototyping, version control, and AI-assisted workflows.',
    skills: [
      { name: 'UiPath RPA', iconKey: 'uipath', level: 'Hands-on' },
      { name: 'Git', iconKey: 'git', level: 'Tool' },
      { name: 'GitHub', iconKey: 'github', level: 'Tool' },
      { name: 'VS Code', iconKey: 'vscode', level: 'Tool' },
      { name: 'Figma', iconKey: 'figma', level: 'Tool' },
      { name: 'Canva', iconKey: 'canva', level: 'Tool' },
      { name: 'Napkin AI', iconKey: 'napkin', level: 'Tool' },
      { name: 'Stitch AI', iconKey: 'stitch', level: 'Tool' },
    ],
  },
];

/**
 * PROJECTS
 * To attach a project report PDF:
 *   1. Place the PDF in `public/assets/reports/` (e.g. `codeshield-report.pdf`).
 *   2. Set `reportPdfUrl: './assets/reports/codeshield-report.pdf'` on that project.
 *   The "View Project Report" button appears automatically only when `reportPdfUrl` is set.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'codeshield-ai',
    index: '01',
    title: 'CodeShield AI',
    tagline: 'AI-Powered Code Security and Quality Analysis Platform',
    category: 'AI & Security',
    summary:
      'Full-stack static analysis platform scanning .py, .js, .jsx, .ts, .tsx, and .java files with Bandit and Semgrep, AI-assisted explanations, Argon2id/JWT auth, and PDF/JSON reports.',
    description:
      'CodeShield AI is a full-stack web platform built to help developers spot potential vulnerabilities early via automated static analysis. Uploaded files pass through a hardened validation pipeline (extension allowlist, size limit, path-traversal, binary and encoding checks) and are analyzed in isolated workspaces without ever being executed or imported. Findings from Bandit and Semgrep are deduplicated, mapped to CRITICAL / HIGH / MEDIUM / LOW / INFO severity, persisted in Neon PostgreSQL, explained in plain language (with deterministic fallback), and exported as PDF or JSON reports.',
    problemStatement:
      'Manual code review for security flaws is time-consuming and inconsistent, leaving weaknesses like hardcoded credentials, SQL/command injection, XSS, weak cryptography, and unsafe deserialization overlooked—especially for students and small teams.',
    proposedSolution:
      'Provides a single authenticated web interface automating Bandit and Semgrep static analysis in isolated workspaces, normalizing severity scores, generating plain-language remediation guidance, and exporting PDF/JSON reports.',
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'Bandit', 'Semgrep', 'JWT / Argon2id'],
    features: [
      'Multi-language static analysis (.py, .js, .jsx, .ts, .tsx, .java) via Bandit and Semgrep without code execution.',
      'Hardened upload validation: extension allowlist, size limits, path-traversal, binary and encoding checks.',
      'Normalized CRITICAL / HIGH / MEDIUM / LOW / INFO findings with AI-assisted explanations and deterministic fallback.',
      'JWT access tokens, Argon2id password hashing, server-side token revocation, and owner-scoped scan history.',
      'Recharts distribution dashboards, downloadable PDF & JSON reports, and an admin monitoring dashboard.',
    ],
    deployment: 'Live on Render',
    liveUrl: 'https://codeshield-ai-1-y3hn.onrender.com',
    reportPdfUrl: './project-reports/codeshield-ai/codeshield_ai_report.pdf',
    architectureNote:
      'Verified from project report PDF: React + Vite + TypeScript client authenticates via JWT and submits code to the FastAPI backend (deployed on Render), running Bandit & Semgrep statically and persisting results in Neon PostgreSQL (SQLAlchemy + Alembic).',
    architectureFlow: [
      { label: 'React + TS UI', sub: 'Upload & Recharts', tone: 'input' },
      { label: 'FastAPI + JWT', sub: 'Argon2id & Validation', tone: 'core' },
      { label: 'Bandit / Semgrep', sub: 'Isolated Static Scan', tone: 'service' },
      { label: 'Neon DB & Export', sub: 'AI Guide • PDF / JSON', tone: 'output' },
    ],
    highlights: ['Static Analysis', 'Argon2id + JWT', 'PDF / JSON Reports', 'Admin Panel'],
  },
  {
    id: 'gestureos',
    index: '02',
    title: 'GestureOS',
    tagline: 'AI-Powered Gesture-Based Operating System Interface',
    category: 'AI & HCI',
    summary:
      'Privacy-first browser-local hand-tracking platform recognizing 8 gestures via MediaPipe HandLandmarker (21 landmarks) with FastAPI + Neon PostgreSQL sync.',
    description:
      'GestureOS captures webcam frames with getUserMedia and runs MediaPipe HandLandmarker directly inside the browser so video is never uploaded. It recognizes 8 core gestures (Open Palm, Closed Fist safety stop, Index Finger, Pinch, Two Fingers, Thumb Up, Swipe Left, Swipe Right) for Virtual Mouse, Presentation, and Media Controller pages, backed by a FastAPI + Neon PostgreSQL API secured with HttpOnly cookies, CSRF tokens, and bcrypt rate-limited auth. Automated tests recorded during report prep: 65 Vitest, 21 pytest backend, and 10 desktop companion tests passed.',
    problemStatement:
      'Conventional input devices require physical contact during presentations or hands-busy workflows, while many vision-based alternatives need specialized hardware or upload private webcam footage to servers.',
    proposedSolution:
      'Delivers a webcam-only, browser-local gesture interface using MediaPipe Tasks Vision with exponential smoothing, cooldowns, Closed Fist safety stop, account-synced calibration, and an optional dry-run desktop companion.',
    technologies: ['React 19', 'Vite', 'Tailwind CSS', 'MediaPipe', 'FastAPI', 'Python', 'PostgreSQL', 'SQLite', 'OpenCV', 'PyTorch'],
    features: [
      'Real-time two-hand 21-landmark tracking fully inside the browser—zero webcam video uploads.',
      '8 debounced gestures driving Virtual Mouse, Presentation, and Media Controller modules.',
      'Personal gesture calibration, guest mode for live tools, and session statistics stored in 8 Neon PostgreSQL tables.',
      'HttpOnly cookie JWT auth, CSRF tokens, bcrypt hashing, rate limiting, and origin-restricted CORS.',
      'Optional local desktop companion (OpenCV, MediaPipe, PyAutoGUI) with dry-run default and PyTorch prototype.',
    ],
    deployment: 'Live on Vercel',
    liveUrl: 'https://gesture-os-one.vercel.app/',
    reportPdfUrl: './project-reports/gestureos/gestureos_report.pdf',
    architectureNote:
      'Verified from project report PDF: React 19 + Vite client (Vercel) performs local MediaPipe inference and calls FastAPI (Render) over HTTPS for auth, calibration, and session persistence in Neon PostgreSQL (SQLite local mode).',
    architectureFlow: [
      { label: 'Webcam + MediaPipe', sub: 'Local 21 Landmarks', tone: 'input' },
      { label: 'React 19 Studio', sub: '8 Gestures • Cooldowns', tone: 'core' },
      { label: 'FastAPI + Neon DB', sub: '8 Tables • HttpOnly JWT', tone: 'service' },
      { label: 'Desktop Companion', sub: 'Optional OpenCV Agent', tone: 'output' },
    ],
    highlights: ['Browser-Local AI', '8 Core Gestures', '65+21+10 Tests Pass', 'Safety Stop'],
  },
  {
    id: 'datasentinel-ai',
    index: '03',
    title: 'DataSentinel AI',
    tagline: 'Data Quality Monitoring Platform',
    category: 'AI & Data',
    summary:
      'Three-service web application (React 18 + Spring Boot 3.3.5 + FastAPI) offering CSV/XLSX profiling, rule-based quality scoring, Isolation Forest anomaly detection, and Cleaning Studio.',
    description:
      'DataSentinel AI is a three-service data quality monitoring platform. Users register and log in, upload CSV or XLSX files, and receive column profiles (/profile), rule-based quality analysis with scores (/analyze), and IsolationForest + StandardScaler anomaly detection. It also includes a Cleaning Studio (/clean/preview, /clean/export), validation rule CRUD, a 5-stage pipeline view over real analysis runs, PDF/CSV report downloads via OpenPDF, and PostgreSQL persistence across 10 Flyway-managed tables.',
    problemStatement:
      'Hidden anomalies, missing values, and structural inconsistencies silently degrade downstream analytics and machine learning pipelines when datasets lack automated profiling and validation.',
    proposedSolution:
      'Combines a React 18 dashboard, a Java 21 Spring Boot 3.3.5 backend, and a FastAPI AI service running Pandas, NumPy, and scikit-learn IsolationForest—persisting results in PostgreSQL via Flyway migrations V1–V4.',
    technologies: ['React 18', 'Vite 6', 'Java 21', 'Spring Boot 3.3.5', 'FastAPI', 'Pandas', 'scikit-learn', 'PostgreSQL', 'Flyway'],
    features: [
      'CSV/XLSX dataset upload with separate column profiling (/profile) and rule-based quality scoring (/analyze).',
      'ML anomaly detection using scikit-learn IsolationForest + StandardScaler inside the FastAPI AI service.',
      'Cleaning Studio with preview, export, and cleaning-run tracking plus full validation rule CRUD & toggles.',
      '5-stage pipeline view over real analysis runs, dashboard trends, and downloadable PDF (OpenPDF) & CSV reports.',
      'JWT authentication with refresh-token table and token blacklist across 10 Flyway-migrated PostgreSQL tables.',
    ],
    deployment: 'Live on Railway',
    liveUrl: 'https://datasentinelai-production.up.railway.app/',
    reportPdfUrl: './project-reports/datasentinel-ai/datasentinel_ai_inspection_summary.pdf',
    architectureNote:
      'Verified from Inspection Summary PDF: React 18 client communicates with Spring Boot 3.3.5 (Java 21 + JPA + Flyway), which orchestrates FastAPI (Pandas/scikit-learn, no direct DB access) and stores results in PostgreSQL. Note: pipeline view is a simulated 5-stage view over real analysis runs.',
    architectureFlow: [
      { label: 'React 18 Client', sub: 'Recharts • Cleaning UI', tone: 'input' },
      { label: 'Spring Boot 3.3.5', sub: 'Java 21 • JJWT • OpenPDF', tone: 'core' },
      { label: 'FastAPI AI Service', sub: 'Pandas • IsolationForest', tone: 'service' },
      { label: 'PostgreSQL DB', sub: '10 Flyway Tables', tone: 'output' },
    ],
    highlights: ['3-Service Stack', 'IsolationForest ML', 'Cleaning Studio', 'Flyway V1–V4'],
  },
  {
    id: 'enviroforge-ai',
    index: '04',
    title: 'EnviroForge AI',
    tagline: 'AI-Powered Development & Environment Management Platform',
    category: 'AI & DevOps',
    summary:
      'Multi-service platform (React 18 + Node.js API Gateway + FastAPI + Java 21 Spring Boot + Neon PostgreSQL) unifying project management, GitHub repo linking, rule-based code/test analysis, synthetic data generation, and service health monitoring.',
    description:
      'EnviroForge AI brings project management, GitHub repository integration, syntax-tree/import-based code analysis, weighted rule-based test selection & execution (pytest), synthetic data generation (Faker), and backend service health monitoring into one platform. The React 18 frontend (Vercel) talks to a Node.js/Express API Gateway (Render) that routes /api/java/* to Java 21 Spring Boot and all other /api/* traffic to Python FastAPI, sharing Neon PostgreSQL managed via SQLAlchemy and Alembic. Note: Environment Lab provisioning runs in Demo Mode on Render Free because Docker orchestration is unavailable there.',
    problemStatement:
      'Software teams often manage projects, repositories, testing, synthetic test data, and service health across separate tools—fragmenting workflows and making code-change impact harder to judge.',
    proposedSolution:
      'Centralizes projects, GitHub links (with duplicate checks), AST/import-based weighted test ranking (no LLM), isolated pytest runs, Faker synthetic data, and aggregated health checks behind a single Node.js API Gateway.',
    technologies: ['React 18', 'TypeScript', 'Vite', 'FastAPI', 'Node.js / Express', 'Java 21 / Spring Boot', 'Neon PostgreSQL', 'SQLAlchemy / Alembic', 'Faker'],
    features: [
      'Authentication with password hashing, JWT sessions, refresh-session revocation on logout, and role checks.',
      'Project CRUD (archiving on delete) and GitHub repository listing/linking with duplicate-connection checks.',
      'AST/import-based code analysis with transparent weighted rule-based test ranking (no LLM) and isolated pytest execution.',
      'Synthetic test-data generation using Faker, including boundary and invalid cases for negative testing.',
      'Aggregated health checks & analytics dashboard (Environment Lab provisioning clearly runs in Demo Mode on Render Free).',
    ],
    deployment: 'Live on Vercel + Render',
    liveUrl: 'https://enviroforge-ai-platform.vercel.app',
    reportPdfUrl: './project-reports/enviroforge-ai/enviroforge_ai_report.pdf',
    architectureNote:
      'Verified from project report PDF: React 18 SPA (Vercel) -> Node.js/Express API Gateway (Render) -> routes /api/java/* to Java 21 Spring Boot and /api/* to Python FastAPI, both sharing Neon PostgreSQL (SQLAlchemy/Alembic). Test results reported: Python 6/6, Java 2/2, Gateway 3/3, React 28/28 passed.',
    architectureFlow: [
      { label: 'React 18 SPA', sub: 'Vercel • Recharts', tone: 'input' },
      { label: 'Node.js Gateway', sub: 'Routing • Rate Limit', tone: 'core' },
      { label: 'FastAPI + Spring', sub: 'AST • Pytest • Faker', tone: 'service' },
      { label: 'Neon PostgreSQL', sub: 'SQLAlchemy / Alembic', tone: 'output' },
    ],
    highlights: ['3-Backend Gateway', 'AST Test Ranking', '6+2+3+28 Tests Pass', 'Demo-Mode Lab'],
  },
];

export const RESEARCH: ResearchItem = {
  title: 'An AI-Driven Intelligent Traffic Management System with Real-Time Accident Detection',
  conference: 'ICAISDA 2026',
  conferenceFull:
    'Second International Conference on Artificial Intelligence and Secure Data Analytics (Springer Nature / Atlantis Press)',
  authors: 'Premanand D, Rasheeqa Sabreen Z, Mohana Mahalakshmi S, Thirisha M and Sandhiya J',
  year: '2026',
  status: 'Presented • November 12–13, 2026',
  summary:
    'Co-authored conference research presented at ICAISDA – 2026, organized by the Department of Computer Science and Engineering, Puducherry Technological University, Puducherry, India (Atlantis Press / Springer Nature).',
  contributions: [
    'Surveyed AI and computer vision methods for automated road accident detection, vehicle tracking, and traffic-density analysis.',
    'Contributed to a unified framework linking real-time accident detection, emergency alert dispatch, and intelligent traffic rerouting.',
  ],
  themes: ['Computer Vision', 'Accident Detection', 'Traffic Management', 'Emergency Alerts'],
  documents: [
    {
      id: 'icaidsa-certificate',
      label: 'ICAISDA – 2026 Certificate of Appreciation',
      versionType: 'Published Proceedings',
      fileFormat: 'PDF',
      fileUrl: './research/published/icaidsa_2026_certificate.pdf',
      dateNote: 'Held Nov 12–13, 2026 • Puducherry Technological University',
      note: 'Springer Nature / Atlantis Press presentation certificate listing all 5 co-authors (awarded to co-author Rasheeqa Sabreen Z for presenting the paper).',
    },
    {
      id: 'icaidsa-survey-paper',
      label: 'Research Paper — ICAISDA 2026',
      versionType: 'Published Proceedings',
      fileFormat: 'DOCX',
      fileUrl: './research/published/icaidsa_2026_survey_paper.docx',
      dateNote: 'Survey Paper • 5 Authors',
      note: 'Full survey paper covering AI, YOLO, tracking, temporal analysis, congestion detection, and proposed intelligent traffic management framework.',
    },
  ],
  publishedPdfUrl: undefined,
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'twilight',
    role: 'Web Development Intern',
    company: 'Twilight IT Solutions Pvt. Ltd.',
    period: '23 June 2025 – 09 July 2025',
    certificateImageUrl: './certificates/other/twilight_internship.jpg',
    certificateTitle: 'Internship Completion Letter — Web Development',
    certificateIssuer: 'Twilight IT Solutions Pvt. Ltd.',
    responsibilities: [
      'Developed responsive, user-friendly web pages using AI-assisted tools to accelerate customized layout creation.',
      'Applied modern web design practices to enhance clarity, usability, and cross-device user experience.',
    ],
    technologies: ['HTML5', 'CSS3', 'Responsive Design', 'AI-Assisted Workflows'],
  },
  {
    id: 'ignite-labs',
    role: 'Software Development Team Intern (Junior Internship)',
    company: 'IgniteLabs',
    period: '03 July 2024 – 27 February 2025',
    gradeNote: 'Grade: A',
    certificateImageUrl: './certificates/other/ignitelabs_internship.jpg',
    certificateTitle: 'Certificate of Internship — Software Development Team',
    certificateIssuer: 'IgniteLabs (Startup Launchpad)',
    responsibilities: [
      'Built responsive and interactive user interfaces using HTML, CSS, and JavaScript.',
      'Collaborated as part of the Software Development Team to contribute to modern, user-friendly web applications.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'UI Development'],
  },
];

/**
 * CERTIFICATIONS & ACHIEVEMENTS
 * Clean folder structure under `public/certificates/`:
 *   - technical/
 *   - ai-technology/
 *   - french/french-a1/
 *   - french/french-a2/
 *   - other/
 */
export const CERTIFICATIONS: CertificationItem[] = [
  // Technical Certifications
  {
    id: 'kalki-python',
    title: 'Diploma in Python Programming',
    issuer: 'Sri Kalki Computers (ISO 9001:2015 Certified)',
    issuedDate: 'December 30, 2025',
    completionYear: '2025',
    durationNote: 'Oct 2025 – Dec 2025 (3 Months)',
    regNo: 'SKC2735',
    scoreNote: 'Distinction • 90.5% (181/200)',
    credentialType: 'Diploma Certificate + Statement of Marks',
    category: 'Technical Certifications',
    imageUrl: './certificates/technical/kalki_python_diploma_page1.jpg',
    pdfUrl: './certificates/technical/kalki_python_diploma.pdf',
    detailNote:
      'Theory: 96/100 • Practical: 85/100. Covers Python Fundamentals, OOPs, File Handling & Database, Advanced Python, and Project & Deployment.',
  },
  {
    id: 'kalki-java',
    title: 'Diploma in Java Programming',
    issuer: 'Sri Kalki Computers (ISO 9001:2015 Certified)',
    issuedDate: 'June 30, 2026',
    completionYear: '2026',
    durationNote: 'Apr 2026 – Jun 2026 (3 Months)',
    regNo: 'SKC3092',
    scoreNote: 'Distinction • 86.5% (173/200)',
    credentialType: 'Diploma Certificate + Statement of Marks',
    category: 'Technical Certifications',
    imageUrl: './certificates/technical/kalki_java_diploma_page1.jpg',
    pdfUrl: './certificates/technical/kalki_java_diploma.pdf',
    detailNote:
      'Theory: 88/100 • Practical: 85/100. Covers Java Basics & Control Flow, OOPs, Collections & File Handling, Multithreading & JDBC, and Project & Deployment.',
  },

  // AI & Technology Certifications
  {
    id: 'uipath-rpa',
    title: 'Automation Developer Associate Training (v2023.10)',
    issuer: 'UiPath / ICT Academy',
    issuedDate: 'April 11, 2025',
    completionYear: '2025',
    credentialType: 'Diploma of Completion',
    category: 'AI & Technology Certifications',
    imageUrl: './certificates/ai-technology/uipath.jpg',
    detailNote: 'Completed the UiPath Automation Developer Associate Training (v2023.10) program for ICT Academy.',
  },
  {
    id: 'ibm-ai',
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    issuedDate: 'November 7, 2025',
    completionYear: '2025',
    credentialType: 'Verified Digital Credential',
    category: 'AI & Technology Certifications',
    imageUrl: './certificates/ai-technology/ibm_ai.jpg',
    verifyUrl: 'https://www.credly.com/badges/f73f48df-bae2-47cb-9329-d00c7da1e4a6',
    detailNote: 'Foundational Artificial Intelligence credential issued by IBM SkillsBuild.',
  },
  {
    id: 'p2e-productivity',
    title: 'Digital Productivity with AI',
    issuer: 'Passport to Earning (P2E) Skills • UNICEF YuWaah!',
    issuedDate: 'July 24, 2025',
    completionYear: '2025',
    credentialType: 'Certificate of Completion',
    category: 'AI & Technology Certifications',
    scoreNote: 'Score: 100%',
    imageUrl: './certificates/ai-technology/digital_productivity.jpg',
    detailNote: 'Issued by Passport to Earning (P2E) Skills / Generation Unlimited (YuWaah!), UNICEF.',
  },

  // French Language Certifications
  {
    id: 'french-a1',
    title: 'French Language — A1 Level',
    issuer: 'Le Triomphe Institut Français, Pondichéry',
    issuedDate: 'June 10, 2023',
    completionYear: '2023',
    durationNote: 'Enrolled: Jan 24, 2023',
    scoreNote: 'Mention: Bien',
    credentialType: 'Attestation de Langue Française — Niveau A1',
    category: 'French Language Certifications',
    imageUrl: './certificates/french/french-a1/french_a1_le_triomphe.jpg',
    detailNote:
      'ISO 9001:2015 certified attestation issued by Le Triomphe Institut Français, Pondichéry for completing Niveau A1.',
  },
  {
    id: 'french-a2',
    title: 'French Language — A2 Level',
    issuer: 'Le Triomphe Institut Français, Pondichéry',
    issuedDate: 'May 10, 2024',
    completionYear: '2024',
    durationNote: 'Enrolled: Jan 17, 2024',
    scoreNote: 'Mention: Bien',
    credentialType: 'Attestation de Langue Française — Niveau A2',
    category: 'French Language Certifications',
    imageUrl: './certificates/french/french-a2/french_a2_le_triomphe.jpg',
    detailNote:
      'ISO 9001:2015 certified attestation issued by Le Triomphe Institut Français, Pondichéry for completing Niveau A2.',
  },
];
