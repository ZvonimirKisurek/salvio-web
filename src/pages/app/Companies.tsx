import { useEffect, useState } from "react";
import { CompanyCard } from "../../components/CompanyCard";
import { listCompanies } from "../../lib/api";
import { useI18n } from "../../lib/i18n";
import type { KnowledgeCompany } from "../../lib/types";

/** Browse the shared knowledge base with validated badges + data grades. */
export function Companies() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<KnowledgeCompany[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handle = setTimeout(() => {
      listCompanies({ q: q || undefined, limit: 50 })
        .then((r) => {
          setRows(r);
          setError(null);
        })
        .catch((e) => setError(e instanceof Error ? e.message : String(e)));
    }, 300);
    return () => clearTimeout(handle);
  }, [q]);

  return (
    <div>
      <h2>{t.app.navCompanies}</h2>
      <div className="field" style={{ maxWidth: 400 }}>
        <input
          type="text"
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search companies"
        />
      </div>
      {error && (
        <p className="small" style={{ color: "var(--bad)" }}>
          {error}
        </p>
      )}
      {!error && rows === null && <p className="muted">{t.common.loading}</p>}
      {rows !== null && rows.length === 0 && (
        <p className="muted">0 {t.app.navCompanies.toLowerCase()}</p>
      )}
      <div style={{ display: "grid", gap: 16 }}>
        {rows?.map((c) => <CompanyCard key={c.id} company={c} />)}
      </div>
    </div>
  );
}
