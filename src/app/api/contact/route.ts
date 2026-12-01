import { Resend } from 'resend';

// Lazily created so the module can be imported at build time without a key.
let resendClient: Resend | null = null;

const getResend = () => {
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
};

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const resend = getResend();

    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'pabloblanco0798@gmail.com',
      subject: `[Portfolio] ${subject}`,
      html: `
        <h2>Nuevo mensaje desde el portfolio</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Asunto:</strong> ${subject}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `,
    });

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: 'Failed to send email' }, { status: 500 });
  }
}