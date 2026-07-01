import { useState, type FormEvent } from "react";
import { track } from "../lib/analytics";
import { useI18n } from "../lib/i18n";

/**
 * Demo page: 3 fields max, labels above inputs, inline validation, one CTA.
 * Right column: what happens next + a human contact.
 * TODO: wire the submit to your CRM/inbox (e.g. a form backend) — currently
 * it tracks `demo_booked` and shows the confirmation state.
 */
export function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [values, setValues] = useState({ name: "", email: "", company: "" });
  const [errors, setErrors] = useState<Partial<typeof values>>({});
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const next: Partial<typeof values> = {};
    if (!values.name.trim()) next.name = c.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = c.errors.email;
    if (!values.company.trim()) next.company = c.errors.company;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    track("demo_booked", { company: values.company });
    setSent(true);
  }

  function field(
    key: keyof typeof values,
    label: string,
    type: string = "text",
  ) {
    return (
      <div className="field">
        <label htmlFor={`contact-${key}`}>{label}</label>
        <input
          id={`contact-${key}`}
          type={type}
          value={values[key]}
          aria-invalid={Boolean(errors[key])}
          onChange={(e) => {
            setValues((v) => ({ ...v, [key]: e.target.value }));
            if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
          }}
        />
        {errors[key] && <p className="error">{errors[key]}</p>}
      </div>
    );
  }

  return (
    <section className="section">
      <div className="container grid-2" style={{ alignItems: "start" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-2xl)" }}>{c.title}</h1>
          <p className="mb-24" style={{ fontSize: "var(--text-lg)" }}>
            {c.sub}
          </p>
          {sent ? (
            <div
              className="card"
              style={{ background: "var(--ok-soft)", borderColor: "transparent" }}
            >
              <h4 style={{ color: "var(--ok)" }}>{c.thanksTitle}</h4>
              <p className="mb-0">{c.thanksBody}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              {field("name", c.name)}
              {field("email", c.email, "email")}
              {field("company", c.company)}
              <button type="submit" className="btn btn-primary mt-8">
                {c.cta}
              </button>
            </form>
          )}
        </div>

        <div className="card" style={{ padding: 32 }}>
          <h4>{c.nextTitle}</h4>
          <ol style={{ paddingLeft: 20, margin: "0 0 24px" }}>
            {c.next.map((n) => (
              <li key={n} style={{ marginBottom: 8 }}>
                {n}
              </li>
            ))}
          </ol>
          <div className="flex">
            <span
              aria-hidden="true"
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "var(--border)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 600,
                color: "var(--muted)",
                fontSize: 18,
              }}
            >
              Z
            </span>
            <span>
              <strong style={{ color: "var(--ink)", display: "block" }}>
                {c.contactPerson}
              </strong>
              <span className="small muted">{c.contactRole}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
