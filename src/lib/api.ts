/**
 * Typed client for salvo-backend. All endpoints require the X-Org-Id header
 * (dev auth) except the WebSocket stream. Base URL via VITE_API_BASE_URL.
 */
import { getOrgId } from "./session";
import type {
  CreateJobRequest,
  DiscoveryJob,
  ExcelUploadResult,
  FieldObservation,
  JobResults,
  KnowledgeCompany,
  KnowledgeEmployee,
  ScrapeSource,
  SearchFeedback,
  SearchFeedbackIn,
  Wallet,
} from "./types";

export const API_BASE: string =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
  "http://localhost:8000";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("X-Org-Id", getOrgId());
  if (init.body && typeof init.body === "string") {
    headers.set("Content-Type", "application/json");
  }
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const data = await res.json();
      if (typeof data?.detail === "string") detail = data.detail;
    } catch {
      /* non-JSON error body */
    }
    throw new ApiError(res.status, detail);
  }
  return (await res.json()) as T;
}

// --- Jobs ---

export function createJob(body: CreateJobRequest): Promise<DiscoveryJob> {
  return request("/v1/jobs", { method: "POST", body: JSON.stringify(body) });
}

export function getJob(jobId: string): Promise<DiscoveryJob> {
  return request(`/v1/jobs/${jobId}`);
}

export function getJobResults(jobId: string): Promise<JobResults> {
  return request(`/v1/jobs/${jobId}/results`);
}

export function submitAnswers(
  jobId: string,
  answers: Array<{ question_id: string; text: string }>,
): Promise<DiscoveryJob> {
  return request(`/v1/jobs/${jobId}/answers`, {
    method: "POST",
    body: JSON.stringify({ answers }),
  });
}

export function selectCompanies(
  jobId: string,
  companyIds: string[],
): Promise<DiscoveryJob> {
  return request(`/v1/jobs/${jobId}/select-companies`, {
    method: "POST",
    body: JSON.stringify({ company_ids: companyIds }),
  });
}

/** ws(s):// URL for the live progress stream of a job. */
export function jobStreamUrl(jobId: string): string {
  const ws = API_BASE.replace(/^http/, "ws");
  return `${ws}/v1/jobs/${jobId}/stream`;
}

// --- Feedback (one rating per org+job; POSTing again updates it) ---

export function submitFeedback(
  jobId: string,
  body: SearchFeedbackIn,
): Promise<SearchFeedback> {
  return request(`/v1/jobs/${jobId}/feedback`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getFeedback(
  jobId: string,
): Promise<SearchFeedback | null> {
  try {
    return await request<SearchFeedback>(`/v1/jobs/${jobId}/feedback`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

// --- Knowledge base ---

export function listCompanies(params: {
  q?: string;
  market?: string;
  business_type?: string;
  min_price?: number;
  max_price?: number;
  limit?: number;
  offset?: number;
}): Promise<KnowledgeCompany[]> {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") qs.set(k, String(v));
  }
  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  return request(`/v1/knowledge/companies${suffix}`);
}

export function getCompany(companyId: string): Promise<KnowledgeCompany> {
  return request(`/v1/knowledge/companies/${encodeURIComponent(companyId)}`);
}

export function listEmployees(
  companyId: string,
): Promise<KnowledgeEmployee[]> {
  return request(
    `/v1/knowledge/companies/${encodeURIComponent(companyId)}/employees`,
  );
}

export function listObservations(
  companyId: string,
  field?: string,
): Promise<FieldObservation[]> {
  const qs = field ? `?field=${encodeURIComponent(field)}` : "";
  return request(
    `/v1/knowledge/companies/${encodeURIComponent(companyId)}/observations${qs}`,
  );
}

export function uploadLeadList(file: File): Promise<ExcelUploadResult> {
  const form = new FormData();
  form.append("file", file);
  return request("/v1/knowledge/upload", { method: "POST", body: form });
}

// --- Source registry + scrape pipeline ---

export function listSources(params: {
  country?: string;
  category?: string;
  enabled?: boolean;
}): Promise<ScrapeSource[]> {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") qs.set(k, String(v));
  }
  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  return request(`/v1/knowledge/sources${suffix}`);
}

export function syncSources(): Promise<Record<string, number>> {
  return request("/v1/knowledge/sources/sync", { method: "POST" });
}

export function runScrape(params: {
  country?: string;
  limit?: number;
}): Promise<{ status: string; task_id: string }> {
  const qs = new URLSearchParams();
  if (params.country) qs.set("country", params.country);
  if (params.limit) qs.set("limit", String(params.limit));
  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  return request(`/v1/knowledge/scrape/run${suffix}`, { method: "POST" });
}

// --- Credits ---

export function getWallet(): Promise<Wallet> {
  return request("/v1/credits");
}
