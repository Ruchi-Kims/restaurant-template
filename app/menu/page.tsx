"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { config } from "@/config/restaurant.config";
import { theme } from "@/themes";

const tagColors: Record<string, string> = {
  "Végétarien": "background:#0d2d1a; color:#4ade80;",
  "Signature": "background:#2d1f00; color:#f5c842;",
  "Chef's pick": "background:#1e1040; color:#a78bfa;",
  "Best-seller": "background:#2d1010; color:#f87171;",
  "Classique": "background:#222; color:#9ca3af;",
};

function AnimatedCard({ children, delay }: { children: React.ReactNode; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-12");
          }, delay);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="opacity-0 translate-y-12 transition-all duration-700 ease-out">
      {children}
    </div>
  );
}

export default function Menu() {
  return (
    <div
      className="relative text-white min-h-screen py-20 px-8"
      style={{
        backgroundImage: `url('${config.images.hero}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-80"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Titre */}
        <p className="uppercase text-sm text-center mb-4 tracking-[0.4em]"
          style={{ color: theme.primary }}>
          Notre Sélection
        </p>
        <h1 className="text-5xl font-serif font-bold text-center mb-4 text-white">
          Le Menu
        </h1>
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-px w-24" style={{ backgroundColor: theme.border }}></div>
          <span style={{ color: theme.primary }}>✦</span>
          <div className="h-px w-24" style={{ backgroundColor: theme.border }}></div>
        </div>

        {/* Catégories */}
        {config.menu.map((categorie) => (
          <div key={categorie.categorie} className="mb-20">

            {/* Titre catégorie */}
            <div className="flex items-center gap-4 mb-10">
              <div className="h-px flex-1 opacity-30" style={{ backgroundColor: theme.border }}></div>
              <h2 className="uppercase tracking-widest text-base font-semibold"
                style={{ color: theme.primary }}>
                {categorie.categorie}
              </h2>
              <div className="h-px flex-1 opacity-30" style={{ backgroundColor: theme.border }}></div>
            </div>

            {/* Plats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {categorie.items.map((plat, index) => (
                <AnimatedCard key={plat.nom} delay={index * 100}>
                  <div
                    className="group rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300"
                    style={{ backgroundColor: theme.bgCard }}
                  >
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={plat.image}
                        alt={plat.nom}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60"></div>
                      {/* Tag */}
                      <span
                        className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full font-medium"
                        style={Object.fromEntries(
                          (tagColors[plat.tag] || "background:#222;color:#9ca3af;")
                            .split(";")
                            .filter(Boolean)
                            .map(s => s.split(":"))
                        )}
                      >
                        {plat.tag}
                      </span>
                    </div>

                    {/* Infos */}
                    <div className="p-5">
                      <h3
                        className="font-serif font-semibold text-lg mb-2 group-hover:transition-colors duration-300"
                        style={{ color: theme.text }}
                      >
                        {plat.nom}
                      </h3>
                      <p className="text-xs leading-relaxed mb-4" style={{ color: theme.textMuted }}>
                        {plat.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xl" style={{ color: theme.primary }}>
                          {plat.prix}
                        </span>
                        <Link
                          href="/reservation"
                          className="text-xs uppercase tracking-widest transition-colors duration-300"
                          style={{ color: theme.textMuted }}
                        >
                          Réserver →
                        </Link>
                      </div>
                    </div>

                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}