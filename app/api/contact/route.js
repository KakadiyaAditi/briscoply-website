import { companyInfo } from '@/data/siteData';

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const fields = ['name', 'email', 'subject', 'message'];
  if (!data || fields.some((field) => typeof data[field] !== 'string')) {
    return Response.json({ error: 'All fields are required.' }, { status: 400 });
  }
  const { name, email, subject, message } = Object.fromEntries(
    fields.map((field) => [field, data[field].trim()]),
  );
  if (!name || name.length > 200 || !email || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !subject || subject.length > 300 || !message || message.length > 10000) {
    return Response.json({ error: 'Invalid form details.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json({ error: 'Email delivery is not configured.' }, { status: 503 });
  }

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [companyInfo.email],
        reply_to: email,
        subject: `Brisco website inquiry: ${subject.replace(/[\r\n]/g, ' ')}`,
        text: `User information\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      }),
    });
    if (!result.ok) throw new Error('Delivery failed');
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Email delivery failed.' }, { status: 502 });
  }
}
