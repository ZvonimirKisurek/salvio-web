import { useEffect, useState } from "react";
import { track } from "../lib/analytics";
import { getFeedback, submitFeedback } from "../lib/api";
import { useI18n } from "../lib/i18n";

function Stars({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <span className="stars" role="radiogroup">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n}/5`}
          className={n <= value ? "on" : ""}
          onClick={() => onChange(n)}
        >
          ★
        </button>
      ))}
    </span>
  );
}

/**
 * Non-blocking rating prompt after a discovery run (CRO spec 1.3).
 * One rating per (org, job); re-POSTing updates it, so per-company thumbs
 * collected by the parent are merged in on every submit.
 */
export function RatingPrompt({
  jobId,
  companyRatings,
}: {
  jobId: string;
  companyRatings?: Record<string, number>;
}) {
  const { t } = useI18n();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  useEffect(() => {
    let cancelled = false;
    getFeedback(jobId)
      .then((fb) => {
        if (fb && !cancelled) {
          setRating(fb.rating);
          setComment(fb.comment ?? "");
          setState("saved");
        }
      })
      .catch(() => {
        /* no existing feedback is fine */
      });
    return () => {
      cancelled = true;
    };
  }, [jobId]);

  async function submit() {
    if (rating < 1) return;
    setState("saving");
    try {
      await submitFeedback(jobId, {
        rating: rating as 1 | 2 | 3 | 4 | 5,
        comment: comment || undefined,
        company_ratings: companyRatings,
      });
      track("feedback_submitted", { job_id: jobId, rating });
      setState("saved");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="card">
      <h4 className="mb-8">{t.rating.title}</h4>
      <p className="small muted mb-16">{t.rating.payoff}</p>
      <div className="flex flex-wrap">
        <Stars value={rating} onChange={setRating} />
        <input
          type="text"
          placeholder={t.rating.commentPlaceholder}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={{ flex: 1, minWidth: 220 }}
        />
        <button
          type="button"
          className="btn btn-primary btn-sm"
          disabled={rating < 1 || state === "saving"}
          onClick={submit}
        >
          {t.rating.submit}
        </button>
      </div>
      {state === "saved" && (
        <p className="small mt-8 mb-0" style={{ color: "var(--ok)" }}>
          {t.rating.submitted}
        </p>
      )}
      {state === "error" && (
        <p className="small mt-8 mb-0" style={{ color: "var(--bad)" }}>
          {t.common.error}
        </p>
      )}
    </div>
  );
}
