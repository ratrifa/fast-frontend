"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CircleHelp, Mail, Menu, X } from "lucide-react";
import { electionPhase } from "@/lib/config";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/berita", label: "Berita" },
  { href: "/direktori", label: "Direktori Alumni" },
  { href: "/voting", label: "Voting" },
  { href: "/tentang", label: "Tentang FAST" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Double-header publik (§5.0): Tel-U Red utility bar (46px, tidak sticky)
 * di atas white sticky navigation dengan red active underline 4px.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Tutup menu mobile saat sebuah tautan dipilih.
  const closeMenu = () => setMenuOpen(false);

  const votingActive = electionPhase === "voting";

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span className="topbar-label">Forum Alumni Telkom University</span>
          <div className="topbar-links">
            <a href="mailto:halo@fast.telkomuniversity.ac.id">
              <Mail size={16} strokeWidth={2} aria-hidden="true" />
              <span>Kontak</span>
            </a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav">
          <Link
            href="/"
            className="brand brand-header"
            aria-label="Telkom University — Beranda"
          >
            <Image
              className="brand-header-logo"
              src="/telkom-university-logo.png"
              alt="Telkom University"
              width={4192}
              height={1467}
              priority
            />
          </Link>

          <nav className="nav-links" aria-label="Navigasi utama">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
                {item.href === "/voting" && votingActive ? (
                  <span className="nav-active-flag">Aktif</span>
                ) : null}
              </Link>
            ))}
          </nav>

          <div className="nav-utility">
            <Link href="/bantuan" className="nav-help">
              <CircleHelp size={20} strokeWidth={2} aria-hidden="true" />
              Bantuan
            </Link>
            <Link href="/masuk" className="btn btn-secondary">
              <span>Masuk</span>
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X size={24} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu size={24} strokeWidth={2} aria-hidden="true" />
              )}
              <span className="visually-hidden">
                {menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              </span>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav className="mobile-nav" id="menu-mobile" aria-label="Navigasi utama">
            <ul className="container">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={
                      isActive(pathname, item.href) ? "page" : undefined
                    }
                  >
                    {item.label}
                    {item.href === "/voting" && votingActive ? (
                      <span className="nav-active-flag">Aktif</span>
                    ) : null}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/bantuan"
                  onClick={closeMenu}
                  aria-current={isActive(pathname, "/bantuan") ? "page" : undefined}
                >
                  Bantuan
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
