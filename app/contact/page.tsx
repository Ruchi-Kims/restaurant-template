"use client";
import { useState } from "react";
import { config } from "@/config/restaurant.config";
import { theme } from "@/themes";

export default function Contact() {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nom.trim()) newErrors.nom = "Le nom est obligatoire";
    if (!form.email.trim()) newErrors.email = "L'email est obligatoire";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email invalide";
    if (!form.message.trim()) newErrors.message = "Le message est obligatoire";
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setStatus(data.success ? "success" : "error");
      if (data.success) setForm({ nom: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className="relative text-white min-h-screen py-20 px-8"
      style={{
        backgroundImage: `url('${config.images.contact}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-70"></div>

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Titre */}
        <p className="uppercase text-sm text-center mb-4 tracking-[0.4em]"
          style={{ color: theme.primary }}>
          Nous Trouver
        </p>
        <h1 className="text-4xl font-serif font-bold text-center mb-16 text-white">
          Contact
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Informations */}
          <div className="space-y-6 rounded-xl p-8" style={{ backgroundColor: "rgba(0,0,0,0.82)" }}>
            {[
              { label: "Adresse", value: config.adresse, icon: "📍" },
              { label: "Téléphone", value: config.telephone, icon: "📞" },
              { label: "Email", value: config.email, icon: "✉️" },
              { label: "Horaires", value: `${config.horaires.semaine}\n${config.horaires.weekend}`, icon: "🕐" },
            ].map((item) => (
              <div key={item.label}>
                <h3 className="uppercase tracking-widest text-xs mb-2" style={{ color: theme.primary }}>
                  {item.label}
                </h3>
                <p className="text-sm whitespace-pre-line" style={{ color: theme.textMuted }}>
                  {item.icon} {item.value}
                </p>
              </div>
            ))}

            {/* Google Maps */}
            <div className="rounded-xl overflow-hidden mt-4">
              <iframe
                src={config.mapsUrl}
                width="100%"
                height="200"
                style={{ border: 0, filter: "grayscale(80%) invert(90%) contrast(90%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Formulaire */}
          <div className="space-y-4 rounded-xl p-8" style={{ backgroundColor: "rgba(0,0,0,0.82)" }}>

            {/* Nom */}
            <div>
              <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
                Nom <span className="text-red-400">*</span>
              </label>
              <input
                name="nom" value={form.nom} onChange={handleChange}
                type="text" placeholder="Votre nom"
                className={`w-full bg-transparent border text-white px-4 py-3 text-sm focus:outline-none transition ${errors.nom ? "border-red-500" : "border-gray-700"}`}
                style={{ borderColor: errors.nom ? "#ef4444" : undefined }}
              />
              {errors.nom && <p className="text-red-400 text-xs mt-1">⚠️ {errors.nom}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
                Email <span className="text-red-400">*</span>
              </label>
              <input
                name="email" value={form.email} onChange={handleChange}
                type="email" placeholder="Votre email"
                className={`w-full bg-transparent border text-white px-4 py-3 text-sm focus:outline-none transition ${errors.email ? "border-red-500" : "border-gray-700"}`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">⚠️ {errors.email}</p>}
            </div>

            {/* Message */}
            <div>
              <label className="uppercase tracking-widest text-xs block mb-2" style={{ color: theme.primary }}>
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                rows={4} placeholder="Votre message..."
                className={`w-full bg-transparent border text-white px-4 py-3 text-sm focus:outline-none transition resize-none ${errors.message ? "border-red-500" : "border-gray-700"}`}
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">⚠️ {errors.message}</p>}
            </div>

            <p className="text-xs" style={{ color: theme.textMuted }}>
              <span className="text-red-400">*</span> Champs obligatoires
            </p>

            <button
              onClick={handleSubmit}
              disabled={status === "loading"}
              className="w-full py-3 rounded-full uppercase tracking-widest text-sm transition-all duration-300 disabled:opacity-50"
              style={{ border: `2px solid ${theme.primary}`, color: theme.primary }}
            >
              {status === "loading" ? "Envoi en cours..." : "Envoyer"}
            </button>

            {status === "success" && (
              <p className="text-green-400 text-center text-sm tracking-widest uppercase">
                ✅ Message envoyé avec succès !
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
    </div>
  );
}