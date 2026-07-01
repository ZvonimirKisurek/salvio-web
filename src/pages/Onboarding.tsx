import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { track } from "../lib/analytics";
import { getWallet, uploadLeadList } from "../lib/api";
import { useI18n } from "../lib/i18n";
import {
  getEmail,
  getOrgId,
  setEmail as saveEmail,
  setOrgId as saveOrgId,
} from "../lib/session";
import { useJobRunner } from "../lib/useJobRunner";
import { SearchResults } from "./app/Search";

const OFFER_KEY = "salvo.offer";

/**
 * Clean onboarding (CRO spec §2.5): one question per screen, progress bar,
 * everything skippable except the account step. Ends in an auto-run first
 * discovery for Germany with live progress, then results + rating prompt —
 * the learning loop closes on day one.
 */
export function Onboarding() {
  const { t } = useI18n();
  const o = t.onboarding;
  const [step, setStep] = useState(0);

  // Step 1 state
  const [email, setEmail] = useState(getEmail());
  const [orgId, setOrgId] = useState(getOrgId());
  const [credits, setCredits] = useState<number | null>(null);
  const [accountError, setAccountError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  // Step 2 state
  const [offer, setOffer] = useState(
    () => localStorage.getItem(OFFER_KEY) ?? "",
  );

  // Step 3 state
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);
  const [uploadBusy, setUploadBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Step 4/5 state
  const { state: run, start } = useJobRunner();
  const startedRef = useRef(false);

  async function submitAccount() {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk || !orgId.trim()) {
      setAccountError(o.step1Error);
      return;
    }
    setChecking(true);
    setAccountError(null);
    saveEmail(email);
    saveOrgId(orgId);
    try {
      const wallet = await getWallet(); // validates the org id against the API
      setCredits(wallet.balance);
      track("signup", { org_id: orgId });
      setStep(1);
    } catch {
      setAccountError(o.orgInvalid);
    } finally {
      setChecking(false);
    }
  }

  function submitOffer() {
    localStorage.setItem(OFFER_KEY, offer);
    setStep(2);
  }

  async function handleFile(file: File) {
    setUploadBusy(true);
    try {
      const res = await uploadLeadList(file);
      setUploadMsg(
        o.step3Uploaded(
          res.companies_created + res.companies_updated,
          res.employees_created + res.employees_updated,
        ),
      );
      track("upload_completed", { rows: res.total_rows });
    } catch (e) {
      setUploadMsg(e instanceof Error ? e.message : String(e));
    } finally {
      setUploadBusy(false);
    }
  }

  // Step 4: auto-run the first discovery for Germany.
  useEffect(() => {
    if (step === 3 && !startedRef.current) {
      startedRef.current = true;
      void start({ country: "DE", max_companies: 25 });
    }
  }, [step, start]);

  // Advance to results as soon as the run lands.
  useEffect(() => {
    if (step === 3 && run.results) setStep(4);
  }, [step, run.results]);

  return (
    <section className="section" style={{ minHeight: "70vh" }}>
      <div
        className="container"
        style={{ maxWidth: step === 4 ? 900 : 560 }}
      >
        <div className="steps-bar">
          {o.steps.map((label, i) => (
            <span
              key={label}
              className={`step${i < step ? " done" : ""}${
                i === step ? " current" : ""
              }`}
            >
              <span className="bar" />
              {label}
            </span>
          ))}
        </div>

        {step === 0 && (
          <div className="card card-shadow">
            <h2>{o.step1Title}</h2>
            <p className="muted">{o.step1Sub}</p>
            <div className="field">
              <label htmlFor="ob-email">{o.emailLabel}</label>
              <input
                id="ob-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(accountError)}
              />
            </div>
            <div className="field">
              <label htmlFor="ob-org">{o.orgLabel}</label>
              <input
                id="ob-org"
                type="text"
                value={orgId}
                onChange={(e) => setOrgId(e.target.value)}
                aria-invalid={Boolean(accountError)}
              />
              <p className="help">{o.orgHelp}</p>
            </div>
            {accountError && (
              <p className="small mb-16" style={{ color: "var(--bad)" }}>
                {accountError}
              </p>
            )}
            <button
              type="button"
              className="btn btn-primary"
              disabled={checking}
              onClick={submitAccount}
            >
              {o.step1Cta}
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="card card-shadow">
            <h2>{o.step2Title}</h2>
            <p className="muted">{o.step2Sub}</p>
            {credits !== null && (
              <p className="small" style={{ color: "var(--ok)" }}>
                ✓ {o.creditsNote(credits)}
              </p>
            )}
            <div className="field">
              <textarea
                rows={3}
                value={offer}
                placeholder={o.step2Placeholder}
                onChange={(e) => setOffer(e.target.value)}
                aria-label={o.step2Title}
              />
            </div>
            <div className="flex between">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setStep(2)}
              >
                {o.skip}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={submitOffer}
              >
                {o.next}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card card-shadow">
            <h2>{o.step3Title}</h2>
            <p className="muted">{o.step3Sub}</p>
            <div
              className="dropzone mb-16"
              role="button"
              tabIndex={0}
              onClick={() => fileRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter") fileRef.current?.click();
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const f = e.dataTransfer.files[0];
                if (f) void handleFile(f);
              }}
            >
              {uploadBusy ? t.common.loading : o.step3Drop}
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleFile(f);
                  e.target.value = "";
                }}
              />
            </div>
            {uploadMsg && (
              <p className="small" style={{ color: "var(--ok)" }}>
                {uploadMsg}
              </p>
            )}
            <div className="flex between">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setStep(3)}
              >
                {o.skip}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setStep(3)}
              >
                {o.next}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="card card-shadow">
            <h2>{o.step4Title}</h2>
            <p className="muted">{o.step4Sub}</p>
            <p className="small muted mb-8">
              {o.step4Country}: Deutschland (DE)
              {run.stage && ` · ${run.stage}`}
              {run.status && ` · ${run.status}`}
            </p>
            <div className="progress-bar mb-16">
              <span
                className="fill"
                style={{ width: `${Math.max(run.pct * 100, 4)}%` }}
              />
            </div>
            {run.message && <p className="small muted">{run.message}</p>}
            {run.error && (
              <>
                <p className="small" style={{ color: "var(--bad)" }}>
                  {run.error}
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    void start({ country: "DE", max_companies: 25 });
                  }}
                >
                  {o.step4Start}
                </button>
              </>
            )}
          </div>
        )}

        {step === 4 && run.results && run.jobId && (
          <div>
            <h2>{o.step5Title}</h2>
            <p className="muted mb-24">{o.step5Sub}</p>
            <SearchResults jobId={run.jobId} results={run.results} />
            <div className="center mt-32">
              <Link to="/app/search" className="btn btn-primary">
                {o.toApp}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
