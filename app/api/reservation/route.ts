import { Resend } from "resend";
import { NextResponse } from "next/server";
import { config } from "@/config/restaurant.config";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { nom, telephone, date, heure, personnes, message } = await req.json();
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: process.env.EMAIL_RESTAURANT!,
      subject: `🍽️ Nouvelle réservation de ${nom} — ${config.nom}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;background:#1c1410;color:#fff;border:1px solid #b8860b;">
          <h1 style="color:#f59e0b;">✦ Nouvelle Réservation — ${config.nom}</h1>
          <p><strong style="color:#f59e0b;">Nom :</strong> ${nom}</p>
          <p><strong style="color:#f59e0b;">Téléphone :</strong> ${telephone}</p>
          <p><strong style="color:#f59e0b;">Date :</strong> ${date}</p>
          <p><strong style="color:#f59e0b;">Heure :</strong> ${heure}</p>
          <p><strong style="color:#f59e0b;">Personnes :</strong> ${personnes}</p>
          <p><strong style="color:#f59e0b;">Message :</strong> ${message || "Aucun"}</p>
        </div>
      `,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}