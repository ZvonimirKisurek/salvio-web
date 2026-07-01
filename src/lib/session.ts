/**
 * Client-side session until real auth (Clerk/Auth0) lands on the backend.
 * The backend authenticates calls with the X-Org-Id header; the org must
 * already exist (seeded via scripts/seed.py on the backend).
 */

const ORG_KEY = "salvo.orgId";
const EMAIL_KEY = "salvo.email";
const FIRST_SEARCH_KEY = "salvo.firstSearchDone";

export function getOrgId(): string {
  return (
    localStorage.getItem(ORG_KEY) ||
    (import.meta.env.VITE_ORG_ID as string | undefined) ||
    ""
  );
}

export function setOrgId(orgId: string): void {
  localStorage.setItem(ORG_KEY, orgId.trim());
}

export function getEmail(): string {
  return localStorage.getItem(EMAIL_KEY) || "";
}

export function setEmail(email: string): void {
  localStorage.setItem(EMAIL_KEY, email.trim());
}

export function hasCompletedFirstSearch(): boolean {
  return localStorage.getItem(FIRST_SEARCH_KEY) === "1";
}

export function markFirstSearchCompleted(): void {
  localStorage.setItem(FIRST_SEARCH_KEY, "1");
}
