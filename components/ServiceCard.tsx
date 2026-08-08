import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Service card publik (§5.0 #6) — tiga kolom setara dengan gap 1px
 * di atas background line-editorial, numbered kicker seperti referensi.
 */
export default function ServiceCard({
  number,
  icon,
  title,
  description,
  href,
  linkLabel,
}: {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <article className="card">
      <span className="card-number">{number}</span>
      <div className="card-icon" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link href={href} className="btn btn-tertiary">
        <span>{linkLabel}</span>
        <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
      </Link>
    </article>
  );
}
