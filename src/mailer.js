const nodemailer = require('nodemailer');
const { escapeHtml } = require('./utils');
const { BRAND } = require('./templates/layout');

function getRecipientEmail() {
  return (process.env.CONTACT_TO_EMAIL || BRAND.email).trim();
}

function getEmailProvider() {
  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim() !== '') {
    return 'resend';
  }
  if (
    process.env.SMTP_USER &&
    process.env.SMTP_USER.trim() !== '' &&
    process.env.SMTP_PASS &&
    process.env.SMTP_PASS.trim() !== ''
  ) {
    return 'smtp';
  }
  return null;
}

function createSmtpTransporter() {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER.trim(),
      pass: process.env.SMTP_PASS.replace(/\s+/g, '').trim()
    }
  });
}

function buildEmailContent({ name, email, message, contactId }) {
  const receivedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata'
  });

  const subject = `New Portfolio Contact: ${name}`;
  const text = [
    `You received a new message from your portfolio contact form.`,
    ``,
    `From: ${name}`,
    `Email: ${email}`,
    `Message ID: #${contactId}`,
    `Received: ${receivedAt} IST`,
    ``,
    `Message:`,
    `${message}`,
    ``,
    `---`,
    `Reply directly to this email to respond to ${email}.`
  ].join('\n');

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f8fafc;color:#0f172a;border-radius:12px;">
    <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:24px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#4f46e5;">Portfolio Contact Form</p>
      <h2 style="margin:0 0 16px;font-size:20px;color:#0f172a;">New message from ${escapeHtml(name)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
        <tr>
          <td style="padding:6px 0;color:#64748b;width:110px;"><strong>Sender</strong></td>
          <td style="padding:6px 0;color:#0f172a;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#64748b;"><strong>Reply Email</strong></td>
          <td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#4f46e5;">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#64748b;"><strong>Received</strong></td>
          <td style="padding:6px 0;color:#0f172a;">${escapeHtml(receivedAt)} IST</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#64748b;"><strong>Record ID</strong></td>
          <td style="padding:6px 0;color:#0f172a;">#${escapeHtml(contactId)}</td>
        </tr>
      </table>
      <div style="background:#f8fafc;border-left:4px solid #4f46e5;padding:14px 16px;border-radius:6px;white-space:pre-wrap;font-size:14px;line-height:1.6;color:#1e293b;">${escapeHtml(message)}</div>
      <p style="margin:18px 0 0;font-size:12px;color:#64748b;">Tip: Click <strong>Reply</strong> in your email client to respond directly to <strong>${escapeHtml(email)}</strong>.</p>
    </div>
  </div>`;

  return { subject, text, html };
}

async function sendContactEmail({ name, email, message, contactId }) {
  const provider = getEmailProvider();
  const to = getRecipientEmail();

  if (!provider) {
    console.warn(
      `[Mailer] Contact #${contactId} saved in SQLite, but NO email provider is configured. Set RESEND_API_KEY or SMTP_USER + SMTP_PASS in .env to deliver emails to ${to}.`
    );
    return { sent: false, reason: 'not_configured', to };
  }

  const { subject, text, html } = buildEmailContent({ name, email, message, contactId });

  try {
    if (provider === 'resend') {
      const from = (process.env.EMAIL_FROM || 'Vanya Portfolio <onboarding@resend.dev>').trim();
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject,
          text,
          html
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || `Resend HTTP ${res.status}`);
      }
      console.log(`[Mailer] Contact #${contactId} emailed via Resend to ${to} (id: ${data.id || 'n/a'})`);
      return { sent: true, provider: 'resend', to, id: data.id || null };
    }

    const transporter = createSmtpTransporter();
    const fromAddr = (process.env.EMAIL_FROM || process.env.SMTP_USER).trim();
    const info = await transporter.sendMail({
      from: `"Vanya Gupta Portfolio" <${fromAddr}>`,
      to,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject,
      text,
      html
    });
    console.log(`[Mailer] Contact #${contactId} emailed via SMTP to ${to} (messageId: ${info.messageId})`);
    return { sent: true, provider: 'smtp', to, messageId: info.messageId };
  } catch (err) {
    console.error(`[Mailer] Failed to email contact #${contactId} via ${provider}:`, err.message);
    return { sent: false, reason: 'send_failed', error: err.message, to };
  }
}

module.exports = {
  getEmailProvider,
  getRecipientEmail,
  sendContactEmail
};
