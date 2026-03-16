"use client";
import { useState } from "react";
import { config } from "@/config/restaurant.config";
import { theme } from "@/themes";

export default function Reservation() {
  const [form, setForm] = useState({
    nom: "", telephone: "", date: "", heure: "", personnes: "2", message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nom.trim()) newErrors.nom = "Le nom est obligatoire";
    if (!form.telephone.trim()) newErrors.telephone = "Le téléphone est obligatoire";
    if (!form.date) newErrors.date = "La date est obligatoire";
    if (!form.heure) newErrors.heure = "L'heure est obligatoire";
    return newErrors;
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setStatus(data.success ? "success" : "error");
      if (data.success) setForm({ nom: "", telephone: "", date: "", heure: "", personnes: "2", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className="relative text-white min-h-screen py-20 px-8"
      style={{
        backgroundImage: `url('${config.images.reservation}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-75"></div>

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* Titre */}
        <p className="uppercase text-sm text-center mb-4 tracking-[0.4em]"
          style={{ color: theme.primary }}>
          Réservez votre table
        </p>
        <h1 className="text-4xl font-serif font-bold text-center mb-16 text-white">
          Réservation
        </h1>

        <div className="rounded-xl p-10 space-y-6" style={{ backgroundColor: "rgba(0,0,0,0.82)" }}>

          {/* Nom */}
          <div>
            <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
              Nom & Prénom <span className="text-red-400">*</span>
            </label>
            <input
              name="nom" value={form.nom} onChange={handleChange}
              type="text" placeholder="Jean Dupont"
              className="w-full bg-transparent border border-gray-700 text-white px-4 py-3 text-sm focus:outline-none transition"
              style={{ borderColor: errors.nom ? "#ef4444" : undefined }}
            />
            {errors.nom && <p className="text-red-400 text-xs mt-1">⚠️ {errors.nom}</p>}
          </div>

          {/* Téléphone */}
          <div>
            <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
              Téléphone <span className="text-red-400">*</span>
            </label>
            <input
              name="telephone" value={form.telephone} onChange={handleChange}
              type="tel" placeholder="+33 6 12 34 56 78"
              className="w-full bg-transparent border border-gray-700 text-white px-4 py-3 text-sm focus:outline-none transition"
              style={{ borderColor: errors.telephone ? "#ef4444" : undefined }}
            />
            {errors.telephone && <p className="text-red-400 text-xs mt-1">⚠️ {errors.telephone}</p>}
          </div>

          {/* Date & Heure */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
                Date <span className="text-red-400">*</span>
              </label>
              <input
                name="date" value={form.date} onChange={handleChange}
                type="date"
                className="w-full bg-transparent border border-gray-700 text-white px-4 py-3 text-sm focus:outline-none transition"
                style={{ borderColor: errors.date ? "#ef4444" : undefined }}
              />
              {errors.date && <p className="text-red-400 text-xs mt-1">⚠️ {errors.date}</p>}
            </div>
            <div>
              <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
                Heure <span className="text-red-400">*</span>
              </label>
              <input
                name="heure" value={form.heure} onChange={handleChange}
                type="time"
                className="w-full bg-transparent border border-gray-700 text-white px-4 py-3 text-sm focus:outline-none transition"
                style={{ borderColor: errors.heure ? "#ef4444" : undefined }}
              />
              {errors.heure && <p className="text-red-400 text-xs mt-1">⚠️ {errors.heure}</p>}
            </div>
          </div>

          {/* Nombre de personnes */}
          <div>
            <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
              Nombre de personnes
            </label>
            <select
              name="personnes" value={form.personnes} onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 text-sm focus:outline-none transition"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>{n} personne{n > 1 ? "s" : ""}</option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
              Message / Demande spéciale
            </label>
            <textarea
              name="message" value={form.message} onChange={handleChange}
              rows={4} placeholder="Allergie, anniversaire, demande particulière..."
              className="w-full bg-transparent border border-gray-700 text-white px-4 py-3 text-sm focus:outline-none transition resize-none"
            />
          </div>

          <p className="text-xs" style={{ color: theme.textMuted }}>
            <span className="text-red-400">*</span> Champs obligatoires
          </p>

          <button
            onClick={handleSubmit}
            disabled={status === "loading"}
            className="w-full py-4 rounded-full uppercase tracking-widest text-sm transition-all duration-300 disabled:opacity-50 hover:scale-105"
            style={{ border: `2px solid ${theme.primary}`, color: theme.primary }}
          >
            {status === "loading" ? "Envoi en cours..." : "Confirmer la Réservation"}
          </button>

          {status === "success" && (
            <p className="text-green-400 text-center text-sm tracking-widest uppercase">
              ✅ Réservation envoyée avec succès !
            </p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-center text-sm tracking-widest uppercase">
              ❌ Une erreur est survenue, réessayez.
            </p>
          )}

        </div>
      </div>
    </div>
  );
}