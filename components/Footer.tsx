"use client";
import Link from "next/link";
import { config } from "@/config/restaurant.config";
import { theme } from "@/themes";

export default function Footer() {
  return (
    <footer
      className="text-white"
      style={{ backgroundColor: theme.bgSection, borderTop: `1px solid ${theme.border}` }}
    >
      <div className="max-w-6xl mx-auto px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Colonne 1 — Logo & Description */}
        <div>
          <h2 className="text-2xl font-serif font-bold tracking-widest mb-2" style={{ color: theme.primary }}>
            ✦ {config.nom.toUpperCase()}
          </h2>
          <div className="h-px w-16 mb-5" style={{ backgroundColor: theme.border }}></div>
          <p className="text-sm leading-relaxed mb-8" style={{ color: theme.textMuted }}>
            {config.description}
          </p>

          {/* Réseaux sociaux */}
          <p className="uppercase tracking-widest text-xs mb-4" style={{ color: theme.primary }}>
            Suivez-nous
          </p>
          <div className="flex gap-3">
            {config.reseaux.facebook && (
              <a href={config.reseaux.facebook} target="_blank"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: "#1877F2" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
            )}
            {config.reseaux.instagram && (
              <a href={config.reseaux.instagram} target="_blank"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                style={{ background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
            )}
            {config.reseaux.twitter && (
              <a href={config.reseaux.twitter} target="_blank"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: "#000000", border: "1px solid #333" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            )}
            {config.reseaux.tiktok && (
              <a href={config.reseaux.tiktok} target="_blank"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: "#010101", border: "1px solid #333" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Colonne 2 — Navigation */}
        <div>
          <h3 className="uppercase tracking-widest text-xs mb-2" style={{ color: theme.primary }}>
            ✦ Navigation
          </h3>
          <div className="h-px w-16 mb-8" style={{ backgroundColor: theme.border }}></div>
          <ul className="space-y-4">
            {[
              { label: "Accueil", href: "/" },
              { label: "Notre Menu", href: "/menu" },
              { label: "À Propos", href: "/apropos" },
              { label: "Réservation", href: "/reservation" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <li key={link.href} className="flex items-center gap-3 group">
                <span className="text-xs group-hover:translate-x-1 transition-transform duration-300"
                  style={{ color: theme.border }}>▶</span>
                <Link href={link.href}
                  className="text-sm transition duration-300 hover:opacity-100"
                  style={{ color: theme.textMuted }}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne 3 — Infos */}
        <div>
          <h3 className="uppercase tracking-widest text-xs mb-2" style={{ color: theme.primary }}>
            ✦ Informations
          </h3>
          <div className="h-px w-16 mb-8" style={{ backgroundColor: theme.border }}></div>
          <ul className="space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-base mt-0.5" style={{ color: theme.primary }}>📍</span>
              <div>
                <p className="uppercase tracking-widest text-xs mb-1" style={{ color: theme.primary }}>Adresse</p>
                <span style={{ color: theme.textMuted }}>{config.adresse}</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-base" style={{ color: theme.primary }}>📞</span>
              <div>
                <p className="uppercase tracking-widest text-xs mb-1" style={{ color: theme.primary }}>Téléphone</p>
                <span style={{ color: theme.textMuted }}>{config.telephone}</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-base" style={{ color: theme.primary }}>✉️</span>
              <div>
                <p className="uppercase tracking-widest text-xs mb-1" style={{ color: theme.primary }}>Email</p>
                <span style={{ color: theme.textMuted }}>{config.email}</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-base" style={{ color: theme.primary }}>🕐</span>
              <div>
                <p className="uppercase tracking-widest text-xs mb-1" style={{ color: theme.primary }}>Horaires</p>
                <span style={{ color: theme.textMuted }}>
                  {config.horaires.semaine}<br />{config.horaires.weekend}
                </span>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Ligne dorée */}
      <div className="max-w-6xl mx-auto px-10">
        <div className="h-px" style={{ background: `linear-gradient(to right, transparent, ${theme.border}, transparent)` }}></div>
      </div>

      {/* Copyright */}
      <div className="py-6 text-center">
        <p className="text-xs tracking-widest uppercase" style={{ color: theme.textMuted }}>
          © {new Date().getFullYear()} {config.nom} &nbsp;✦&nbsp; Tous droits réservés
        </p>
      </div>

    </footer>
  );
}