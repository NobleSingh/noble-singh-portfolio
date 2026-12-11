import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
    return input
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        return NextResponse.json(
            { error: "Email service is not configured yet (missing RESEND_API_KEY)." },
            { status: 503 }
        );
    }

    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const payload = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
    const rawName = typeof payload.name === "string" ? payload.name.trim() : "";
    const rawEmail = typeof payload.email === "string" ? payload.email.trim() : "";
    const rawMessage = typeof payload.message === "string" ? payload.message.trim() : "";

    if (!rawEmail || !EMAIL_RE.test(rawEmail) || rawEmail.length > 254) {
        return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    if (!rawMessage || rawMessage.length > 5000) {
        return NextResponse.json(
            { error: "Message must be between 1 and 5000 characters." },
            { status: 400 }
        );
    }

    const senderName = (rawName || "Portfolio Visitor").slice(0, 120);
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Noble Singh Portfolio <onboarding@resend.dev>";
    const toEmail = process.env.CONTACT_TO_EMAIL || "noblesingh2003@gmail.com";

    const safeName = escapeHtml(senderName);
    const safeEmail = escapeHtml(rawEmail);
    const safeMessage = escapeHtml(rawMessage).replace(/\r?\n/g, "<br />");

    try {
        const resendRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: fromEmail,
                to: [toEmail],
                reply_to: rawEmail,
                subject: `Portfolio inquiry from ${senderName}`,
                text: `Name: ${senderName}\nEmail: ${rawEmail}\n\n${rawMessage}`,
                html: `
                    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #171412; max-width: 560px; line-height: 1.6;">
                        <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #ff4829; margin-bottom: 16px;">
                            New Portfolio Message · noblesingh.com
                        </p>
                        <p style="margin: 0 0 8px;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
                        <hr style="border: 0; border-top: 1px solid #e5e1d8; margin: 16px 0;" />
                        <p style="margin: 0; white-space: normal;">${safeMessage}</p>
                    </div>
                `,
            }),
        });

        const data = (await resendRes.json().catch(() => ({}))) as { id?: string; message?: string };

        if (!resendRes.ok) {
            return NextResponse.json(
                { error: data.message || "Failed to send email via Resend." },
                { status: 502 }
            );
        }

        return NextResponse.json({ ok: true, id: data.id ?? null });
    } catch {
        return NextResponse.json(
            { error: "Unable to reach email service. Please try again." },
            { status: 502 }
        );
    }
}
