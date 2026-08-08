"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CircleAlert } from "lucide-react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import styles from "./page.module.css";

export default function MasukClient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [submitting, setSubmitting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Alamat email belum lengkap. Contoh: nama@email.com.";
    }
    if (password === "") {
      next.password = "Password belum diisi.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setSubmitting(true);
    // Mock autentikasi — diarahkan ke dashboard contoh.
    timer.current = setTimeout(() => router.push("/dashboard"), 900);
  };

  const errorEntries = Object.entries(errors);

  return (
    <div className={`container ${styles.wrap}`}>
      <div className={styles.panel}>
        <h1 className={styles.title}>Masuk</h1>
        <p className={styles.intro}>
          Gunakan email dan password yang Anda daftarkan untuk mengakses
          dashboard, status verifikasi, dan surat suara.
        </p>

        {errorEntries.length > 0 ? (
          <div
            className="error-summary"
            role="alert"
            tabIndex={-1}
            ref={summaryRef}
          >
            <h2>
              <CircleAlert size={20} strokeWidth={2} aria-hidden="true" />
              Data masuk belum lengkap
            </h2>
            <ul>
              {errorEntries.map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <form onSubmit={submit} noValidate>
          <FormField id="masuk-email" label="Email" required error={errors.email}>
            <input
              id="masuk-email"
              className="input"
              type="email"
              autoComplete="email"
              value={email}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "masuk-email-error" : undefined}
              onChange={(event) => setEmail(event.target.value)}
            />
          </FormField>
          <FormField
            id="masuk-password"
            label="Password"
            required
            error={errors.password}
          >
            <input
              id="masuk-password"
              className="input"
              type="password"
              autoComplete="current-password"
              value={password}
              aria-invalid={errors.password ? true : undefined}
              aria-describedby={
                errors.password ? "masuk-password-error" : undefined
              }
              onChange={(event) => setPassword(event.target.value)}
            />
          </FormField>
          <div className={styles.actions}>
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
              loadingLabel="Memeriksa akun…"
            >
              Masuk ke akun
            </Button>
          </div>
        </form>

        <p className={styles.alt}>
          Belum memiliki akun?{" "}
          <Link href="/registrasi" className="btn btn-tertiary">
            <span>Mulai registrasi</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </div>
  );
}
