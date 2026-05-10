// src/pages/api/contact.ts
// API route xử lý form submission — gửi email qua Resend
// Docs: https://resend.com/docs

import type { APIRoute } from "astro";

export const prerender = false; // phải là server-rendered

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();
  const { name, email, company, service, message } = body;

  // Validate
  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: "Missing required fields" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const RESEND_API_KEY  = import.meta.env.RESEND_API_KEY;
  const CONTACT_EMAIL   = import.meta.env.CONTACT_EMAIL || "hello@yourcompany.com";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Contact Form <noreply@yourcompany.com>",
        to:   [CONTACT_EMAIL],
        reply_to: email,
        subject: `New inquiry from ${name}${company ? ` — ${company}` : ""}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <table style="border-collapse:collapse;width:100%">
            <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Name</td><td style="padding:8px;border:1px solid #eee">${name}</td></tr>
            <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Email</td><td style="padding:8px;border:1px solid #eee">${email}</td></tr>
            <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Company</td><td style="padding:8px;border:1px solid #eee">${company || "—"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Service</td><td style="padding:8px;border:1px solid #eee">${service || "—"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Message</td><td style="padding:8px;border:1px solid #eee">${message}</td></tr>
          </table>
        `,
      }),
    });

    if (!res.ok) throw new Error("Resend API error");

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to send email" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
