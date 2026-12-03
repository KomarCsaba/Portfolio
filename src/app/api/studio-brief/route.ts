import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { studioConfig, studioMailRecipients } from "@/config/studio";

/**
 * A Studio-kapcsolatűrlap küldése e-mailben, Gmail SMTP-n keresztül.
 *
 *   GMAIL_USER           a küldő Gmail-cím
 *   GMAIL_APP_PASSWORD   Google-alkalmazásjelszó (kétlépcsős azonosítás kell hozzá);
 *                        csak a Vercel környezeti változói között tárold
 *   STUDIO_MAIL_TO       címzett(ek), vesszővel elválasztva (alapból mindkét fejlesztő)
 *
 * A levél válaszcíme a látogató e-mail-címe, így a levelezőből közvetlenül válaszolható.
 */
export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxField = 4000;

// IP-nként 5 küldés 10 percen belül. A számláló a függvénypéldány memóriájában van: Vercelen
// több példány is futhat, és újraindításkor nullázódik, ezért ez csak elsődleges fék, nem
// globális garancia. Erősebb védelemhez a Vercel Firewall rate-limit szabálya ajánlott
// (Dashboard → Firewall → Rate Limiting, útvonal: /api/studio-brief).
const windowMs = 10 * 60 * 1000;
const maxPerWindow = 5;
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(key);
  }
  return recent.length > maxPerWindow;
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const text = (value: unknown, max = 300) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!studioConfig.enabled || !user || !pass) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  // Csak a saját oldalról érkező kérés fogadható el. A böngészők POST-kérésnél mindig
  // küldenek Origin fejlécet, így a hiányzó vagy érvénytelen fejléc is elutasítást kap.
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  // Csak JSON-objektum fogadható el (null, tömb vagy egyszerű érték nem).
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const body = parsed as Record<string, unknown>;

  // Csapdamező: ember nem tölti ki. Robotnak sikert jelzünk, de nem küldünk semmit.
  if (text(body.homepage)) {
    return NextResponse.json({ ok: true });
  }

  const email = text(body.email, 200);
  const summary = text(body.summary, maxField);
  if (!emailPattern.test(email) || !summary) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const name = text(body.name, 120);
  const company = text(body.company, 120);
  const subject = `Studio-érdeklődés: ${company || name || email}`.replace(/[\r\n]+/g, " ");

  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transport.sendMail({
      from: { name: studioConfig.brand.fullName, address: user },
      to: studioMailRecipients,
      replyTo: name ? { name, address: email } : email,
      subject,
      text: summary,
    });
  } catch (error) {
    console.error("studio-brief: sending failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
