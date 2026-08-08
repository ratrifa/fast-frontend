import type { Metadata } from "next";
import { CalendarClock, CircleCheck, UserRound } from "lucide-react";
import Button from "@/components/Button";
import StatusBadge, { type BadgeKind } from "@/components/StatusBadge";
import Stepper from "@/components/Stepper";
import {
  election,
  electionPhase,
  phaseLabels,
  phaseTimeline,
  type ElectionPhase,
} from "@/lib/config";
import { candidates } from "@/lib/data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Voting",
  description:
    "Informasi Pemilihan Ketua Umum Forum Alumni Telkom University 2026: status pemilihan, timeline, kandidat, dan tata cara memberikan suara.",
};

const badgeByPhase: Record<ElectionPhase, BadgeKind> = {
  "pra-registrasi": "neutral",
  registrasi: "info",
  dps: "warning",
  voting: "success",
  penghitungan: "pending",
  hasil: "success",
};

const statusCopyByPhase: Record<ElectionPhase, string> = {
  "pra-registrasi":
    "Pemilihan belum dimulai. Kenali prosesnya dan persiapkan data alumni Anda sebelum registrasi dibuka.",
  registrasi:
    "Registrasi dan verifikasi sedang dibuka. Selesaikan verifikasi agar Anda tercatat sebagai pemilih.",
  dps:
    "Daftar Pemilih Sementara telah diumumkan. Periksa status Anda dan ajukan koreksi bila diperlukan.",
  voting:
    "Periode voting sedang berlangsung. Suara Anda rahasia, dihitung sekali, dan seluruh proses tercatat untuk audit.",
  penghitungan:
    "Voting telah ditutup. Penghitungan berlangsung dengan otorisasi dua kunci terpisah dan tercatat pada audit log.",
  hasil:
    "Hasil resmi telah diterbitkan bersama ringkasan audit dan tingkat partisipasi pemilih.",
};

export default function VotingPage() {
  const currentPhaseIndex = phaseTimeline.findIndex(
    (item) => item.key === electionPhase,
  );
  const isVotingActive = electionPhase === "voting";

  return (
    <>
      <div className="page-head">
        <div className="container">
          <p className="kicker">Pemilihan 2026</p>
          <h1>Voting</h1>
          <p className="lead">{election.name}.</p>
        </div>
      </div>

      <div className={`container ${styles.wrap}`}>
        {/* Status fase */}
        <section aria-labelledby="status-pemilihan">
          <div className={styles.statusCard}>
            <div>
              <StatusBadge
                kind={badgeByPhase[electionPhase]}
                label={phaseLabels[electionPhase]}
              />
              <h2 id="status-pemilihan">Status pemilihan saat ini</h2>
              <p>{statusCopyByPhase[electionPhase]}</p>
              <p className={styles.deadline}>
                <CalendarClock size={20} strokeWidth={2} aria-hidden="true" />
                Voting: {election.votingStart} – {election.votingDeadline}
              </p>
            </div>
            {isVotingActive ? (
              <Button href="/voting/surat-suara" variant="primary" cta>
                Masuk untuk memilih
              </Button>
            ) : (
              <Button href="/bantuan" variant="secondary">
                Pelajari prosesnya
              </Button>
            )}
          </div>
        </section>

        {/* Timeline 6 fase */}
        <section aria-labelledby="timeline-heading">
          <h2 id="timeline-heading" className={styles.sectionTitle}>
            Timeline pemilihan
          </h2>
          <Stepper
            ariaLabel="Tahapan pemilihan 2026"
            current={currentPhaseIndex}
            steps={phaseTimeline.map((item) => ({
              label: item.label,
              status: item.period,
            }))}
          />
        </section>

        {/* Kandidat — visual weight setara, tanpa popularity/vote count */}
        <section aria-labelledby="kandidat-heading">
          <h2 id="kandidat-heading" className={styles.sectionTitle}>
            Pasangan kandidat
          </h2>
          <div className={styles.candidates}>
            {candidates.map((pair) => (
              <article key={pair.id} className={styles.candidate}>
                <span className={styles.candidateNumber}>
                  Nomor urut {pair.number}
                </span>
                {[
                  { role: "Calon Ketua Umum", ...pair.ketua },
                  { role: "Calon Wakil Ketua Umum", ...pair.wakil },
                ].map((person) => (
                  <div key={person.name} className={styles.pair}>
                    {/* Placeholder foto resmi: avatar geometris netral */}
                    <span className={styles.avatar} aria-hidden="true">
                      <UserRound size={32} strokeWidth={1.5} />
                    </span>
                    <div className={styles.person}>
                      <p className={styles.personRole}>{person.role}</p>
                      <p className={styles.personName}>{person.name}</p>
                      <p className={styles.personBackground}>
                        {person.background}
                      </p>
                    </div>
                  </div>
                ))}
                <p className={styles.vision}>{pair.vision}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Aturan */}
        <section aria-labelledby="aturan-heading" className={styles.rules}>
          <h2 id="aturan-heading" className={styles.sectionTitle}>
            Ketentuan pemberian suara
          </h2>
          <div className="panel">
            <ul>
              <li>
                <CircleCheck size={20} strokeWidth={2} aria-hidden="true" />
                Hanya alumni yang tercatat dalam DPT ({election.dptCount}{" "}
                pemilih) yang dapat memberikan suara, masing-masing satu kali.
              </li>
              <li>
                <CircleCheck size={20} strokeWidth={2} aria-hidden="true" />
                Suara bersifat rahasia: dienkripsi berlapis dan disimpan
                terpisah dari identitas pemilih.
              </li>
              <li>
                <CircleCheck size={20} strokeWidth={2} aria-hidden="true" />
                Suara yang telah dikirim bersifat final dan tidak dapat
                diubah. Sistem meminta konfirmasi eksplisit sebelum pengiriman.
              </li>
              <li>
                <CircleCheck size={20} strokeWidth={2} aria-hidden="true" />
                Perolehan suara tidak ditampilkan selama periode berlangsung.
                Hasil hanya dibuka setelah voting berakhir, dengan dua kunci
                yang dipegang pihak berbeda.
              </li>
            </ul>
          </div>
        </section>

        {isVotingActive ? (
          <section className={styles.ctaRow} aria-label="Mulai memilih">
            <Button href="/voting/surat-suara" variant="primary" cta>
              Masuk untuk memilih
            </Button>
            <p className={styles.deadline}>
              <CalendarClock size={20} strokeWidth={2} aria-hidden="true" />
              Berakhir {election.votingDeadline} ·{" "}
              {election.votingDeadlineRelative}
            </p>
          </section>
        ) : null}
      </div>
    </>
  );
}
