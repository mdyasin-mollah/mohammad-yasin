import { NextRequest, NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    if (Number(request.headers.get("content-length") || "0") > 12000) return NextResponse.json({ error: "Request too large." }, { status: 413 });
    const origin = request.headers.get("origin");
    if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    const body = await request.json();
    if (clean(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot
    const name = clean(body.name, 80), sender = clean(body.email, 254), projectType = clean(body.projectType, 100), budget = clean(body.budget, 100), message = clean(body.message, 4000);
    if (name.length < 2 || !emailPattern.test(sender) || projectType.length < 2 || message.length < 10) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Contact service is not configured yet. Please email directly." }, { status: 503 });
    const recipient = process.env.CONTACT_TO_EMAIL || "mohammad.yasin.dev@gmail.com";
    const from = process.env.CONTACT_FROM_EMAIL || "Portfolio inquiries <onboarding@resend.dev>";
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [recipient], reply_to: sender,
        subject: "Portfolio inquiry: " + projectType + " — " + name,
        text: ["New project inquiry", "Name: " + name, "Email: " + sender, "Project type: " + projectType, "Budget: " + (budget || "Not provided"), "", "Message:", message].join("\n")
      }),
      cache: "no-store"
    });
    if (!response.ok) return NextResponse.json({ error: "Unable to send your inquiry right now." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
