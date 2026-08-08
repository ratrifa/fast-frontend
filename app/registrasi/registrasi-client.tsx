"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  IdCard,
  KeyRound,
  UsersRound,
} from "lucide-react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import StatusBadge from "@/components/StatusBadge";
import Stepper from "@/components/Stepper";
import { programStudiOptions } from "@/lib/data";
import styles from "./page.module.css";

const registrationSteps = [
  { label: "Data alumni", status: "± 5 menit" },
  { label: "Pencocokan database", status: "< 1 menit" },
  { label: "Verifikasi identitas", status: "Bervariasi" },
  { label: "Review", status: "± 2 menit" },
  { label: "Selesai", status: "" },
];

type MethodId = "microsoft" | "kyc" | "social";

interface MethodOption {
  id: MethodId;
  title: string;
  description: string;
  eta: string;
  icon: typeof KeyRound;
}

const methodOptions: MethodOption[] = [
  {
    id: "microsoft",
    title: "Akun Microsoft",
    description:
      "Masuk dengan akun Microsoft yang tercocokkan dengan data alumni Anda. Proses selesai dalam beberapa menit.",
    eta: "Estimasi: beberapa menit",
    icon: KeyRound,
  },
  {
    id: "kyc",
    title: "Dokumen identitas (KYC) + liveness check",
    description:
      "Unggah KTP atau dokumen identitas valid, lalu ikuti liveness check singkat melalui kamera. Instruksi teks tersedia di setiap langkah.",
    eta: "Estimasi: hingga 24 jam",
    icon: IdCard,
  },
  {
    id: "social",
    title: "Persetujuan sosial (social approving)",
    description:
      "Verifikasi melalui persetujuan minimal dua alumni terverifikasi dari angkatan atau program studi yang sama, atau melalui review administrator.",
    eta: "Estimasi: 1–3 hari kerja",
    icon: UsersRound,
  },
];

interface FormData {
  nama: string;
  nim: string;
  prodi: string;
  tahun: string;
  email: string;
  password: string;
}

const emptyForm: FormData = {
  nama: "",
  nim: "",
  prodi: "",
  tahun: "",
  email: "",
  password: "",
};

const fieldLabels: Record<keyof FormData, string> = {
  nama: "Nama Lengkap",
  nim: "NIM",
  prodi: "Program Studi",
  tahun: "Tahun Lulus",
  email: "Email",
  password: "Password",
};

/** Rekomendasi metode verifikasi per matriks PRD §8. */
function recommendMethod(tahunLulus: number): MethodId {
  if (tahunLulus >= 2010) {
    return "microsoft";
  }
  if (tahunLulus >= 2000) {
    return "kyc";
  }
  return "social";
}

function recommendationCopy(tahunLulus: number): string {
  if (tahunLulus >= 2010) {
    return `Berdasarkan tahun lulus Anda (${tahunLulus}), data digital Anda umumnya lengkap sehingga jalur akun Microsoft biasanya paling cepat.`;
  }
  if (tahunLulus >= 2000) {
    return `Kualitas arsip digital berbeda antar angkatan. Untuk tahun lulus Anda (${tahunLulus}), verifikasi dokumen + liveness biasanya jalur paling lancar — ini bukan penilaian terhadap data Anda.`;
  }
  return `Arsip digital untuk angkatan sebelum 2000 memang terbatas — ini keterbatasan arsip, bukan kesalahan data Anda. Persetujuan sosial dari sesama alumni biasanya jalur paling sesuai untuk tahun lulus Anda (${tahunLulus}).`;
}

export default function RegistrasiClient() {
  // Step 0..4 merepresentasikan langkah 1..5
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {},
  );
  const [matched, setMatched] = useState(false);
  const [method, setMethod] = useState<MethodId | null>(null);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const matchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  // Mock pencocokan database pada langkah 2.
  useEffect(() => {
    if (step === 1 && !matched) {
      matchTimer.current = setTimeout(() => setMatched(true), 1800);
    }
    return () => {
      if (matchTimer.current) {
        clearTimeout(matchTimer.current);
      }
    };
  }, [step, matched]);

  useEffect(() => {
    return () => {
      if (submitTimer.current) {
        clearTimeout(submitTimer.current);
      }
    };
  }, []);

  const setField = (key: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validateStep1 = (): Partial<Record<keyof FormData, string>> => {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (form.nama.trim() === "") {
      next.nama = "Nama lengkap belum diisi.";
    }
    if (!/^\d{6,12}$/.test(form.nim.trim())) {
      next.nim = "NIM belum dapat dikenali. Masukkan 6–12 digit angka.";
    }
    if (form.prodi === "") {
      next.prodi = "Program studi belum dipilih.";
    }
    const tahun = Number(form.tahun);
    if (!/^\d{4}$/.test(form.tahun.trim()) || tahun < 1990 || tahun > 2026) {
      next.tahun = "Masukkan tahun lulus antara 1990 dan 2026.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Alamat email belum lengkap. Contoh: nama@email.com.";
    }
    if (form.password.length < 8) {
      next.password = "Password minimal 8 karakter.";
    }
    return next;
  };

  const submitStep1 = (event: React.FormEvent) => {
    event.preventDefault();
    const next = validateStep1();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Error summary memperoleh fokus setelah submit gagal (§G24).
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setMatched(false);
    setStep(1);
  };

  const goToMethod = () => {
    const tahun = Number(form.tahun);
    setMethod((prev) => prev ?? recommendMethod(tahun));
    setStep(2);
  };

  const submitFinal = () => {
    if (!consent) {
      setConsentError(
        "Centang pernyataan persetujuan untuk mengirim pendaftaran.",
      );
      return;
    }
    setConsentError(null);
    setSubmitting(true);
    submitTimer.current = setTimeout(() => {
      setSubmitting(false);
      setStep(4);
    }, 1400);
  };

  const tahunLulus = Number(form.tahun);
  const recommended = Number.isFinite(tahunLulus) && form.tahun !== ""
    ? recommendMethod(tahunLulus)
    : "microsoft";
  const errorEntries = Object.entries(errors) as [keyof FormData, string][];
  const selectedMethod = methodOptions.find((option) => option.id === method);

  return (
    <div className={`container ${styles.wrap}`}>
      <Stepper
        ariaLabel="Langkah registrasi alumni"
        steps={registrationSteps}
        current={step === 4 ? 5 : step}
      />

      {step === 0 ? (
        <section aria-labelledby="langkah-data">
          <h1
            id="langkah-data"
            className={styles.stepHeading}
            tabIndex={-1}
            ref={headingRef}
          >
            Data alumni
          </h1>
          <p className={styles.stepIntro}>
            Isi data sesuai catatan Anda saat berkuliah di Telkom University.
            Data ini dicocokkan dengan database alumni pada langkah
            berikutnya.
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
                Beberapa data belum lengkap
              </h2>
              <ul>
                {errorEntries.map(([key, message]) => (
                  <li key={key}>
                    <a
                      href={`#reg-${key}`}
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(`reg-${key}`)?.focus();
                      }}
                    >
                      {fieldLabels[key]}
                    </a>
                    : {message}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <form onSubmit={submitStep1} noValidate>
            <FormField
              id="reg-nama"
              label="Nama Lengkap"
              required
              helper="Sesuai ijazah, tanpa gelar."
              error={errors.nama}
            >
              <input
                id="reg-nama"
                className="input"
                type="text"
                autoComplete="name"
                value={form.nama}
                aria-invalid={errors.nama ? true : undefined}
                aria-describedby={
                  errors.nama ? "reg-nama-error" : "reg-nama-helper"
                }
                onChange={(event) => setField("nama", event.target.value)}
              />
            </FormField>

            <FormField
              id="reg-nim"
              label="NIM"
              required
              helper="Nomor Induk Mahasiswa pada jenjang terakhir. Jika Anda menempuh lebih dari satu jenjang, cukup salah satu — profil akan digabungkan."
              error={errors.nim}
            >
              <input
                id="reg-nim"
                className="input mono"
                type="text"
                inputMode="numeric"
                value={form.nim}
                aria-invalid={errors.nim ? true : undefined}
                aria-describedby={
                  errors.nim ? "reg-nim-error" : "reg-nim-helper"
                }
                onChange={(event) => setField("nim", event.target.value)}
              />
            </FormField>

            <FormField
              id="reg-prodi"
              label="Program Studi"
              required
              error={errors.prodi}
            >
              <select
                id="reg-prodi"
                className="input"
                value={form.prodi}
                aria-invalid={errors.prodi ? true : undefined}
                aria-describedby={errors.prodi ? "reg-prodi-error" : undefined}
                onChange={(event) => setField("prodi", event.target.value)}
              >
                <option value="">Pilih program studi</option>
                {programStudiOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="reg-tahun"
              label="Tahun Lulus"
              required
              helper="Tahun yudisium jenjang tersebut, misalnya 2015."
              error={errors.tahun}
            >
              <input
                id="reg-tahun"
                className="input"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={form.tahun}
                aria-invalid={errors.tahun ? true : undefined}
                aria-describedby={
                  errors.tahun ? "reg-tahun-error" : "reg-tahun-helper"
                }
                onChange={(event) => setField("tahun", event.target.value)}
              />
            </FormField>

            <FormField
              id="reg-email"
              label="Email"
              required
              helper="Status verifikasi dikirimkan ke alamat ini."
              error={errors.email}
            >
              <input
                id="reg-email"
                className="input"
                type="email"
                autoComplete="email"
                value={form.email}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={
                  errors.email ? "reg-email-error" : "reg-email-helper"
                }
                onChange={(event) => setField("email", event.target.value)}
              />
            </FormField>

            <FormField
              id="reg-password"
              label="Password"
              required
              helper="Minimal 8 karakter."
              error={errors.password}
            >
              <input
                id="reg-password"
                className="input"
                type="password"
                autoComplete="new-password"
                value={form.password}
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={
                  errors.password ? "reg-password-error" : "reg-password-helper"
                }
                onChange={(event) => setField("password", event.target.value)}
              />
            </FormField>

            <div className={styles.actions}>
              <Button type="submit" variant="primary">
                Simpan dan lanjutkan
              </Button>
            </div>
          </form>
        </section>
      ) : null}

      {step === 1 ? (
        <section aria-labelledby="langkah-cocok">
          <h1
            id="langkah-cocok"
            className={styles.stepHeading}
            tabIndex={-1}
            ref={headingRef}
          >
            Pencocokan database
          </h1>
          <p className={styles.stepIntro}>
            Data Anda dicocokkan dengan database alumni Telkom University.
          </p>

          <div className={styles.matchPanel} aria-live="polite">
            {!matched ? (
              <>
                <StatusBadge kind="pending" label="Sedang diperiksa" />
                <h2>Sedang memeriksa data Anda</h2>
                <p>
                  Biasanya kurang dari 1 menit. Jangan tutup halaman ini —
                  data yang Anda isi sudah tersimpan.
                </p>
              </>
            ) : (
              <>
                <StatusBadge kind="success" label="Data cocok" />
                <h2>Data berhasil dicocokkan</h2>
                <p>
                  Kami menemukan catatan alumni yang sesuai dengan data Anda.
                  Jika data di bawah tidak sesuai, Anda tetap dapat
                  melanjutkan — administrator akan meninjaunya secara manual.
                </p>
                <dl className={styles.matchSummary}>
                  <dt>Nama</dt>
                  <dd>{form.nama}</dd>
                  <dt>Program studi</dt>
                  <dd>{form.prodi}</dd>
                  <dt>Tahun lulus</dt>
                  <dd>{form.tahun}</dd>
                </dl>
              </>
            )}
          </div>

          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => setStep(0)}>
              Kembali ke data alumni
            </Button>
            {matched ? (
              <Button variant="primary" onClick={goToMethod}>
                Lanjut ke verifikasi identitas
              </Button>
            ) : null}
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section aria-labelledby="langkah-verifikasi">
          <h1
            id="langkah-verifikasi"
            className={styles.stepHeading}
            tabIndex={-1}
            ref={headingRef}
          >
            Verifikasi identitas
          </h1>
          <p className={styles.stepIntro}>{recommendationCopy(tahunLulus)}</p>

          <fieldset className={styles.methods}>
            <legend className="visually-hidden">
              Pilih metode verifikasi identitas
            </legend>
            {methodOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = method === option.id;
              return (
                <label
                  key={option.id}
                  className={`${styles.methodCard} ${
                    isSelected ? styles.methodSelected : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="metode-verifikasi"
                    value={option.id}
                    className="visually-hidden"
                    checked={isSelected}
                    onChange={() => setMethod(option.id)}
                  />
                  <span className={styles.methodIcon} aria-hidden="true">
                    <Icon size={24} strokeWidth={2} />
                  </span>
                  <span>
                    <span className={styles.methodTitleRow}>
                      <span className={styles.methodTitle}>{option.title}</span>
                      {option.id === recommended ? (
                        <StatusBadge kind="info" label="Direkomendasikan" />
                      ) : null}
                      {isSelected ? (
                        <StatusBadge kind="success" label="Dipilih" />
                      ) : null}
                    </span>
                    <span
                      className={styles.methodDesc}
                      style={{ display: "block" }}
                    >
                      {option.description}
                    </span>
                    <span className={styles.methodEta}>{option.eta}</span>
                  </span>
                </label>
              );
            })}
          </fieldset>

          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => setStep(1)}>
              Kembali
            </Button>
            <Button variant="primary" onClick={() => setStep(3)}>
              Simpan dan lanjutkan
            </Button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section aria-labelledby="langkah-review">
          <h1
            id="langkah-review"
            className={styles.stepHeading}
            tabIndex={-1}
            ref={headingRef}
          >
            Review data
          </h1>
          <p className={styles.stepIntro}>
            Periksa kembali data Anda sebelum dikirim. Verifikasi identitas
            dijalankan setelah pendaftaran diterima.
          </p>

          <dl className={styles.reviewList}>
            <div className={styles.reviewRow}>
              <dt>Nama Lengkap</dt>
              <dd>{form.nama}</dd>
            </div>
            <div className={styles.reviewRow}>
              <dt>NIM</dt>
              <dd>
                <span className="mono">{form.nim}</span>
              </dd>
            </div>
            <div className={styles.reviewRow}>
              <dt>Program Studi</dt>
              <dd>{form.prodi}</dd>
            </div>
            <div className={styles.reviewRow}>
              <dt>Tahun Lulus</dt>
              <dd>{form.tahun}</dd>
            </div>
            <div className={styles.reviewRow}>
              <dt>Email</dt>
              <dd>{form.email}</dd>
            </div>
            <div className={styles.reviewRow}>
              <dt>Metode verifikasi</dt>
              <dd>{selectedMethod?.title}</dd>
            </div>
          </dl>

          <div className={styles.consent}>
            <div className="checkbox-row">
              <input
                type="checkbox"
                id="reg-consent"
                checked={consent}
                aria-describedby={
                  consentError ? "reg-consent-error" : undefined
                }
                onChange={(event) => {
                  setConsent(event.target.checked);
                  if (event.target.checked) {
                    setConsentError(null);
                  }
                }}
              />
              <label htmlFor="reg-consent">
                Saya menyatakan data di atas benar dan menyetujui pemrosesan
                data — termasuk dokumen identitas bila diperlukan — hanya
                untuk keperluan verifikasi keanggotaan dan pemilihan Forum
                Alumni.
              </label>
            </div>
            {consentError ? (
              <p className="field-error" id="reg-consent-error" role="alert">
                <CircleAlert size={16} strokeWidth={2} aria-hidden="true" />
                {consentError}
              </p>
            ) : null}
          </div>

          <div className={styles.actions}>
            <Button
              variant="secondary"
              onClick={() => setStep(2)}
              disabled={submitting}
            >
              Kembali
            </Button>
            <Button
              variant="primary"
              loading={submitting}
              loadingLabel="Mengirim data…"
              onClick={submitFinal}
            >
              Kirim pendaftaran
            </Button>
          </div>
        </section>
      ) : null}

      {step === 4 ? (
        <section aria-labelledby="langkah-selesai" className={styles.done}>
          <CircleCheck size={48} strokeWidth={2} aria-hidden="true" />
          <h1 id="langkah-selesai" tabIndex={-1} ref={headingRef}>
            Pendaftaran berhasil dikirim
          </h1>
          <StatusBadge kind="pending" label="Menunggu review" />
          <p>
            Kami sedang memproses verifikasi identitas Anda melalui jalur{" "}
            {selectedMethod?.title.toLowerCase()}. Status terbaru dikirimkan
            ke {form.email} dan dapat dipantau setelah masuk ke akun Anda.
          </p>
          <div className={styles.actions}>
            <Button href="/masuk" variant="primary">
              Masuk ke akun
            </Button>
            <Link href="/bantuan" className="btn btn-tertiary">
              <span>Lihat pertanyaan umum verifikasi</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
