import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let body: ContactPayload = {};

    if (contentType.includes('application/json')) {
      body = (await request.json()) as ContactPayload;
    } else {
      const formData = await request.formData();
      body = {
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        subject: String(formData.get('subject') ?? ''),
        message: String(formData.get('message') ?? ''),
      };
    }

    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const subject = (body.subject || '').trim();
    const message = (body.message || '').trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, code: 'VALIDATION_ERROR', message: 'All fields are required.' },
        { status: 400 },
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, code: 'INVALID_EMAIL', message: 'Please enter a valid email address.' },
        { status: 400 },
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;

    if (resendKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO_EMAIL || 'sriawasthi164@gmail.com'],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: 'PROVIDER_ERROR',
            message: 'Email provider rejected the request. Please use direct email below.',
          },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true, provider: 'resend' }, { status: 200 });
    }

    if (formspreeEndpoint) {
      const formspreeRes = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!formspreeRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: 'PROVIDER_ERROR',
            message: 'Form relay returned an error. Please use direct email below.',
          },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true, provider: 'formspree' }, { status: 200 });
    }

    return NextResponse.json(
      {
        ok: false,
        code: 'DELIVERY_NOT_CONFIGURED',
        message:
          'Direct form delivery is not configured on this server. Please use Gmail, your default mail app, or copy the draft below.',
      },
      { status: 503 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'INTERNAL_ERROR',
        message: 'Unable to process the message right now. Please use direct email below.',
      },
      { status: 500 },
    );
  }
}
