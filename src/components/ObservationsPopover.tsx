import { useEffect, useRef, useState } from "react";
import { listObservations } from "../lib/api";
import { formatDate } from "../lib/format";
import { useI18n } from "../lib/i18n";
import type { FieldObservation } from "../lib/types";

/**
 * "Why do we believe this?" — audit trail popover for a company field.
 * Lists each observation's value + source (user_upload, user_api,
 * scraper:zefix, …), fetched lazily on first open.
 */
export function ObservationsPopover({
  companyId,
  field,
}: {
  companyId: string; // human-readable key (company_id), not the UUID
  field: string;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<FieldObservation[] | null>(null);
  const [error, setError] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open || rows !== null) return;
    let cancelled = false;
    listObservations(companyId, field)
      .then((r) => {
        if (!cancelled) setRows(r);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, rows, companyId, field]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  return (
    <span className="popover-anchor" ref={ref}>
      <button
        type="button"
        className="validated-badge"
        style={{ background: "var(--surface-subtle)", color: "var(--muted)", cursor: "pointer" }}
        title={t.companyCard.whyTitle}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        ?
      </button>
      {open && (
        <span className="popover" role="dialog">
          <strong style={{ color: "var(--ink)", display: "block", marginBottom: 8 }}>
            {t.companyCard.whyTitle}
          </strong>
          {error && <span className="small muted">{t.common.error}</span>}
          {!error && rows === null && (
            <span className="small muted">{t.common.loading}</span>
          )}
          {rows !== null && rows.length === 0 && (
            <span className="small muted">{t.companyCard.noObservations}</span>
          )}
          {rows !== null && rows.length > 0 && (
            <table className="table">
              <tbody>
                {rows.map((o) => (
                  <tr key={o.id}>
                    <td style={{ color: "var(--ink)", fontWeight: 500 }}>
                      {o.value}
                    </td>
                    <td className="muted">{o.source ?? "—"}</td>
                    <td className="muted">{formatDate(o.observed_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </span>
      )}
    </span>
  );
}
