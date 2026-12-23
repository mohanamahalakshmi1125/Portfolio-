export interface NavItem {
  id: string;
  label: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  location?: string;
  details: string[];
  current?: boolean;
}

export type SkillLevel = 'Hands-on' | 'Foundational' | 'Tool';

export interface SkillItem {
  name: string;
  iconKey: string;
  level: SkillLevel;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ArchitectureNode {
  label: string;
  sub: string;
  tone: 'input' | 'core' | 'service' | 'output';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: 'AI & Security' | 'AI & HCI' | 'AI & Data' | 'AI & DevOps';
  summary: string;
  description: string;
  problemStatement?: string;
  proposedSolution?: string;
  technologies: string[];
  features: string[];
  deployment?: string;
  liveUrl?: string;
  /** Add PDF under public/project-reports/<id>/ (e.g. './project-reports/codeshield-ai/report.pdf') */
  reportPdfUrl?: string;
  architectureNote: string;
  architectureFlow: ArchitectureNode[];
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  gradeNote?: string;
  certificateImageUrl?: string;
  certificateTitle?: string;
  certificateIssuer?: string;
  responsibilities: string[];
  technologies: string[];
}

export type CertificateCategory =
  | 'Technical Certifications'
  | 'AI & Technology Certifications'
  | 'French Language Certifications'
  | 'Other Professional Certifications';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate?: string;
  completionYear?: string;
  credentialType: string;
  category: CertificateCategory;
  /** Preview image displayed inside the modal lightbox (JPG/PNG/WebP) */
  imageUrl?: string;
  /** Optional full document PDF (for multi-page certificates & marksheets) */
  pdfUrl?: string;
  /** Optional external verification URL (only when genuinely verified) */
  verifyUrl?: string;
  detailNote?: string;
  scoreNote?: string;
  regNo?: string;
  durationNote?: string;
}

export interface ResearchDocument {
  id: string;
  label: string;
  versionType: 'Submitted Manuscript' | 'Phase-I Project Report' | 'Published Proceedings';
  fileFormat: 'PDF' | 'DOCX';
  fileUrl: string;
  dateNote?: string;
  note: string;
}

export interface ResearchItem {
  title: string;
  conference: string;
  conferenceFull: string;
  authors: string;
  paperId?: string;
  year: string;
  status: string;
  summary: string;
  contributions: string[];
  themes: string[];
  documents: ResearchDocument[];
  /** Drop final published PDF into public/research/published/ and set this path */
  publishedPdfUrl?: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email' | 'portfolio';
  label: string;
  handle: string;
  href: string;
}
