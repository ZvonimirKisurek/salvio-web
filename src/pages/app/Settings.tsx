import { useState } from "react";
import { API_BASE, getWallet } from "../../lib/api";
import { useI18n } from "../../lib/i18n";
import {
  getEmail,
  getOrgId,
  setEmail as saveEmail,
  setOrgId as saveOrgId,
} from "../../lib/session";

export function Settings() {
  const { t, locale, setLocale } = useI18n();
  const [orgId, setOrgId] = useState(getOrgId());
  const [email, setEmail] = useState(getEmail());
  const [status, setStatus] = useState<string | null>(null);

  async function save() {
    saveOrgId(orgId);
    saveEmail(email);
    setStatus(null);
    if (!orgId.trim()) return;
    try {
      const w = await getWallet();
      setStatus(`✓ ${w.balance.toLocaleString()} ${t.app.credits}`);
    } catch {
      setStatus(t.onboarding.orgInvalid);
    }
  }

  return (
    <div style={{ maxWidth: 480 }}>
      <h2>{t.app.navSettings}</h2>
      <div className="card">
        <div className="field">
          <label htmlFor="set-email">{t.onboarding.emailLabel}</label>
          <input
            id="set-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="set-org">{t.onboarding.orgLabel}</label>
          <input
            id="set-org"
            type="text"
            value={orgId}
            onChange={(e) => setOrgId(e.target.value)}
          />
          <p className="help">{t.onboarding.orgHelp}</p>
        </div>
        <div className="field">
          <label htmlFor="set-lang">DE / EN</label>
          <select
            id="set-lang"
            value={locale}
            onChange={(e) => setLocale(e.target.value as "de" | "en")}
            style={{ maxWidth: 160 }}
          >
            <option value="de">Deutsch</option>
            <option value="en">English</option>
          </select>
        </div>
        <button type="button" className="btn btn-primary" onClick={save}>
          {t.onboarding.next}
        </button>
        {status && (
          <p
            className="small mt-16 mb-0"
            style={{
              color: status.startsWith("✓") ? "var(--ok)" : "var(--bad)",
            }}
          >
            {status}
          </p>
        )}
        <p className="small muted mt-16 mb-0">API: {API_BASE}</p>
      </div>
    </div>
  );
}
