import { ConsensusDiagram } from "../components/ConsensusDiagram";
import { CtaBand } from "../components/CtaBand";
import { ProductPreview } from "../components/ProductPreview";
import { useI18n } from "../lib/i18n";

/* Static UI crops per pipeline stage — real interface elements, not
   abstract illustrations (CRO spec §2.1.2). */

function UploadCrop() {
  return (
    <div className="card card-shadow">
      <div className="dropzone" style={{ padding: "32px 16px" }}>
        <strong style={{ color: "var(--ink)" }}>leads_2026.xlsx</strong>
        <br />
        <span className="small">Firma · Umsatz · Mitarbeiter · Ansprechpartner</span>
      </div>
      <p className="small mb-0 mt-16" style={{ color: "var(--ok)" }}>
        ✓ 214 rows imported
      </p>
    </div>
  );
}

function ProfileCrop() {
  return (
    <div className="card card-shadow">
      <p className="small muted mb-8">Business profile</p>
      <p style={{ color: "var(--ink)", fontWeight: 500 }}>
        Predictive-maintenance software for mid-sized machine builders
      </p>
      <div className="flex flex-wrap" style={{ gap: 8 }}>
        <span className="chip">Maschinenbau</span>
        <span className="chip">50–500 MA</span>
        <span className="chip">DE · AT · CH</span>
        <span className="chip">SaaS</span>
      </div>
    </div>
  );
}

function DiscoveryCrop() {
  return (
    <div className="card card-shadow">
      <p className="small muted mb-8">Discovery · DE</p>
      <div className="progress-bar mb-16">
        <span className="fill" style={{ width: "72%" }} />
      </div>
      <p className="small mb-8 muted">✓ Handelsregister — 31 companies</p>
      <p className="small mb-8 muted">✓ Branchenverzeichnis — 18 companies</p>
      <p className="small mb-0 muted">… Bundesanzeiger</p>
    </div>
  );
}

function ContactsCrop() {
  return (
    <div className="card card-shadow">
      <p className="small muted mb-8">Decision-maker</p>
      <strong style={{ color: "var(--ink)" }}>M. Weber</strong>
      <p className="small muted mb-8">Leiterin Einkauf · Vogel Maschinenbau GmbH</p>
      <p className="small mb-8">
        m.weber@…de <span className="chip chip-ok">✓ verified · 2 sources</span>
      </p>
      <p className="small mb-0 muted">+49 711 …</p>
    </div>
  );
}

function FeedbackCrop() {
  return (
    <div className="card card-shadow center">
      <p className="small muted mb-8">How good were these results?</p>
      <span className="stars" style={{ fontSize: 24 }}>
        {[1, 2, 3, 4].map((n) => (
          <button key={n} type="button" className="on" tabIndex={-1}>
            ★
          </button>
        ))}
        <button type="button" tabIndex={-1}>
          ★
        </button>
      </span>
      <p className="small muted mb-0 mt-8">
        Your rating improves your next search.
      </p>
    </div>
  );
}

/**
 * One section per pipeline stage (upload → profile → discovery → scoring →
 * contacts → feedback learning): plain-language heading, short body, real UI.
 */
export function Product() {
  const { t } = useI18n();
  const p = t.product;
  const visuals = [
    <UploadCrop key="v0" />,
    <ProfileCrop key="v1" />,
    <DiscoveryCrop key="v2" />,
    <ConsensusDiagram key="v3" />,
    <ContactsCrop key="v4" />,
    <FeedbackCrop key="v5" />,
  ];
  return (
    <>
      <section className="section">
        <div className="container grid-2">
          <div>
            <h1 style={{ fontSize: "var(--text-2xl)" }}>{p.title}</h1>
            <p className="mb-0" style={{ fontSize: "var(--text-lg)" }}>
              {p.sub}
            </p>
          </div>
          <ProductPreview />
        </div>
      </section>

      {p.stages.map((stage, i) => (
        <section
          key={stage.title}
          className={`section${i % 2 === 1 ? " section-subtle" : ""}`}
          style={{ paddingTop: 48, paddingBottom: 48 }}
        >
          <div className="container grid-2">
            <div style={{ order: i % 2 === 1 ? 2 : 1 }}>
              <h3>{stage.title}</h3>
              <p className="mb-0 muted">{stage.body}</p>
            </div>
            <div style={{ order: i % 2 === 1 ? 1 : 2, maxWidth: 440 }}>
              {visuals[i]}
            </div>
          </div>
        </section>
      ))}

      <CtaBand title={p.ctaTitle} sub={p.ctaSub} cta={t.nav.cta} />
    </>
  );
}
