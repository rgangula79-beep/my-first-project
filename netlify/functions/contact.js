
export default async (request) => {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', {
      status: 405
    });
  }

  try {
    const { name, email, message } = await request.json();

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim() ||
      name.length > 100 ||
      email.length > 254 ||
      message.length > 5000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return new Response('Invalid form details', {
        status: 400
      });
    }

    const apiKey = Netlify.env.get('RESEND_API_KEY');
    const toEmail = Netlify.env.get('CONTACT_TO_EMAIL');
    const fromEmail = Netlify.env.get('CONTACT_FROM_EMAIL');

    if (!apiKey || !toEmail || !fromEmail) {
      return new Response('Email service is not configured', {
        status: 500
      });
    }

    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio message from ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
      })
    });

    if (!result.ok) {
      return new Response('Email delivery failed', {
        status: 502
      });
    }

    return Response.json({ success: true });
  } catch {
    return new Response('Unable to process request', {
      status: 400
    });
  }
};
