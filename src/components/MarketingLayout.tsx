import { Link, NavLink, Outlet } from "react-router-dom";
import { useI18n, type Locale } from "../lib/i18n";

function LangToggle() {
  const { locale, setLocale } = useI18n();
  const langs: Locale[] = ["de", "en"];
  return (
    <span className="lang-toggle" role="group" aria-label="Language">
      {langs.map((l) => (
        <button
          key={l}
          type="button"
          className={locale === l ? "active" : ""}
          onClick={() => setLocale(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </span>
  );
}

export function Logo() {
  return (
    <Link to="/" className="logo">
      <span className="logo-mark">S</span>
      SALVO
    </Link>
  );
}

export function MarketingLayout() {
  const { t } = useI18n();
  return (
    <>
      <header className="site-header">
        <div className="container inner">
          <Logo />
          <nav>
            <NavLink to="/product">{t.nav.product}</NavLink>
            <NavLink to="/pricing">{t.nav.pricing}</NavLink>
            <NavLink to="/contact">{t.nav.contact}</NavLink>
          </nav>
          <div className="actions">
            <LangToggle />
            <Link to="/app" className="small" style={{ fontWeight: 500 }}>
              {t.nav.openApp}
            </Link>
            <Link to="/onboarding" className="btn btn-primary btn-sm">
              {t.nav.cta}
            </Link>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container cols">
          <div>
            <strong style={{ color: "var(--ink)" }}>SALVO</strong>
            <p className="mb-8 mt-8">{t.footer.tagline}</p>
            <p className="mb-0">{t.footer.note}</p>
          </div>
          <div style={{ display: "flex", gap: 48 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <strong style={{ color: "var(--ink)" }}>
                {t.footer.product}
              </strong>
              <Link to="/product">{t.nav.product}</Link>
              <Link to="/pricing">{t.nav.pricing}</Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <strong style={{ color: "var(--ink)" }}>
                {t.footer.company}
              </strong>
              <Link to="/contact">{t.footer.contact}</Link>
              <Link to="/contact">{t.footer.imprint}</Link>
              <Link to="/contact">{t.footer.privacy}</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
