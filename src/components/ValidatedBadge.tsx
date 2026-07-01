import { useI18n } from "../lib/i18n";
import type { ValidatedField } from "../lib/types";

/**
 * Check badge next to a value that exists in `validated_fields`.
 * Tooltip: "Confirmed by {n} independent sources".
 */
export function ValidatedBadge({ field }: { field: ValidatedField }) {
  const { t } = useI18n();
  const label = t.companyCard.validated(field.contributors);
  return (
    <span className="validated-badge" title={label} aria-label={label}>
      ✓
    </span>
  );
}
