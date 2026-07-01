import { useRef, useState } from "react";
import { track } from "../../lib/analytics";
import { uploadLeadList } from "../../lib/api";
import { useI18n } from "../../lib/i18n";
import type { ExcelUploadResult } from "../../lib/types";

/* CSV template with the full set of columns the parser maps, German
   synonyms included (backend excel_parser.COMPANY_FIELD_MAP). */
const TEMPLATE_HEADER =
  "company_id,name,land,branche,umsatz,kosten,mitarbeiter,webseite," +
  "hq_location,target_markets,business_types,product_price_min," +
  "product_price_max,keywords,ansprechpartner,position,email,telefon,linkedin";
const TEMPLATE_ROW =
  'ACME-GMBH-DE,ACME GmbH,DE,Maschinenbau,12400000,9800000,87,' +
  'https://acme.example,Stuttgart,"DACH,EU",B2B,10000,50000,' +
  '"automatisierung,cnc",Max Mustermann,Geschäftsführer,' +
  "max.mustermann@acme.example,+49 711 123456," +
  "https://www.linkedin.com/in/max-mustermann";

const COLUMN_HELP: Array<[string, string]> = [
  ["name / firma / unternehmen", "Company name (required)"],
  ["country / land", "DE, AT, CH, …"],
  ["industry / branche / sector", "Industry"],
  ["revenue / umsatz / revenue_eur", "Annual revenue in EUR"],
  ["expenses / kosten / ausgaben", "Annual expenses in EUR"],
  ["employee_count / mitarbeiter / headcount", "Employees"],
  ["website / webseite / homepage / url", "Company website"],
  ["ansprechpartner / contact_name / kontakt", "Contact person"],
  ["position / role / funktion / title", "Contact role"],
  ["email / geschaeftsemail", "Contact business e-mail"],
  ["telefon / phone", "Contact phone"],
  ["linkedin / linkedin_url", "Contact LinkedIn profile"],
];

export function Upload() {
  const { t } = useI18n();
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ExcelUploadResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const res = await uploadLeadList(file);
      setResult(res);
      track("upload_completed", {
        companies: res.companies_created + res.companies_updated,
        rows: res.total_rows,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  function downloadTemplate() {
    const blob = new Blob([`${TEMPLATE_HEADER}\n${TEMPLATE_ROW}\n`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "salvo-lead-list-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ maxWidth: 720 }}>
      <h2>{t.app.navUpload}</h2>
      <p className="muted">{t.onboarding.step3Sub}</p>

      <div
        className={`dropzone mb-16${drag ? " drag" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const file = e.dataTransfer.files[0];
          if (file) void handleFile(file);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") inputRef.current?.click();
        }}
      >
        {busy ? t.common.loading : t.onboarding.step3Drop}
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleFile(file);
            e.target.value = "";
          }}
        />
      </div>

      <button
        type="button"
        className="btn btn-secondary btn-sm mb-24"
        onClick={downloadTemplate}
      >
        ↓ CSV template
      </button>

      {result && (
        <div
          className="card mb-24"
          style={{ background: "var(--ok-soft)", borderColor: "transparent" }}
        >
          <p className="mb-0" style={{ color: "var(--ok)" }}>
            {t.onboarding.step3Uploaded(
              result.companies_created + result.companies_updated,
              result.employees_created + result.employees_updated,
            )}
          </p>
          {result.errors.length > 0 && (
            <ul className="small mt-8" style={{ paddingLeft: 20, margin: 0 }}>
              {result.errors.slice(0, 5).map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      {error && (
        <p className="small" style={{ color: "var(--bad)" }}>
          {error}
        </p>
      )}

      <h4>Accepted columns</h4>
      <table className="table">
        <tbody>
          {COLUMN_HELP.map(([cols, desc]) => (
            <tr key={cols}>
              <td style={{ fontFamily: "ui-monospace, monospace" }}>{cols}</td>
              <td className="muted">{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
