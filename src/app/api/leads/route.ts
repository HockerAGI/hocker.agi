import { NextResponse } from "next/server";
import { leadReceiver } from "@/lib/lead-config";

export const runtime = "nodejs";

const MAX_FIELD_LENGTH = 1200;
const MAX_BODY_BYTES = 16_384;

function clean(value: unknown, max = 240) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string) {
  return /^\+?[\d\s().-]{8,24}$/.test(value) && /^\d{8,15}$/.test(value.replace(/\D/g,""));
}

function sameOrigin(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Solicitud demasiado grande." }, { status: 413 });
  }

  if (!sameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Origen no permitido." }, { status: 403 });
  }

  if (!(request.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
    return NextResponse.json({ ok: false, error: "Formato no permitido." }, { status: 415 });
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Solicitud demasiado grande." }, { status: 413 });
    }
    const parsed:unknown=JSON.parse(raw);
    if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))throw new Error("Invalid JSON object");
    body=parsed as Record<string,unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  const honeypot = clean(body.website, 120);
  if (honeypot) return NextResponse.json({ ok: true, captured: false });

  const startedAt = Number(body.startedAt || 0);
  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || startedAt <= 0 || elapsed < 1200 || elapsed > 86_400_000) {
    return NextResponse.json({ ok: false, error: "No fue posible validar el formulario." }, { status: 400 });
  }

  const requestId=clean(body.requestId,64);
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId))return NextResponse.json({ok:false,error:"Solicitud inválida."},{status:422});
  const lead = {
    requestId,
    name: clean(body.name, 100),
    company: clean(body.company, 120),
    email: clean(body.email, 180).toLowerCase(),
    phone: clean(body.phone, 30),
    need: clean(body.need, 160),
    budget: clean(body.budget, 80),
    message: clean(body.message, MAX_FIELD_LENGTH),
    source: /^\/[a-zA-Z0-9/_-]*$/.test(clean(body.source,180))?clean(body.source,180):"",
    utmSource: clean(body.utmSource, 120),
    utmMedium: clean(body.utmMedium, 120),
    utmCampaign: clean(body.utmCampaign, 160),
    consent: body.consent === true,
    receivedAt: new Date().toISOString(),
    userAgent: clean(request.headers.get("user-agent"), 300),
  };

  if (!lead.name || !lead.need || !lead.consent) {
    return NextResponse.json(
      { ok: false, error: "Completa nombre, necesidad y autorización de contacto." },
      { status: 422 },
    );
  }

  if (!isEmail(lead.email) && !isPhone(lead.phone)) {
    return NextResponse.json({ ok: false, error: "Agrega un correo o teléfono válido." }, { status: 422 });
  }

  const receiver=leadReceiver();
  if (!receiver) {
    console.error("Lead capture is not configured");
    return NextResponse.json(
      { ok: false, captured: false, error: "No se pudo registrar la solicitud. Continúa por WhatsApp o correo." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(receiver.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${receiver.token}`,
        "Idempotency-Key":requestId,
      },
      body: JSON.stringify({ event: "lead.created", lead }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    const receipt=await response.json().catch(()=>null) as {accepted?:boolean;requestId?:string}|null;
    if (!response.ok||receipt?.accepted!==true||receipt.requestId!==requestId) {
      console.error("Lead webhook rejected request", response.status);
      return NextResponse.json(
        { ok: false, captured: false, error: "No se pudo registrar la solicitud. Continúa por WhatsApp o correo." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, captured: true });
  } catch (error) {
    console.error("Lead webhook failed", error instanceof Error ? error.name : "unknown");
    return NextResponse.json(
      { ok: false, captured: false, error: "No se pudo registrar la solicitud. Continúa por WhatsApp o correo." },
      { status: 502 },
    );
  }
}
