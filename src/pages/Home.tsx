import { Link } from "react-router-dom";
import { ConsensusDiagram } from "../components/ConsensusDiagram";
import { CtaBand } from "../components/CtaBand";
import { ProductPreview } from "../components/ProductPreview";
import { useI18n } from "../lib/i18n";

export function Home() {
  const { t } = useI18n();
  const h = t.home;
  return (
    <>
      {/* 1. Hero: outcome-led headline, one primary CTA, real product UI */}
      <section className="section">
        <div className="container grid-2">
          <div>
            <h1>{h.heroTitle}</h1>
            <p className="mb-24" style={{ fontSize: "var(--text-lg)" }}>
              {h.heroSub}
            </p>
            <div className="flex">
              <Link to="/onboarding" className="btn btn-primary">
                {h.heroCta}
              </Link>
              <a href="#how-it-works" className="btn btn-secondary">
                {h.heroSecondary}
              </a>
            </div>
          </div>
          <ProductPreview />
        </div>
      </section>

      {/* 2. Trust strip directly under the hero */}
      <div
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "16px 0",
        }}
      >
        <div
          className="container flex flex-wrap"
          style={{ justifyContent: "center", gap: 32 }}
        >
          {h.trust.map((item) => (
            <span key={item} className="small muted" style={{ fontWeight: 500 }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Three-step how-it-works */}
      <section className="section" id="how-it-works">
        <div className="container">
          <h2 className="mb-32">{h.howTitle}</h2>
          <div className="grid-3">
            {h.how.map((step, i) => (
              <div className="card" key={step.title}>
                <span
                  className="chip"
                  style={{ marginBottom: 16, display: "inline-flex" }}
                >
                  {i + 1}
                </span>
                <h4>{step.title}</h4>
                <p className="mb-0 muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Proof: metric tiles + testimonial */}
      <section className="section section-subtle">
        <div className="container">
          <h2 className="mb-32">{h.proofTitle}</h2>
          <div className="grid-3 mb-32">
            {h.metrics.map((m) => (
              <div className="card center" key={m.label}>
                <div
                  style={{
                    fontSize: "var(--text-2xl)",
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}
                >
                  {m.value}
                </div>
                <div className="small muted">{m.label}</div>
              </div>
            ))}
          </div>
          <figure
            className="card card-shadow"
            style={{ margin: 0, padding: 32 }}
          >
            <blockquote
              style={{
                margin: 0,
                fontSize: "var(--text-lg)",
                color: "var(--ink)",
              }}
            >
              “{h.quote}”
            </blockquote>
            <figcaption className="flex mt-16">
              <span
                aria-hidden="true"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "var(--border)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                  color: "var(--muted)",
                }}
              >
                {h.quoteName.charAt(0)}
              </span>
              <span>
                <strong style={{ color: "var(--ink)", display: "block" }}>
                  {h.quoteName}
                </strong>
                <span className="small muted">{h.quoteRole}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 5. Differentiator: consensus validation in one diagram */}
      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>{h.diffTitle}</h2>
            <p className="mb-0">{h.diffBody}</p>
          </div>
          <ConsensusDiagram />
        </div>
      </section>

      {/* 6. Final CTA band */}
      <CtaBand title={h.finalTitle} sub={h.finalSub} cta={h.finalCta} />
    </>
  );
}
