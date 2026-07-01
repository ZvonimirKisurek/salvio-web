import { useCallback, useEffect, useState } from "react";
import { listSources, runScrape, syncSources } from "../../lib/api";
import { formatDate, formatNumber } from "../../lib/format";
import { useI18n } from "../../lib/i18n";
import type { ScrapeSource } from "../../lib/types";

const COUNTRIES = ["", "DE", "AT", "CH", "DACH"] as const;

/**
 * Admin view of the 150-source DACH registry: filter, status chips,
 * "sync registry" and "run scrape now".
 */
export function Sources() {
  const { t } = useI18n();
  const [rows, setRows] = useState<ScrapeSource[] | null>(null);
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [enabledOnly, setEnabledOnly] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    listSources({
      country: country || undefined,
      category: category || undefined,
      enabled: enabledOnly ? true : undefined,
    })
      .then((r) => {
        setRows(r);
        setError(null);
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, [country, category, enabledOnly]);

  useEffect(load, [load]);

  const categories = Array.from(
    new Set((rows ?? []).map((r) => r.category)),
  ).sort();

  async function onSync() {
    setBusy(true);
    setNotice(null);
    try {
      const res = await syncSources();
      setNotice(`Registry synced: ${JSON.stringify(res)}`);
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  async function onRun() {
    setBusy(true);
    setNotice(null);
    try {
      const res = await runScrape({
        country: country || undefined,
        limit: 10,
      });
      setNotice(`Scrape queued (task ${res.task_id}).`);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="flex between flex-wrap mb-24">
        <h2 className="mb-0">
          {t.app.navSources}
          {rows && <span className="muted"> · {rows.length}</span>}
        </h2>
        <span className="flex" style={{ gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={busy}
            onClick={onSync}
          >
            Sync registry
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={busy}
            onClick={onRun}
          >
            Run scrape now
          </button>
        </span>
      </div>

      <div className="flex flex-wrap mb-16" style={{ gap: 12 }}>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          style={{ maxWidth: 140 }}
          aria-label="Country"
        >
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c || "All countries"}
            </option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ maxWidth: 200 }}
          aria-label="Category"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <label className="small flex" style={{ gap: 8 }}>
          <input
            type="checkbox"
            checked={enabledOnly}
            onChange={(e) => setEnabledOnly(e.target.checked)}
          />
          enabled only
        </label>
      </div>

      {notice && (
        <p className="small" style={{ color: "var(--ok)" }}>
          {notice}
        </p>
      )}
      {error && (
        <p className="small" style={{ color: "var(--bad)" }}>
          {error}
        </p>
      )}
      {rows === null && !error && <p className="muted">{t.common.loading}</p>}

      {rows && (
        <table className="table">
          <thead>
            <tr>
              <th>Source</th>
              <th>Country</th>
              <th>Category</th>
              <th>Kind</th>
              <th>Enabled</th>
              <th>Last scraped</th>
              <th>Status</th>
              <th>Companies</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id}>
                <td>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                  {s.requires_auth && (
                    <span className="chip" style={{ marginLeft: 8 }}>
                      auth
                    </span>
                  )}
                </td>
                <td>{s.country}</td>
                <td>{s.category}</td>
                <td className="muted">{s.kind}</td>
                <td>
                  <span className={`chip ${s.enabled ? "chip-ok" : ""}`}>
                    {s.enabled ? "on" : "off"}
                  </span>
                </td>
                <td className="muted">{formatDate(s.last_scraped_at)}</td>
                <td>
                  {s.last_status ? (
                    <span
                      className={`chip ${
                        s.last_status === "ok" ? "chip-ok" : "chip-bad"
                      }`}
                    >
                      {s.last_status}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td>{formatNumber(s.companies_found)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
