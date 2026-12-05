import nodemailer from 'nodemailer';

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function sanitizeHeader(value: string, maxLen = 180): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createZohoTransporter() {
  const host = (process.env.SMTP_HOST || 'smtp.zoho.com').trim();
  const port = Number.parseInt(process.env.SMTP_PORT || '465', 10) || 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.trim().toLowerCase() === 'true'
      : port === 465;

  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASSWORD || process.env.SMTP_PASS || '').trim();

  if (!user || !pass) {
    throw new Error(
      'Email service is not configured. Missing SMTP_USER or SMTP_PASSWORD environment variables.'
    );
  }

  const fromEmail = (
    process.env.EMAIL_FROM ||
    user ||
    'concierge@royalcrowndachshund.com'
  ).trim();

  const toEmail = (
    process.env.EMAIL_TO ||
    fromEmail ||
    'concierge@royalcrowndachshund.com'
  ).trim();

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });

  return { transporter, fromEmail, toEmail };
}

export interface ContactEmailPayload {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export async function sendContactEmails(payload: ContactEmailPayload): Promise<void> {
  const { transporter, fromEmail, toEmail } = createZohoTransporter();

  const safeName = sanitizeHeader(payload.name, 120);
  const safeEmail = sanitizeHeader(payload.email, 160);
  const safePhone = sanitizeHeader(payload.phone, 40);
  const safeTopic = sanitizeHeader(payload.topic, 120);
  const cleanMessage = payload.message.trim().slice(0, 4000);

  const fromAddress = `"Royal Crown Dachshunds" <${fromEmail}>`;

  // 1. Instant notification to Zoho concierge inbox
  await transporter.sendMail({
    from: fromAddress,
    to: toEmail,
    replyTo: safeEmail,
    subject: `New Inquiry [${safeTopic}] — ${safeName}`,
    text: [
      'New Contact Form Inquiry — Royal Crown Dachshunds',
      '--------------------------------------------------',
      `Name:  ${safeName}`,
      `Email: ${safeEmail}`,
      `Phone: ${safePhone}`,
      `Topic: ${safeTopic}`,
      '',
      'Message:',
      cleanMessage,
    ].join('\n'),
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #2D1B11; background: #FAF8F5; padding: 24px; border: 1px solid #E0D3C1; border-radius: 12px;">
        <h2 style="margin-top: 0; color: #2D1B11; border-bottom: 1px solid #E0D3C1; padding-bottom: 12px;">New Website Inquiry</h2>
        <p style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;">
          <strong>Name:</strong> ${escapeHtml(safeName)}<br/>
          <strong>Email:</strong> ${escapeHtml(safeEmail)}<br/>
          <strong>Phone:</strong> ${escapeHtml(safePhone)}<br/>
          <strong>Topic:</strong> ${escapeHtml(safeTopic)}
        </p>
        <div style="font-family: Arial, sans-serif; font-size: 14px; background: #FFFFFF; padding: 16px; border: 1px solid #E8DFD3; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</div>
      </div>
    `,
  });

  // 2. Instant customer confirmation email
  await transporter
    .sendMail({
      from: fromAddress,
      to: safeEmail,
      replyTo: fromEmail,
      subject: `We Received Your Inquiry — Royal Crown Dachshunds`,
      text: [
        `Hello ${safeName},`,
        '',
        'Thank you for contacting Royal Crown Dachshunds.',
        `We have received your "${safeTopic}" inquiry and one of our adoption specialists will reply shortly.`,
        '',
        'Your Message Summary:',
        cleanMessage,
        '',
        'Warm regards,',
        'Royal Crown Dachshunds Concierge',
        fromEmail,
        '(800) 555-DOXIE',
      ].join('\n'),
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #2D1B11; background: #FAF8F5; padding: 24px; border: 1px solid #E0D3C1; border-radius: 12px;">
          <h2 style="margin-top: 0; color: #2D1B11;">Thank You, ${escapeHtml(safeName)}</h2>
          <p style="font-family: Arial, sans-serif; font-size: 14px; color: #4A3B32; line-height: 1.6;">
            We have received your <strong>${escapeHtml(safeTopic)}</strong> inquiry at Royal Crown Dachshunds. One of our adoption specialists will reply via email or phone within 4 business hours.
          </p>
          <div style="font-family: Arial, sans-serif; font-size: 13px; color: #5A493D; background: #FFFFFF; padding: 14px; border: 1px solid #E8DFD3; border-radius: 8px; margin-top: 16px;">
            <strong>Your Message:</strong><br/>
            <span style="white-space: pre-wrap;">${escapeHtml(cleanMessage)}</span>
          </div>
          <p style="font-family: Arial, sans-serif; font-size: 12px; color: #7A6A5E; margin-top: 20px;">
            Royal Crown Dachshunds USA · Fredericksburg, TX &amp; Wooster, OH<br/>
            ${escapeHtml(fromEmail)} · (800) 555-DOXIE
          </p>
        </div>
      `,
    })
    .catch((err) => {
      console.error('Customer contact auto-reply warning:', err instanceof Error ? err.message : err);
    });
}

export interface ReservationEmailPayload {
  confirmationId: string;
  selectionType: 'specific-puppy' | 'upcoming-litter';
  selectedLabel: string;
  totalPuppyPrice: number;
  depositAmount: number;
  shippingEstimate: number;
  remainingBalance: number;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  housingType: string;
  experienceLevel: string;
  hoursAlone: string;
  transportMethodLabel: string;
  paymentMethodLabel: string;
}

export async function sendReservationEmails(
  payload: ReservationEmailPayload
): Promise<void> {
  const { transporter, fromEmail, toEmail } = createZohoTransporter();

  const safeName = sanitizeHeader(payload.fullName, 120);
  const safeEmail = sanitizeHeader(payload.email, 160);
  const safePhone = sanitizeHeader(payload.phone, 40);
  const safeSelection = sanitizeHeader(payload.selectedLabel, 140);
  const safeRef = sanitizeHeader(payload.confirmationId, 40);

  const fromAddress = `"Royal Crown Dachshunds" <${fromEmail}>`;

  // 1. Instant notification to Zoho concierge inbox
  await transporter.sendMail({
    from: fromAddress,
    to: toEmail,
    replyTo: safeEmail,
    subject: `New Reservation [${safeRef}] — ${safeSelection} (${safeName})`,
    text: [
      `New Puppy Reservation Request — ${safeRef}`,
      '--------------------------------------------------',
      `Selection:       ${safeSelection} (${payload.selectionType})`,
      `Adopter Name:    ${safeName}`,
      `Email:           ${safeEmail}`,
      `Phone:           ${safePhone}`,
      `State:           ${payload.state}`,
      `Housing:         ${payload.housingType}`,
      `Experience:      ${payload.experienceLevel}`,
      `Hours Alone:     ${payload.hoursAlone}`,
      `Delivery Method: ${payload.transportMethodLabel}`,
      `Payment Method:  ${payload.paymentMethodLabel}`,
      `Puppy Price:     $${payload.totalPuppyPrice.toLocaleString()} USD`,
      `Est. Transport:  $${payload.shippingEstimate.toLocaleString()} USD`,
      `Deposit:         $${payload.depositAmount.toLocaleString()} USD`,
      `Balance Due:     $${(payload.remainingBalance + payload.shippingEstimate).toLocaleString()} USD`,
    ].join('\n'),
    html: `
      <div style="font-family: Georgia, serif; max-width: 620px; margin: 0 auto; color: #2D1B11; background: #FAF8F5; padding: 24px; border: 1px solid #E0D3C1; border-radius: 12px;">
        <div style="font-family: Arial, sans-serif; font-size: 12px; color: #8B4513; font-weight: bold; text-transform: uppercase;">Reservation Reference #${escapeHtml(safeRef)}</div>
        <h2 style="margin: 6px 0 16px; color: #2D1B11; border-bottom: 1px solid #E0D3C1; padding-bottom: 12px;">New Reservation: ${escapeHtml(safeSelection)}</h2>
        <table style="width: 100%; font-family: Arial, sans-serif; font-size: 13px; border-collapse: collapse; background: #FFFFFF; border: 1px solid #E8DFD3;">
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Adopter Name</td><td style="padding: 8px 12px; font-weight: bold;">${escapeHtml(safeName)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Email</td><td style="padding: 8px 12px;">${escapeHtml(safeEmail)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Phone</td><td style="padding: 8px 12px;">${escapeHtml(safePhone)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">State</td><td style="padding: 8px 12px;">${escapeHtml(payload.state)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Residence</td><td style="padding: 8px 12px;">${escapeHtml(payload.housingType)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Experience</td><td style="padding: 8px 12px;">${escapeHtml(payload.experienceLevel)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Daily Alone Time</td><td style="padding: 8px 12px;">${escapeHtml(payload.hoursAlone)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Delivery Method</td><td style="padding: 8px 12px; font-weight: bold;">${escapeHtml(payload.transportMethodLabel)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Preferred Payment</td><td style="padding: 8px 12px; font-weight: bold; color: #8B4513;">${escapeHtml(payload.paymentMethodLabel)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Deposit Amount</td><td style="padding: 8px 12px; font-weight: bold; color: #2D5A27;">$${payload.depositAmount.toLocaleString()} USD</td></tr>
          <tr><td style="padding: 8px 12px; color: #7A6A5E;">Est. Balance Upon Placement</td><td style="padding: 8px 12px;">$${(payload.remainingBalance + payload.shippingEstimate).toLocaleString()} USD</td></tr>
        </table>
      </div>
    `,
  });

  // 2. Instant confirmation email to adopter
  await transporter
    .sendMail({
      from: fromAddress,
      to: safeEmail,
      replyTo: fromEmail,
      subject: `Reservation Confirmed [${safeRef}] — ${safeSelection} | Royal Crown Dachshunds`,
      text: [
        `Congratulations, ${safeName}!`,
        '',
        `Your reservation request (${safeRef}) for ${safeSelection} has been received.`,
        `Preferred Payment Method: ${payload.paymentMethodLabel}`,
        `Delivery Preference: ${payload.transportMethodLabel}`,
        `Reservation Deposit: $${payload.depositAmount.toLocaleString()} USD`,
        '',
        `Our adoption coordinator will contact you shortly from ${fromEmail} with deposit instructions and to schedule your 4K video meet-and-greet.`,
        '',
        'Royal Crown Dachshunds USA',
        fromEmail,
        '(800) 555-DOXIE',
      ].join('\n'),
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #2D1B11; background: #FAF8F5; padding: 24px; border: 1px solid #E0D3C1; border-radius: 12px;">
          <div style="font-family: Arial, sans-serif; font-size: 12px; color: #8B4513; font-weight: bold; text-transform: uppercase;">Reference #${escapeHtml(safeRef)}</div>
          <h2 style="margin: 6px 0 12px; color: #2D1B11;">Congratulations, ${escapeHtml(safeName)}!</h2>
          <p style="font-family: Arial, sans-serif; font-size: 14px; color: #4A3B32; line-height: 1.6;">
            Your reservation request for <strong>${escapeHtml(safeSelection)}</strong> has been recorded. Our adoption coordinator will reach out within 24 hours with your <strong>${escapeHtml(payload.paymentMethodLabel)}</strong> deposit invoice and to arrange your live 4K video meet-and-greet.
          </p>
          <div style="font-family: Arial, sans-serif; font-size: 13px; background: #FFFFFF; padding: 16px; border: 1px solid #E8DFD3; border-radius: 8px; margin-top: 16px;">
            <p style="margin: 4px 0;"><strong>Selection:</strong> ${escapeHtml(safeSelection)}</p>
            <p style="margin: 4px 0;"><strong>Delivery:</strong> ${escapeHtml(payload.transportMethodLabel)}</p>
            <p style="margin: 4px 0;"><strong>Payment Method:</strong> ${escapeHtml(payload.paymentMethodLabel)}</p>
            <p style="margin: 4px 0;"><strong>Reservation Deposit:</strong> $${payload.depositAmount.toLocaleString()} USD</p>
            <p style="margin: 4px 0;"><strong>Estimated Remaining Balance:</strong> $${(payload.remainingBalance + payload.shippingEstimate).toLocaleString()} USD</p>
          </div>
          <p style="font-family: Arial, sans-serif; font-size: 12px; color: #7A6A5E; margin-top: 20px;">
            Royal Crown Dachshunds USA · ${escapeHtml(fromEmail)} · (800) 555-DOXIE
          </p>
        </div>
      `,
    })
    .catch((err) => {
      console.error('Customer reservation auto-reply warning:', err instanceof Error ? err.message : err);
    });
}
