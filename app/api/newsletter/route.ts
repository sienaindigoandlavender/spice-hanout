import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Newsletter sign-up (no Shopify since 10 Dec 2026): an email to the house inbox, like Zfriti's fallback. */
export async function POST(req: Request) {
  let email = "";
  try { email = String((await req.json())?.email ?? "").trim().toLowerCase(); } catch { /* fall through */ }
  if (!EMAIL.test(email) || email.length > 254) return NextResponse.json({ error: "Cette adresse e-mail ne semble pas correcte." }, { status: 400 });
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.log("[newsletter] signup:", email); return NextResponse.json({ ok: true }); }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM || "Spice Hanout <onboarding@resend.dev>", to: [process.env.CONTACT_TO || "hello@zfriti.com"], subject: `Spice Hanout · inscription à la lettre · ${email}`, html: `<p>Nouvelle inscription à la lettre de Spice Hanout : <b>${email}</b></p>` }),
  });
  if (!res.ok) console.error("[newsletter] resend failed", res.status, await res.text());
  return NextResponse.json({ ok: true });
}
