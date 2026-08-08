import type { ReactNode } from "react";

/**
 * Heading section editorial (§5.0 #5): kicker + display heading dengan
 * komposisi asymmetric 1.1 : 0.9, sesuai referensi visual.
 */
export default function SectionHeading({
  kicker,
  title,
  lead,
  headingLevel = "h2",
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  return (
    <div className="section-heading">
      <div>
        <p className="kicker">{kicker}</p>
        <Heading className="display-2">{title}</Heading>
      </div>
      {lead ? <p>{lead}</p> : null}
    </div>
  );
}
