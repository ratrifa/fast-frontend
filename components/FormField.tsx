import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Form field sesuai DESIGN.md §5.2 — persistent label di atas input,
 * helper text, penanda "Wajib" berupa teks (bukan asterisk), dan pesan
 * error di dekat sumber masalah.
 *
 * Kontrol input diberikan lewat `children`; pemanggil menghubungkan
 * `aria-describedby` ke `${id}-helper` / `${id}-error` dan
 * `aria-invalid` sesuai state.
 */
export default function FormField({
  id,
  label,
  required = false,
  helper,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  helper?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {required ? <span className="field-required">Wajib</span> : null}
      </label>
      {helper ? (
        <p className="field-helper" id={`${id}-helper`}>
          {helper}
        </p>
      ) : null}
      {children}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          <CircleAlert size={16} strokeWidth={2} aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
