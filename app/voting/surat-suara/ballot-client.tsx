"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  CircleAlert,
  CircleCheck,
  Printer,
  UserRound,
} from "lucide-react";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import SecurityContextPanel from "@/components/SecurityContextPanel";
import Stepper from "@/components/Stepper";
import { election } from "@/lib/config";
import { candidates } from "@/lib/data";
import styles from "./page.module.css";

type BallotStep = 1 | 2 | 3 | 4;

const RECEIPT_TIMESTAMP = "16 Juli 2026, 19.42 WIB";

/** Kode referensi mock — tidak memuat dan tidak dapat diturunkan menjadi pilihan. */
function generateReferenceCode() {
  const charset = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const group = () =>
    Array.from(
      { length: 4 },
      () => charset[Math.floor(Math.random() * charset.length)],
    ).join("");
  return `FAST26-${group()}-${group()}-${group()}`;
}

const ballotSteps = [
  { label: "Pilih kandidat" },
  { label: "Review pilihan" },
  { label: "Konfirmasi final" },
];

export default function BallotClient() {
  const [step, setStep] = useState<BallotStep>(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectionError, setSelectionError] = useState<string | null>(null);
  const [acknowledged, setAcknowledged] = useState(false);
  const [ackError, setAckError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const submitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pindahkan fokus ke heading setiap ganti langkah (screen reader context).
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    return () => {
      if (submitTimer.current) {
        clearTimeout(submitTimer.current);
      }
    };
  }, []);

  const selected = candidates.find((pair) => pair.id === selectedId) ?? null;

  const goToReview = () => {
    if (!selected) {
      setSelectionError(
        "Pilih satu pasangan kandidat terlebih dahulu untuk melanjutkan.",
      );
      return;
    }
    setSelectionError(null);
    setStep(2);
  };

  const submitVote = () => {
    if (!acknowledged) {
      setAckError(
        "Centang pernyataan ini untuk menyatakan Anda memahami bahwa suara tidak dapat diubah.",
      );
      return;
    }
    setAckError(null);
    setSubmitting(true);
    // Mock pengiriman — backend voting-engine belum tersedia pada pass ini.
    submitTimer.current = setTimeout(() => {
      setReferenceCode(generateReferenceCode());
      setSubmitting(false);
      setStep(4);
    }, 1600);
  };

  /* ---------- Step 4: receipt full page (§E17) ---------- */
  if (step === 4) {
    return (
      <div className={`container ${styles.wrap}`}>
        <div className={styles.receipt}>
          <div className={styles.receiptHead}>
            <CircleCheck size={48} strokeWidth={2} aria-hidden="true" />
            <h1 tabIndex={-1} ref={headingRef} className="receipt-title">
              Suara berhasil diterima
            </h1>
            <p>
              Terima kasih telah berpartisipasi. Simpan kode referensi di bawah
              sebagai bukti bahwa suara Anda diterima sistem.
            </p>
          </div>

          <dl className={styles.receiptCard}>
            <div className={styles.receiptRow}>
              <dt>Kode referensi</dt>
              <dd>
                <span className={styles.refCode}>{referenceCode}</span>
              </dd>
            </div>
            <div className={styles.receiptRow}>
              <dt>Election ID</dt>
              <dd>
                <span className="mono">{election.id}</span>
              </dd>
            </div>
            <div className={styles.receiptRow}>
              <dt>Waktu diterima</dt>
              <dd>{RECEIPT_TIMESTAMP}</dd>
            </div>
            <div className={styles.receiptRow}>
              <dt>Pemilihan</dt>
              <dd>{election.name}</dd>
            </div>
          </dl>

          <div className={styles.receiptNote}>
            <Alert variant="info" title="Receipt ini tidak memuat pilihan Anda">
              Kode referensi sengaja tidak memuat dan tidak dapat diturunkan
              menjadi pilihan Anda, sehingga tidak dapat digunakan untuk
              membuktikan pilihan kepada pihak mana pun.
            </Alert>
          </div>

          <div className={styles.actions}>
            <Button
              variant="secondary"
              onClick={() => window.print()}
            >
              <Printer size={20} strokeWidth={2} aria-hidden="true" />
              Cetak receipt
            </Button>
            <Link href="/bantuan" className="btn btn-tertiary">
              <span>Pelajari proses audit publik</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link href="/dashboard" className="btn btn-tertiary">
              <span>Lihat status partisipasi di dashboard</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`container ${styles.wrap}`}>
      {/* Deadline sesi & voting selalu terlihat (§6.2) */}
      <p className={styles.sessionBar}>
        <CalendarClock size={20} strokeWidth={2} aria-hidden="true" />
        <span>
          Voting berakhir {election.votingDeadline} ·{" "}
          {election.votingDeadlineRelative}. Sesi Anda tetap aktif selama
          surat suara ini terbuka.
        </span>
      </p>

      <Stepper
        ariaLabel="Langkah pengisian surat suara"
        steps={ballotSteps}
        current={step - 1}
      />

      {step === 1 ? (
        <section aria-labelledby="langkah-pilih">
          <h1
            id="langkah-pilih"
            className={styles.stepHeading}
            tabIndex={-1}
            ref={headingRef}
          >
            Pilih satu pasangan kandidat
          </h1>
          <p className={styles.stepIntro}>
            Seluruh area kartu dapat dipilih. Anda masih dapat mengubah
            pilihan pada langkah review sebelum suara dikirim.
          </p>

          <fieldset className={styles.choices}>
            <legend className="visually-hidden">
              Pasangan kandidat Ketua Umum dan Wakil Ketua Umum
            </legend>
            {candidates.map((pair) => {
              const isSelected = pair.id === selectedId;
              return (
                <label
                  key={pair.id}
                  className={`${styles.choiceCard} ${
                    isSelected ? styles.choiceSelected : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="kandidat"
                    value={pair.id}
                    className="visually-hidden"
                    checked={isSelected}
                    onChange={() => {
                      setSelectedId(pair.id);
                      setSelectionError(null);
                    }}
                  />
                  <span className={styles.choiceNumber}>
                    Nomor urut {pair.number}
                  </span>
                  {[
                    { role: "Calon Ketua Umum", ...pair.ketua },
                    { role: "Calon Wakil Ketua Umum", ...pair.wakil },
                  ].map((person) => (
                    <span key={person.name} className={styles.choicePerson}>
                      <span className={styles.choiceAvatar} aria-hidden="true">
                        <UserRound size={28} strokeWidth={1.5} />
                      </span>
                      <span>
                        <span className={styles.choiceRole}>
                          {person.role}
                        </span>
                        <span className={styles.choiceName} style={{ display: "block" }}>
                          {person.name}
                        </span>
                        <span
                          className={styles.choiceBackground}
                          style={{ display: "block" }}
                        >
                          {person.background}
                        </span>
                      </span>
                    </span>
                  ))}
                  {isSelected ? (
                    <span className={styles.selectedFlag}>
                      <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                      Dipilih
                    </span>
                  ) : (
                    <span className={styles.unselectedHint}>
                      Pilih pasangan ini
                    </span>
                  )}
                </label>
              );
            })}
          </fieldset>

          {selectionError ? (
            <p className={styles.groupError} role="alert">
              <CircleAlert size={20} strokeWidth={2} aria-hidden="true" />
              {selectionError}
            </p>
          ) : null}

          <div className={styles.actions}>
            <Button variant="primary" onClick={goToReview}>
              Lanjut ke review pilihan
            </Button>
          </div>
        </section>
      ) : null}

      {step === 2 && selected ? (
        <section aria-labelledby="langkah-review">
          <h1
            id="langkah-review"
            className={styles.stepHeading}
            tabIndex={-1}
            ref={headingRef}
          >
            Review pilihan Anda
          </h1>
          <p className={styles.stepIntro}>
            Periksa kembali pilihan Anda. Suara belum dikirim pada langkah
            ini.
          </p>

          <div className={styles.reviewCard}>
            <p className={styles.reviewLabel}>Pilihan Anda</p>
            <p className={styles.reviewNumber}>
              Nomor urut {selected.number}
            </p>
            <p className={styles.reviewNames}>
              {selected.ketua.name} (Calon Ketua Umum)
              <br />
              {selected.wakil.name} (Calon Wakil Ketua Umum)
            </p>
          </div>

          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => setStep(1)}>
              Ubah pilihan
            </Button>
            <Button variant="primary" onClick={() => setStep(3)}>
              Lanjut ke konfirmasi
            </Button>
          </div>
        </section>
      ) : null}

      {step === 3 && selected ? (
        <section aria-labelledby="langkah-konfirmasi">
          <h1
            id="langkah-konfirmasi"
            className={styles.stepHeading}
            tabIndex={-1}
            ref={headingRef}
          >
            Konfirmasi final
          </h1>
          <p className={styles.stepIntro}>
            Setelah dikirim, suara Anda bersifat final. Baca konteks keamanan
            di bawah sebelum mengirim.
          </p>

          <div className={styles.confirmStack}>
            <div className={styles.reviewCard}>
              <p className={styles.reviewLabel}>Suara yang akan dikirim</p>
              <p className={styles.reviewNumber}>
                Nomor urut {selected.number}
              </p>
              <p className={styles.reviewNames}>
                {selected.ketua.name} &amp; {selected.wakil.name}
              </p>
            </div>

            <Alert
              variant="critical"
              title="Suara tidak dapat diubah setelah dikirim"
            >
              Pastikan pilihan Anda sudah benar. Sistem tidak dapat
              membatalkan, mengubah, atau menerima ulang suara yang telah
              dikirim.
            </Alert>

            <div>
              <div className="checkbox-row">
                <input
                  type="checkbox"
                  id="pernyataan-final"
                  checked={acknowledged}
                  aria-describedby={
                    ackError ? "pernyataan-final-error" : undefined
                  }
                  onChange={(event) => {
                    setAcknowledged(event.target.checked);
                    if (event.target.checked) {
                      setAckError(null);
                    }
                  }}
                />
                <label htmlFor="pernyataan-final">
                  Saya memahami bahwa suara yang telah dikirim bersifat final
                  dan tidak dapat diubah.
                </label>
              </div>
              {ackError ? (
                <p
                  className="field-error"
                  id="pernyataan-final-error"
                  role="alert"
                >
                  <CircleAlert size={16} strokeWidth={2} aria-hidden="true" />
                  {ackError}
                </p>
              ) : null}
            </div>

            <SecurityContextPanel />
          </div>

          <div className={styles.actions}>
            <Button
              variant="secondary"
              onClick={() => setStep(2)}
              disabled={submitting}
            >
              Kembali ke review
            </Button>
            <Button
              variant="secure"
              cta
              loading={submitting}
              loadingLabel="Mengirim suara…"
              onClick={submitVote}
            >
              Kirim suara saya
            </Button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
