import {
  CircleCheck,
  CircleX,
  Info,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";

type AlertVariant = "info" | "success" | "warning" | "error" | "critical";

const iconByVariant = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleX,
  critical: ShieldAlert,
} as const;

/**
 * Alert & notice sesuai DESIGN.md §5.4. Variant "critical" digunakan untuk
 * risiko irreversible dan selalu memuat heading + konsekuensi.
 */
export default function Alert({
  variant,
  title,
  children,
}: {
  variant: AlertVariant;
  title: string;
  children?: ReactNode;
}) {
  const Icon = iconByVariant[variant];
  const isAssertive = variant === "error" || variant === "critical";
  return (
    <div
      className={`alert alert-${variant}`}
      role={isAssertive ? "alert" : undefined}
    >
      <Icon size={24} strokeWidth={2} aria-hidden="true" />
      <div>
        <p className="alert-title">{title}</p>
        {children ? <div className="alert-body">{children}</div> : null}
      </div>
    </div>
  );
}
