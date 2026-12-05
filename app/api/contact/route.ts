import { NextResponse } from 'next/server';
import { isValidEmail, sendContactEmails } from '@/lib/mailer';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const topic =
      typeof body.topic === 'string' && body.topic.trim()
        ? body.topic.trim()
        : 'Available Puppy Inquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Please complete your name, email, phone number, and message.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    await sendContactEmails({ name, email, phone, topic, message });

    return NextResponse.json({
      ok: true,
      message: 'Your inquiry has been sent to our concierge inbox.',
    });
  } catch (err) {
    console.error(
      'Contact email delivery failed:',
      err instanceof Error ? err.message : 'Unknown error'
    );
    return NextResponse.json(
      {
        error:
          'Unable to send your message right now. Please email concierge@royalcrowndachshund.com directly.',
      },
      { status: 500 }
    );
  }
}
