"use client";
import { config } from "@/config/restaurant.config";
import { theme } from "@/themes";

export default function Apropos() {
  return (
    <div
      className="relative text-white min-h-screen"
      style={{
        backgroundImage: `url('${config.images.apropos}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-75"></div>

      <div className="relative z-10 max-w-4xl mx-auto py-20 px-8">

        {/* Titre */}
        <p className="uppercase text-sm text-center mb-4 tracking-[0.4em]"
          style={{ color: theme.primary }}>
          Notre Histoire
        </p>
        <h1 className="text-4xl font-serif font-bold text-center mb-16 text-white">
          À Propos
        </h1>

        {/* Histoire */}
        <div className="p-10 mb-12 rounded-xl" style={{ backgroundColor: "rgba(0,0,0,0.55)" }}>
          <h2 className="uppercase tracking-widest text-xs mb-6" style={{ color: theme.primary }}>
            ✦ Notre Histoire
          </h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: theme.textMuted }}>
            {config.description}. Notre chef fondateur, après avoir voyagé dans plus de 30 pays,
            a voulu réunir le meilleur de chaque cuisine dans un seul endroit raffiné.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: theme.textMuted }}>
            Aujourd'hui, {config.nom} est devenu une référence gastronomique,
            alliant authenticité et modernité dans chaque assiette.
          </p>
        </div>

        {/* Chiffres clés */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {config.chiffres.map((c) => (
            <div key={c.label} className="p-8 text-center rounded-xl"
              style={{ backgroundColor: "rgba(0,0,0,0.55)" }}>
              <p className="text-5xl font-serif font-bold mb-2" style={{ color: theme.primary }}>
                {c.valeur}
              </p>
              <p className="uppercase tracking-widest text-xs" style={{ color: theme.textMuted }}>
                {c.label}
              </p>
            </div>
          ))}
        </div>

        {/* Équipe */}
        <div className="p-10 rounded-xl" style={{ backgroundColor: "rgba(0,0,0,0.55)" }}>
          <h2 className="uppercase tracking-widest text-xs mb-8" style={{ color: theme.primary }}>
            ✦ Notre Équipe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.equipe.map((membre) => (
              <div key={membre.nom} className="text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                  <img
                    src={membre.image}
                    alt={membre.nom}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold mb-1 text-white">{membre.nom}</h3>
                <p className="uppercase tracking-widest text-xs mb-3" style={{ color: theme.primary }}>
                  {membre.poste}
                </p>
                <p className="text-sm" style={{ color: theme.textMuted }}>
                  {membre.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}