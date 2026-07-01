import type { SocialNetwork } from "../lib/types";

const LABELS: Record<SocialNetwork, string> = {
  linkedin: "in",
  xing: "XI",
  facebook: "f",
  instagram: "Ig",
  tiktok: "TT",
  x: "𝕏",
  youtube: "YT",
  kununu: "ku",
};

const NAMES: Record<SocialNetwork, string> = {
  linkedin: "LinkedIn",
  xing: "XING",
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  x: "X",
  youtube: "YouTube",
  kununu: "kununu",
};

/** One icon per key in `social_links`, linking out. XING matters for DACH. */
export function SocialIcons({
  links,
}: {
  links: Partial<Record<SocialNetwork, string>>;
}) {
  const entries = (Object.keys(LABELS) as SocialNetwork[]).filter(
    (k) => links[k],
  );
  if (entries.length === 0) return null;
  return (
    <span className="social-row">
      {entries.map((k) => (
        <a
          key={k}
          href={links[k]}
          target="_blank"
          rel="noopener noreferrer"
          title={NAMES[k]}
          aria-label={NAMES[k]}
        >
          {LABELS[k]}
        </a>
      ))}
    </span>
  );
}
