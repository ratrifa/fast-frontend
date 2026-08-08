import {
  CircleCheck,
  CircleDashed,
  CircleX,
  Clock3,
  Info,
  LockKeyhole,
  TriangleAlert,
} from "lucide-react";

export type BadgeKind =
  | "success"
  | "pending"
  | "warning"
  | "error"
  | "info"
  | "locked"
  | "neutral";

const iconByKind = {
  success: CircleCheck,
  pending: Clock3,
  warning: TriangleAlert,
  error: CircleX,
  info: Info,
  locked: LockKeyhole,
  neutral: CircleDashed,
} as const;

/**
 * Status badge sesuai DESIGN.md §5.3 — struktur [icon] [label status].
 * Warna tidak pernah menjadi satu-satunya penyampai makna.
 */
export default function StatusBadge({
  kind,
  label,
}: {
  kind: BadgeKind;
  label: string;
}) {
  const Icon = iconByKind[kind];
  return (
    <span className={`badge badge-${kind}`}>
      <Icon size={16} strokeWidth={2} aria-hidden="true" />
      {label}
    </span>
  );
}
