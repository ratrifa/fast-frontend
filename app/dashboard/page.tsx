import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { election, electionPhase, phaseLabels } from "@/lib/config";
import { dashboardUser } from "@/lib/data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Dashboard alumni FAST: status verifikasi, partisipasi pemilihan, dan profil riwayat pendidikan.",
};

export default function DashboardPage() {
  const user = dashboardUser;

  return (
    <>
      <div className="page-head">
        <div className="container">
          <p className="kicker">Dashboard Alumni</p>
          <h1>Halo, {user.name}</h1>
          <p className="lead">
            Ringkasan status akun, partisipasi pemilihan, dan profil Anda.
          </p>
        </div>
      </div>

      <div className={`container ${styles.wrap}`}>
        <div className={styles.grid}>
          {/* Status verifikasi */}
          <section className="panel" aria-labelledby="verif-heading">
            <div className={styles.cardTitle}>
              <h2 id="verif-heading">Status verifikasi</h2>
              <StatusBadge kind="success" label="Terverifikasi" />
            </div>
            <dl className={styles.detailList}>
              <div>
                <dt>Metode</dt>
                <dd>{user.verificationMethod}</dd>
              </div>
              <div>
                <dt>Terverifikasi sejak</dt>
                <dd>{user.verifiedAt}</dd>
              </div>
            </dl>
            <p className={styles.note}>
              Anda tercatat dalam Daftar Pemilih Tetap (DPT) pemilihan 2026.
            </p>
          </section>

          {/* Partisipasi voting — tidak pernah menampilkan pilihan */}
          <section className="panel" aria-labelledby="vote-heading">
            <div className={styles.cardTitle}>
              <h2 id="vote-heading">Partisipasi pemilihan</h2>
              <StatusBadge kind="success" label="Sudah menggunakan hak suara" />
            </div>
            <dl className={styles.detailList}>
              <div>
                <dt>Suara diterima</dt>
                <dd>{user.voteReceivedAt}</dd>
              </div>
              <div>
                <dt>Kode referensi receipt</dt>
                <dd>
                  <span className={styles.refCode}>
                    {user.voteReferenceCode}
                  </span>
                </dd>
              </div>
            </dl>
            <p className={styles.note}>
              Sistem hanya mencatat bahwa Anda sudah memilih — pilihan Anda
              tidak tersimpan bersama identitas dan tidak dapat dilihat siapa
              pun.
            </p>
            <div className={styles.cardFoot}>
              <Link href="/bantuan" className="btn btn-tertiary">
                <span>Pelajari cara kerja keamanan suara</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Profil & riwayat pendidikan multi-jenjang */}
          <section className="panel" aria-labelledby="profil-heading">
            <div className={styles.cardTitle}>
              <h2 id="profil-heading">Profil</h2>
            </div>
            <dl className={styles.detailList}>
              <div>
                <dt>Nama</dt>
                <dd>{user.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Riwayat pendidikan</dt>
                <dd>
                  <ul className={styles.education}>
                    {user.education.map((record) => (
                      <li key={record.nim}>
                        <span>
                          <strong>{record.jenjang}</strong>
                          <span>
                            NIM <span className="mono">{record.nim}</span>
                          </span>
                        </span>
                        <span className={styles.eduYear}>
                          {record.tahunMasuk}–{record.tahunLulus}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            <p className={styles.note}>
              Profil multi-jenjang telah digabungkan — Anda tercatat sebagai
              satu pemilih.
            </p>
          </section>

          {/* Info pemilihan */}
          <section className="panel" aria-labelledby="pemilu-heading">
            <div className={styles.cardTitle}>
              <h2 id="pemilu-heading">Pemilihan 2026</h2>
              <StatusBadge
                kind={electionPhase === "voting" ? "success" : "info"}
                label={phaseLabels[electionPhase]}
              />
            </div>
            <p style={{ fontSize: 15 }}>{election.name}.</p>
            <p
              className={styles.note}
              style={{ display: "flex", gap: 8, alignItems: "center" }}
            >
              <CalendarClock size={16} strokeWidth={2} aria-hidden="true" />
              Voting berakhir {election.votingDeadline}
            </p>
            <div className={styles.cardFoot}>
              <Link href="/voting" className="btn btn-tertiary">
                <span>Lihat informasi pemilihan</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
