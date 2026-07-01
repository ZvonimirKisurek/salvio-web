import { useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../lib/i18n";

/* Mirrors the backend credit table (app/config.py):
   discover_per_50_companies=10, score_per_batch=5 per 10 companies,
   new_org_grant=2000, contact hold 44/company. Keep in sync. */
const DISCOVER_PER_50 = 10;
const SCORE_PER_BATCH_OF_10 = 5;

export function Pricing() {
  const { t } = useI18n();
  const p = t.pricing;
  const [companies, setCompanies] = useState(50);

  const discovery = Math.ceil(companies / 50) * DISCOVER_PER_50;
  const scoring = Math.ceil(companies / 10) * SCORE_PER_BATCH_OF_10;

  return (
    <>
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <h1 style={{ fontSize: "var(--text-2xl)" }}>{p.title}</h1>
          <p className="mb-0" style={{ fontSize: "var(--text-lg)" }}>
            {p.intro}
          </p>
        </div>
      </section>

      {/* Credit calculator */}
      <section className="section section-subtle" style={{ padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="card card-shadow">
            <h3>{p.calcTitle}</h3>
            <div className="field">
              <label htmlFor="calc-companies">{p.calcLabel}</label>
              <input
                id="calc-companies"
                type="number"
                min={1}
                max={200}
                value={companies}
                onChange={(e) =>
                  setCompanies(
                    Math.max(1, Math.min(200, Number(e.target.value) || 1)),
                  )
                }
                style={{ maxWidth: 160 }}
              />
            </div>
            <table className="table">
              <tbody>
                <tr>
                  <td>{p.calcDiscovery}</td>
                  <td style={{ textAlign: "right" }}>
                    {discovery} {p.calcCredits}
                  </td>
                </tr>
                <tr>
                  <td>{p.calcScoring}</td>
                  <td style={{ textAlign: "right" }}>
                    {scoring} {p.calcCredits}
                  </td>
                </tr>
                <tr>
                  <td style={{ color: "var(--ink)", fontWeight: 600 }}>
                    {p.calcTotal}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      color: "var(--ink)",
                      fontWeight: 600,
                    }}
                  >
                    {discovery + scoring} {p.calcCredits}
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="small muted mb-0 mt-16">{p.calcNote}</p>
          </div>
        </div>
      </section>

      {/* 3 tiers, middle highlighted, identical CTA verb on every tier */}
      <section className="section">
        <div className="container grid-3">
          {p.tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`card${i === 1 ? " card-shadow" : ""}`}
              style={
                i === 1
                  ? { borderColor: "var(--accent)", position: "relative" }
                  : undefined
              }
            >
              {i === 1 && (
                <span
                  className="chip"
                  style={{
                    position: "absolute",
                    top: -12,
                    left: 24,
                    background: "var(--accent-soft)",
                    color: "var(--accent)",
                    borderColor: "transparent",
                  }}
                >
                  {p.highlight}
                </span>
              )}
              <h4 className="mb-8">{tier.name}</h4>
              <div
                style={{
                  fontSize: "var(--text-2xl)",
                  fontWeight: 600,
                  color: "var(--ink)",
                  marginBottom: 8,
                }}
              >
                {tier.price}
              </div>
              <p className="small muted">{tier.blurb}</p>
              <ul
                className="small"
                style={{ paddingLeft: 20, margin: "0 0 24px" }}
              >
                {tier.features.map((f) => (
                  <li key={f} style={{ marginBottom: 8 }}>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/onboarding"
                className={`btn ${i === 1 ? "btn-primary" : "btn-secondary"}`}
                style={{ width: "100%" }}
              >
                {p.tierCta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-subtle">
        <div className="container" style={{ maxWidth: 720 }}>
          <h2 className="mb-24">{p.faqTitle}</h2>
          {p.faq.map((item) => (
            <details
              key={item.q}
              className="card mb-16"
              style={{ padding: "16px 24px" }}
            >
              <summary
                style={{
                  cursor: "pointer",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                {item.q}
              </summary>
              <p className="mb-0 mt-8 muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
