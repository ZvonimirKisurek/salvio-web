import { useCallback, useEffect, useRef, useState } from "react";
import { CompanyCard } from "../../components/CompanyCard";
import { RatingPrompt } from "../../components/RatingPrompt";
import { getCompany, getFeedback, submitFeedback } from "../../lib/api";
import { useI18n } from "../../lib/i18n";
import type { JobResults, KnowledgeCompany } from "../../lib/types";
import { useJobRunner } from "../../lib/useJobRunner";

/**
 * Run a discovery search, follow it live, and rate the results.
 * Knowledge-backed results (provider === "knowledge") are resolved to full
 * knowledge companies so cards show validated badges, data grade, socials —
 * and so thumbs can feed company_ratings (keyed by knowledge UUID).
 */
export function Search() {
  const { t } = useI18n();
  const { state, start, reset } = useJobRunner();
  const [country, setCountry] = useState("DE");
  const [maxCompanies, setMaxCompanies] = useState(50);

  if (state.results) {
    return (
      <SearchResults
        jobId={state.jobId!}
        results={state.results}
        onNewSearch={reset}
      />
    );
  }

  return (
    <div style={{ maxWidth: 560 }}>
      <h2>{t.app.navSearch}</h2>
      {!state.running && (
        <div className="card">
          <div className="field">
            <label htmlFor="search-country">{t.onboarding.step4Country}</label>
            <select
              id="search-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              style={{ maxWidth: 200 }}
            >
              <option value="DE">Deutschland (DE)</option>
              <option value="AT">Österreich (AT)</option>
              <option value="CH">Schweiz (CH)</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="search-max">Companies</label>
            <input
              id="search-max"
              type="number"
              min={1}
              max={200}
              value={maxCompanies}
              onChange={(e) =>
                setMaxCompanies(
                  Math.max(1, Math.min(200, Number(e.target.value) || 1)),
                )
              }
              style={{ maxWidth: 200 }}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => start({ country, max_companies: maxCompanies })}
          >
            {t.onboarding.step4Start}
          </button>
          {state.error && (
            <p className="small mt-16 mb-0" style={{ color: "var(--bad)" }}>
              {state.error}
            </p>
          )}
        </div>
      )}
      {state.running && (
        <div className="card">
          <p className="small muted mb-8">
            {state.stage ?? "…"} · {state.status ?? "…"}
          </p>
          <div className="progress-bar mb-16">
            <span className="fill" style={{ width: `${state.pct * 100}%` }} />
          </div>
          <p className="small muted mb-0">{state.message || "…"}</p>
        </div>
      )}
    </div>
  );
}

export function SearchResults({
  jobId,
  results,
  onNewSearch,
}: {
  jobId: string;
  results: JobResults;
  onNewSearch?: () => void;
}) {
  const { t } = useI18n();
  const [knowledge, setKnowledge] = useState<Record<string, KnowledgeCompany>>(
    {},
  );
  const [thumbs, setThumbs] = useState<Record<string, number>>({});
  const submittedRef = useRef<{ rating: number; comment?: string } | null>(
    null,
  );

  // Resolve knowledge-backed results to full knowledge companies.
  useEffect(() => {
    const keys = Array.from(
      new Set(
        results.companies
          .filter((c) => c.provider === "knowledge" && c.provider_company_id)
          .map((c) => c.provider_company_id as string),
      ),
    );
    let cancelled = false;
    Promise.allSettled(keys.map((k) => getCompany(k))).then((settled) => {
      if (cancelled) return;
      const map: Record<string, KnowledgeCompany> = {};
      settled.forEach((r, i) => {
        if (r.status === "fulfilled") map[keys[i]] = r.value;
      });
      setKnowledge(map);
    });
    return () => {
      cancelled = true;
    };
  }, [results]);

  // Remember any already-submitted rating so thumb clicks can re-POST.
  useEffect(() => {
    getFeedback(jobId)
      .then((fb) => {
        if (fb) {
          submittedRef.current = {
            rating: fb.rating,
            comment: fb.comment ?? undefined,
          };
          setThumbs(fb.company_ratings ?? {});
        }
      })
      .catch(() => {});
  }, [jobId]);

  const onThumb = useCallback(
    (knowledgeCompanyId: string, rating: number) => {
      setThumbs((prev) => {
        const next = { ...prev };
        if (next[knowledgeCompanyId] === rating) {
          delete next[knowledgeCompanyId]; // click again to clear
        } else {
          next[knowledgeCompanyId] = rating;
        }
        // If an overall rating exists, thumbs re-POST immediately
        // (one feedback row per job; POST updates it).
        const sub = submittedRef.current;
        if (sub) {
          void submitFeedback(jobId, {
            rating: sub.rating as 1 | 2 | 3 | 4 | 5,
            comment: sub.comment,
            company_ratings: next,
          }).catch(() => {});
        }
        return next;
      });
    },
    [jobId],
  );

  const shortlistByDomain = new Map(
    results.shortlist.map((f) => [f.company_id, f]),
  );

  return (
    <div>
      <div className="flex between flex-wrap mb-24">
        <h2 className="mb-0">
          {t.app.navSearch} · {results.companies.length}{" "}
          {t.app.navCompanies.toLowerCase()}
        </h2>
        {onNewSearch && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onNewSearch}
          >
            + {t.app.navSearch}
          </button>
        )}
      </div>

      <div className="mb-24">
        <RatingPrompt jobId={jobId} companyRatings={thumbs} />
      </div>

      {results.shortlist.length > 0 && (
        <div className="mb-24">
          <h3>Shortlist</h3>
          <table className="table">
            <thead>
              <tr>
                <th>{t.app.navCompanies}</th>
                <th>Fit</th>
                <th>Affordability</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              {results.shortlist.map((f) => (
                <tr key={f.id}>
                  <td style={{ color: "var(--ink)", fontWeight: 600 }}>
                    {f.company_name ?? f.company_id}
                    {f.company_domain && (
                      <span className="small muted"> · {f.company_domain}</span>
                    )}
                  </td>
                  <td>{Math.round(f.fit_score * 100)}%</td>
                  <td>
                    <span
                      className={`chip ${
                        f.affordability.score >= 0.5 ? "chip-ok" : "chip-bad"
                      }`}
                    >
                      {f.affordability.label ??
                        Math.round(f.affordability.score * 100)}
                    </span>
                  </td>
                  <td className="small muted">{f.reasons.join("; ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ display: "grid", gap: 16 }}>
        {results.companies.map((c) => {
          const kc = c.provider_company_id
            ? knowledge[c.provider_company_id]
            : undefined;
          if (kc) {
            return (
              <CompanyCard
                key={c.id}
                company={kc}
                thumb={thumbs[kc.id]}
                onThumb={onThumb}
              />
            );
          }
          const fit = shortlistByDomain.get(c.id);
          return (
            <div className="card" key={c.id}>
              <div className="flex between flex-wrap">
                <div>
                  <h4 className="mb-0">{c.name}</h4>
                  <span className="small muted">
                    {[c.industry, c.country, c.domain]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </div>
                {fit && <span className="chip">{Math.round(fit.fit_score * 100)}% fit</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
