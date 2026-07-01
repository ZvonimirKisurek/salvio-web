import { useI18n } from "../lib/i18n";

/**
 * The hero "screenshot" (CRO spec §2.1.2): the actual results-table UI with
 * sample data — grades, validated badges, social icons — rendered as real
 * DOM instead of an abstract illustration. Static (no API calls) so the
 * marketing page works without a backend.
 */

const SAMPLE = [
  {
    name: "Vogel Maschinenbau GmbH",
    meta: "Maschinenbau · Stuttgart · DE",
    revenue: "€12,4M",
    validated: true,
    employees: "87",
    grade: 92,
    socials: ["in", "XI", "YT"],
  },
  {
    name: "Nordkontor Logistik AG",
    meta: "Logistik · Hamburg · DE",
    revenue: "€8,1M",
    validated: true,
    employees: "142",
    grade: 84,
    socials: ["in", "XI"],
  },
  {
    name: "Klimatech Süd GmbH",
    meta: "Gebäudetechnik · München · DE",
    revenue: "€4,7M",
    validated: false,
    employees: "35",
    grade: 61,
    socials: ["in", "f"],
  },
];

export function ProductPreview() {
  const { t } = useI18n();
  return (
    <div
      className="card card-shadow"
      style={{ padding: 0, overflow: "hidden" }}
      aria-hidden="true"
    >
      <div
        style={{
          display: "flex",
          gap: 6,
          padding: "10px 16px",
          borderBottom: "1px solid var(--border)",
          background: "var(--surface-subtle)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "var(--border)",
            }}
          />
        ))}
        <span className="small muted" style={{ marginLeft: 8 }}>
          app.salvo — {t.app.navSearch}
        </span>
      </div>
      <div style={{ padding: 16 }}>
        <table className="table preview-table">
          <thead>
            <tr>
              <th>{t.app.navCompanies}</th>
              <th>{t.companyCard.revenue}</th>
              <th>{t.companyCard.employees}</th>
              <th>{t.companyCard.dataGrade}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE.map((row) => (
              <tr key={row.name}>
                <td>
                  <span style={{ color: "var(--ink)", fontWeight: 600 }}>
                    {row.name}
                  </span>
                  <br />
                  <span className="small muted">{row.meta}</span>
                </td>
                <td style={{ whiteSpace: "nowrap" }}>
                  <span style={{ color: "var(--ink)", fontWeight: 500 }}>
                    {row.revenue}
                  </span>{" "}
                  {row.validated && (
                    <span
                      className="validated-badge"
                      title={t.companyCard.validated(3)}
                    >
                      ✓
                    </span>
                  )}
                </td>
                <td>{row.employees}</td>
                <td>
                  <span className="grade-meter">
                    <span className="track">
                      <span
                        className="fill"
                        style={{ width: `${row.grade}%` }}
                      />
                    </span>
                    {row.grade}
                  </span>
                </td>
                <td>
                  <span className="social-row">
                    {row.socials.map((s) => (
                      <a key={s} onClick={(e) => e.preventDefault()} href="#">
                        {s}
                      </a>
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
