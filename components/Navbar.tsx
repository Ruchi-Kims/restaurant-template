"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { config } from "@/config/restaurant.config";
import { theme } from "@/themes";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Accueil", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "À Propos", href: "/apropos" },
    { label: "Réservation", href: "/reservation" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className="text-white px-6 md:px-10 py-5 flex justify-between items-center relative z-50"
      style={{ backgroundColor: theme.bg, borderBottom: `1px solid ${theme.border}` }}
    >
      {/* Logo */}
      <Link
        href="/"
        className="text-xl md:text-2xl font-serif font-bold tracking-widest transition"
        style={{ color: theme.primary }}
      >
        ✦ {config.nom.toUpperCase()}
      </Link>

      {/* Liens desktop */}
      <ul className="hidden md:flex gap-10 text-sm tracking-widest uppercase">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition pb-1"
              style={{
                color: pathname === link.href ? theme.primary : theme.text,
                borderBottom: pathname === link.href ? `2px solid ${theme.primary}` : "2px solid transparent",
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Burger mobile */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="block w-6 h-0.5 transition-all duration-300"
          style={{ backgroundColor: theme.primary, transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none" }}></span>
        <span className="block w-6 h-0.5 transition-all duration-300"
          style={{ backgroundColor: theme.primary, opacity: menuOpen ? 0 : 1 }}></span>
        <span className="block w-6 h-0.5 transition-all duration-300"
          style={{ backgroundColor: theme.primary, transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none" }}></span>
      </button>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 w-full flex flex-col items-center py-6 gap-6 md:hidden z-50"
          style={{ backgroundColor: theme.bg, borderBottom: `1px solid ${theme.border}` }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm uppercase tracking-widest transition"
              style={{ color: pathname === link.href ? theme.primary : theme.text }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}