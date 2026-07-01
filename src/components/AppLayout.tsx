import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { getWallet } from "../lib/api";
import { useI18n } from "../lib/i18n";
import { getOrgId } from "../lib/session";
import { Logo } from "./MarketingLayout";

export function AppLayout() {
  const { t } = useI18n();
  const [balance, setBalance] = useState<number | null>(null);
  const configured = Boolean(getOrgId());

  useEffect(() => {
    if (!configured) return;
    getWallet()
      .then((w) => setBalance(w.balance))
      .catch(() => setBalance(null));
  }, [configured]);

  const items = [
    { to: "/app/search", label: t.app.navSearch },
    { to: "/app/companies", label: t.app.navCompanies },
    { to: "/app/upload", label: t.app.navUpload },
    { to: "/app/sources", label: t.app.navSources },
    { to: "/app/settings", label: t.app.navSettings },
  ];

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Logo />
        {items.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            className={({ isActive }) =>
              `nav-item${isActive ? " active" : ""}`
            }
          >
            {i.label}
          </NavLink>
        ))}
        <span className="wallet-pill">
          {balance !== null
            ? `${balance.toLocaleString()} ${t.app.credits}`
            : "—"}
        </span>
      </aside>
      <main className="app-main">
        {!configured && (
          <div
            className="card mb-24"
            style={{ background: "var(--bad-soft)", borderColor: "transparent" }}
          >
            <p className="mb-0 small" style={{ color: "var(--bad)" }}>
              {t.app.notConfigured}
            </p>
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}
