import { formatEur, formatNumber } from "../lib/format";
import { useI18n } from "../lib/i18n";
import type { KnowledgeCompany } from "../lib/types";
import { DataGradeMeter } from "./DataGradeMeter";
import { ObservationsPopover } from "./ObservationsPopover";
import { SocialIcons } from "./SocialIcons";
import { ValidatedBadge } from "./ValidatedBadge";

function FieldValue({
  company,
  field,
  children,
}: {
  company: KnowledgeCompany;
  field: string;
  children: React.ReactNode;
}) {
  const validated = company.validated_fields[field];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{ color: "var(--ink)", fontWeight: 500 }}>{children}</span>
      {validated && <ValidatedBadge field={validated} />}
      <ObservationsPopover companyId={company.company_id} field={field} />
    </span>
  );
}

/**
 * Knowledge-base company card: validated badges on financials, data-grade
 * meter, social icon row, and optional thumbs-up/down that feed the
 * per-company feedback map (thumbs map to 5/1).
 */
export function CompanyCard({
  company,
  thumb,
  onThumb,
}: {
  company: KnowledgeCompany;
  thumb?: number; // current per-company rating (5 = up, 1 = down)
  onThumb?: (knowledgeCompanyId: string, rating: number) => void;
}) {
  const { t } = useI18n();
  const c = t.companyCard;
  return (
    <div className="card">
      <div className="flex between flex-wrap mb-8">
        <div>
          <h4 className="mb-0">{company.name}</h4>
          <span className="small muted">
            {[company.industry, company.hq_location, company.country]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </div>
        <DataGradeMeter grade={company.data_grade} />
      </div>

      <table className="table mb-16">
        <tbody>
          <tr>
            <th scope="row">{c.revenue}</th>
            <td>
              <FieldValue company={company} field="revenue_eur">
                {formatEur(company.revenue_eur)}
              </FieldValue>
            </td>
            <th scope="row">{c.employees}</th>
            <td>
              <FieldValue company={company} field="employee_count">
                {formatNumber(company.employee_count)}
              </FieldValue>
            </td>
          </tr>
          <tr>
            <th scope="row">{c.expenses}</th>
            <td>
              <FieldValue company={company} field="expenses_eur">
                {formatEur(company.expenses_eur)}
              </FieldValue>
            </td>
            <th scope="row">{c.website}</th>
            <td>
              {company.website_url ? (
                <a
                  href={company.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {company.website_url.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              ) : (
                "—"
              )}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="flex between flex-wrap">
        <SocialIcons links={company.social_links} />
        {onThumb && (
          <span className="thumbs flex" style={{ gap: 8 }}>
            <button
              type="button"
              className={thumb === 5 ? "on-up" : ""}
              title={t.rating.thumbsUp}
              onClick={() => onThumb(company.id, 5)}
            >
              👍
            </button>
            <button
              type="button"
              className={thumb === 1 ? "on-down" : ""}
              title={t.rating.thumbsDown}
              onClick={() => onThumb(company.id, 1)}
            >
              👎
            </button>
          </span>
        )}
      </div>
    </div>
  );
}
