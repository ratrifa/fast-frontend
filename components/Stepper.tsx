import { Check } from "lucide-react";

export interface StepItem {
  label: string;
  /** Keterangan singkat di bawah label, misalnya periode atau estimasi waktu. */
  status?: string;
}

/**
 * Stepper multi-step (DESIGN.md §D15): horizontal di desktop dan berubah
 * menjadi checklist vertikal di mobile (via CSS).
 */
export default function Stepper({
  steps,
  current,
  ariaLabel,
}: {
  steps: StepItem[];
  /** Index step aktif (0-based). Nilai >= steps.length berarti semua selesai. */
  current: number;
  ariaLabel: string;
}) {
  return (
    <ol className="stepper" aria-label={ariaLabel}>
      {steps.map((step, index) => {
        const isDone = index < current;
        const isCurrent = index === current;
        const stateClass = isDone ? "is-done" : isCurrent ? "is-current" : "";
        return (
          <li
            key={step.label}
            className={stateClass}
            aria-current={isCurrent ? "step" : undefined}
          >
            <span className="step-icon" aria-hidden="true">
              {isDone ? <Check size={14} strokeWidth={2.5} /> : index + 1}
            </span>
            <span>
              <span className="step-label">{step.label}</span>
              <span className="step-status">
                {isDone ? "Selesai" : isCurrent ? "Langkah saat ini" : step.status ?? "Belum dimulai"}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
