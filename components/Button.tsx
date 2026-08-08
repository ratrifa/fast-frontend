import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "destructive"
  | "secure"
  | "blue";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  /** Ukuran CTA publik (~56px). Default: control aplikasi (min 44px). */
  cta?: boolean;
  /** Panah di sisi kanan: "up-right" (primary publik) atau "right" (tertiary). */
  arrow?: "up-right" | "right" | "none";
  href?: string;
  loading?: boolean;
  loadingLabel?: string;
  className?: string;
  children: ReactNode;
}

type ButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps>;

function ArrowIcon({ kind }: { kind: "up-right" | "right" | "none" }) {
  if (kind === "none") {
    return null;
  }
  if (kind === "right") {
    return <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />;
  }
  return <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />;
}

/**
 * Button sesuai DESIGN.md §5.1 — sudut tegas, label uppercase weight 700,
 * verb + object. Variant "secure" tampil seperti primary dan selalu
 * digunakan bersama SecurityContextPanel.
 */
export default function Button({
  variant = "primary",
  cta = false,
  arrow,
  href,
  loading = false,
  loadingLabel,
  className,
  children,
  disabled,
  type,
  ...rest
}: ButtonProps) {
  const resolvedArrow =
    arrow ?? (variant === "tertiary" ? "right" : cta ? "up-right" : "none");

  const classes = ["btn", `btn-${variant}`];
  if (cta) {
    classes.push("btn-cta");
  }
  if (className) {
    classes.push(className);
  }

  const content = (
    <>
      <span>{loading ? loadingLabel ?? children : children}</span>
      <ArrowIcon kind={resolvedArrow} />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes.join(" ")}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type ?? "button"}
      className={classes.join(" ")}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}
