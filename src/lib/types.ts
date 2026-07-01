/**
 * Typed mirror of the salvo-backend contract (app/domain/models.py).
 * Full machine-readable contract: GET /openapi.json on the API.
 */

// --- Knowledge base ---------------------------------------------------------

export type SocialNetwork =
  | "linkedin"
  | "xing"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "youtube"
  | "kununu";

export interface ValidatedField {
  value: string;
  contributors: number;
  validated_at: string;
}

export interface KnowledgeCompany {
  id: string;
  company_id: string; // human-readable key, e.g. "ACME-GMBH-DE"
  name: string;
  hq_location: string | null;
  country: string | null; // "DE" | "AT" | "CH" | ...
  industry: string | null;
  target_markets: string[];
  business_types: string[];
  product_price_min: number | null;
  product_price_max: number | null;
  revenue_eur: number | null;
  expenses_eur: number | null;
  employee_count: number | null;
  website_url: string | null;
  social_links: Partial<Record<SocialNetwork, string>>;
  validated_fields: Record<string, ValidatedField>;
  data_grade: number; // 0..1 completeness+validation grade
  relevance_prior: number; // -1..1 learned from feedback
  keywords: string[];
  source: string | null;
  source_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeEmployee {
  id: string;
  knowledge_company_id: string;
  full_name: string;
  role: string | null;
  location: string | null;
  business_email: string | null;
  personal_email: string | null;
  phone: string | null;
  linkedin_url: string | null;
  social_profiles: Record<string, string>;
  personal_preferences: Record<string, unknown>;
  source: string | null;
  created_at: string;
  updated_at: string;
}

export interface FieldObservation {
  id: string;
  knowledge_company_id: string;
  field: string;
  value: string;
  org_id: string | null;
  source: string | null; // "user_upload" | "user_api" | "scraper:zefix" | ...
  observed_at: string;
}

export interface ScrapeSource {
  id: string;
  name: string;
  url: string;
  country: "DE" | "AT" | "CH" | "DACH";
  category: string;
  kind: string;
  requires_auth: boolean;
  enabled: boolean;
  notes: string | null;
  last_scraped_at: string | null;
  last_status: string | null;
  companies_found: number;
}

export interface ExcelUploadResult {
  companies_created: number;
  companies_updated: number;
  employees_created: number;
  employees_updated: number;
  errors: string[];
  total_rows: number;
}

// --- Jobs -------------------------------------------------------------------

export type JobStage =
  | "ingest"
  | "profile"
  | "discover"
  | "score"
  | "contact"
  | "done";

export type JobStatus =
  | "queued"
  | "running"
  | "awaiting_input"
  | "completed"
  | "failed";

export interface DiscoveryJob {
  id: string;
  org_id: string;
  stage: JobStage;
  status: JobStatus;
  country: string | null;
  params: Record<string, unknown>;
  idempotency_key: string;
  error: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateJobRequest {
  country: string;
  business_profile_id?: string | null;
  existing_client_domains?: string[];
  max_companies?: number;
  material_doc_ids?: string[];
}

export interface Question {
  id: string;
  text: string;
  rationale: string;
}

export interface QuestionSet {
  job_id: string;
  questions: Question[];
  completeness_before: number;
  reason: string;
}

export interface Company {
  id: string;
  name: string;
  domain: string | null;
  country: string;
  industry: string | null;
  employee_band: string | null;
  revenue_band: string | null;
  provider: string | null;
  provider_company_id: string | null;
  source_ids: string[];
  fetched_at: string;
}

export interface Affordability {
  score: number; // 0..1
  signal: string | null;
  label: string | null;
  source_ids: string[];
}

export interface CompanyFit {
  id: string;
  job_id: string;
  company_id: string;
  company_name: string | null;
  company_domain: string | null;
  fit_score: number; // 0..1
  affordability: Affordability;
  reasons: string[];
  confidence: number;
  source_ids: string[];
}

export interface JobResults {
  job: DiscoveryJob;
  question_set: QuestionSet | null;
  companies: Company[];
  shortlist: CompanyFit[];
  dossiers: unknown[];
}

export interface JobProgressEvent {
  job_id: string;
  stage?: JobStage;
  status?: JobStatus;
  pct?: number; // 0..1
  message?: string;
  ts?: string;
  snapshot?: boolean;
  error?: string;
}

// --- Feedback (the learning loop) --------------------------------------------

export interface SearchFeedbackIn {
  rating: 1 | 2 | 3 | 4 | 5;
  comment?: string;
  company_ratings?: Record<string, number>; // knowledge_company_id -> 1..5
}

export interface SearchFeedback extends SearchFeedbackIn {
  id: string;
  org_id: string;
  job_id: string;
  company_ratings: Record<string, number>;
  created_at: string;
  updated_at: string;
}

// --- Credits ------------------------------------------------------------------

export interface Wallet {
  org_id: string;
  balance: number;
  held: number;
}
