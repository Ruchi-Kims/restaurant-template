"use client";
import Link from "next/link";
import { config } from "@/config/restaurant.config";
import { theme } from "@/themes";

export default function Home() {
  return (
    <div style={{ backgroundColor: theme.bg, color: theme.text }}>

      {/* Hero */}
      <section
        className="relative text-center py-24 md:py-40 px-6 md:px-8 overflow-hidden"
        style={{ borderBottom: `1px solid ${theme.border}` }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('${config.images.hero}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10">
          <p className="uppercase text-sm md:text-lg mb-4 md:mb-6 tracking-[0.4em]"
            style={{ color: theme.primary }}>
            Une expérience unique
          </p>
          <h1 className="text-3xl md:text-7xl font-serif font-bold mb-4 md:mb-8 leading-tight text-white">
            {config.slogan}
          </h1>
          <p className="text-base md:text-2xl mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#d1d5db" }}>
            {config.description}
          </p>
          <Link
            href="/menu"
            className="px-8 md:px-12 py-3 md:py-4 rounded-full uppercase tracking-widest text-sm md:text-lg hover:scale-110 transition-all duration-300 inline-block font-semibold"
            style={{
              border: `2px solid ${theme.primary}`,
              color: theme.primary,
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.backgroundColor = theme.primary;
              (e.target as HTMLElement).style.color = "#000";
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.backgroundColor = "transparent";
              (e.target as HTMLElement).style.color = theme.primary;
            }}
          >
            Découvrir le Menu
          </Link>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-24 px-8" style={{ backgroundColor: theme.bgSection }}>
        <div className="w-full px-6 text-center">
          <p className="uppercase text-xl mb-4 tracking-[0.4em]" style={{ color: theme.primary }}>
            Notre Promesse
          </p>
          <h2 className="text-5xl font-serif font-bold mb-16" style={{ color: theme.text }}>
            Pourquoi nous choisir ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
            {[
              { icon: "👨‍🍳", titre: "Chefs Experts", texte: "Une équipe passionnée avec 20 ans d'expérience internationale" },
              { icon: "🌍", titre: "Saveurs du Monde", texte: "Des recettes authentiques venues des quatre coins du globe" },
              { icon: "⭐", titre: "Excellence", texte: "Noté 5 étoiles par nos clients depuis 10 ans" },
              { icon: "❤️", titre: "Ambiance Unique", texte: "Un cadre raffiné et chaleureux pour tous vos moments précieux" },
            ].map((item) => (
              <div
                key={item.titre}
                className="relative rounded-2xl overflow-hidden h-80 group cursor-pointer"
                style={{
                  backgroundImage: `url('${config.images.hero}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black opacity-55 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
                  <div className="text-5xl mb-5">{item.icon}</div>
                  <h3 className="uppercase tracking-widest text-sm mb-3 font-semibold" style={{ color: theme.primary }}>
                    {item.titre}
                  </h3>
                  <p className="text-gray-200 text-sm leading-relaxed">{item.texte}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-24 px-8" style={{ backgroundColor: theme.bg }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase text-xl mb-4 tracking-[0.4em]" style={{ color: theme.primary }}>
            Notre Histoire
          </p>
          <h2 className="text-5xl font-serif font-bold mb-12" style={{ color: theme.text }}>
            Pourquoi {config.nom} ?
          </h2>
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px w-24" style={{ backgroundColor: theme.border }}></div>
            <span style={{ color: theme.primary }}>✦</span>
            <div className="h-px w-24" style={{ backgroundColor: theme.border }}></div>
          </div>
          <p className="text-lg leading-relaxed mb-8" style={{ color: theme.textMuted }}>
            {config.description}. Notre chef fondateur, après avoir voyagé dans plus de 30 pays,
            a voulu réunir le meilleur de chaque cuisine dans un seul endroit raffiné.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {config.chiffres.map((c) => (
              <div key={c.label} className="p-8 text-center rounded-xl"
                style={{ border: `1px solid ${theme.border}` }}>
                <p className="text-5xl font-serif font-bold mb-2" style={{ color: theme.primary }}>
                  {c.valeur}
                </p>
                <p className="uppercase tracking-widest text-xs" style={{ color: theme.textMuted }}>
                  {c.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className="relative py-24 px-8 text-center"
        style={{
          backgroundImage: `url('${config.images.reservation}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>
        <div className="relative z-10">
          <p className="uppercase text-sm mb-4 tracking-[0.4em]" style={{ color: theme.primary }}>
            Réservez dès maintenant
          </p>
          <h2 className="text-5xl font-serif font-bold text-white mb-6">
            Une table vous attend
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
            Offrez-vous une expérience culinaire inoubliable.<br />
            Réservez votre table en quelques clics.
          </p>
          <Link
            href="/reservation"
            className="px-12 py-4 rounded-full uppercase tracking-widest text-lg hover:scale-110 hover:text-black transition-all duration-300 inline-block font-semibold"
            style={{ border: `2px solid ${theme.primary}`, color: theme.primary }}
          >
            Réserver une table
          </Link>
        </div>
      </section>

    </div>
  );
}