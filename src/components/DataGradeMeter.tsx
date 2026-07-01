import { useI18n } from "../lib/i18n";

/** 0–100 data quality meter (`data_grade * 100`). */
export function DataGradeMeter({ grade }: { grade: number }) {
  const { t } = useI18n();
  const pct = Math.round(Math.max(0, Math.min(1, grade)) * 100);
  return (
    <span
      className="grade-meter"
      title={`${t.companyCard.dataGrade}: ${pct}/100`}
    >
      <span className="track" role="presentation">
        <span className="fill" style={{ width: `${pct}%` }} />
      </span>
      {pct}
    </span>
  );
}
