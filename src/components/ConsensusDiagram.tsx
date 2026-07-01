import { useI18n } from "../lib/i18n";

/**
 * Differentiator diagram (Home §5): three independent sources converge on
 * one validated value. Pure DOM/CSS, no image asset.
 */
export function ConsensusDiagram() {
  const { t } = useI18n();
  return (
    <div className="card card-shadow" style={{ padding: 32 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {t.home.diffSources.map((s, i) => (
          <div key={s} className="flex" style={{ gap: 12 }}>
            <span className="chip">{s}</span>
            <span
              style={{
                flex: 1,
                height: 1,
                background: "var(--border)",
              }}
            />
            <span className="small muted">€12{[",4", ",3", ",4"][i]}M</span>
          </div>
        ))}
        <div
          className="flex"
          style={{
            gap: 12,
            marginTop: 8,
            paddingTop: 16,
            borderTop: "1px solid var(--border)",
          }}
        >
          <span className="chip chip-ok">✓ {t.home.diffResult}</span>
          <span style={{ color: "var(--ink)", fontWeight: 600 }}>€12,4M</span>
        </div>
      </div>
    </div>
  );
}
