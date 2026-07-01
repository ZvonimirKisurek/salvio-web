import { Link } from "react-router-dom";

/** Final CTA band: one primary CTA + one line of reassurance. */
export function CtaBand({
  title,
  sub,
  cta,
}: {
  title: string;
  sub: string;
  cta: string;
}) {
  return (
    <section className="section section-subtle">
      <div className="container center">
        <h2>{title}</h2>
        <p className="muted mb-24">{sub}</p>
        <Link to="/onboarding" className="btn btn-primary">
          {cta}
        </Link>
      </div>
    </section>
  );
}
