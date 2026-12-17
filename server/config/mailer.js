const nodemailer = require('nodemailer');

const HR_EMAIL = process.env.HR_EMAIL || 'hrd@adimire.com';

const isSmtpConfigured = () => {
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  return Boolean(
    user &&
      pass &&
      !user.includes('your-email@') &&
      !pass.includes('your-app-password')
  );
};

const createTransporter = () => {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendContactEmailToHR = async ({
  referenceId,
  name,
  email,
  phone,
  company,
  service,
  budget,
  subject,
  message,
}) => {
  if (!isSmtpConfigured()) {
    console.warn(
      `[Mailer] SMTP_USER / SMTP_PASS not configured in server/.env. Contact inquiry ${referenceId} saved to MongoDB, skipping live email to ${HR_EMAIL}.`
    );
    return {
      sent: false,
      configured: false,
      recipient: HR_EMAIL,
      reason: 'SMTP credentials not configured in server/.env',
    };
  }

  const transporter = createTransporter();
  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;
  const emailSubject = `[Adimire Contact] ${subject || service || 'New Project Inquiry'} — ${name}`;

  const textBody = [
    'New Contact Inquiry Received — Adimire Ent',
    '==========================================',
    `Reference ID: ${referenceId}`,
    `Full Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Company: ${company || 'Not provided'}`,
    `Service: ${service || 'General Inquiry'}`,
    `Budget: ${budget || 'To be discussed'}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 640px; margin: 0 auto; background: #071122; color: #f1f5f9; border-radius: 16px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="padding: 24px 28px; background: linear-gradient(135deg, #0a1628 0%, #0f2744 100%); border-bottom: 1px solid #1e3a5f;">
        <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #67e8f9; font-weight: 700;">
          Adimire Ent • New Website Inquiry
        </p>
        <h2 style="margin: 0; font-size: 20px; color: #ffffff;">${escapeHtml(subject || service || 'Project Inquiry')}</h2>
      </div>
      <div style="padding: 24px 28px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; width: 150px;">Reference ID</td>
            <td style="padding: 8px 0; color: #67e8f9; font-family: monospace; font-weight: 700;">${escapeHtml(referenceId)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">Full Name</td>
            <td style="padding: 8px 0; color: #ffffff; font-weight: 600;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #67e8f9; text-decoration: none;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">Phone</td>
            <td style="padding: 8px 0; color: #e2e8f0;">${escapeHtml(phone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">Company</td>
            <td style="padding: 8px 0; color: #e2e8f0;">${escapeHtml(company || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">Service Required</td>
            <td style="padding: 8px 0; color: #e2e8f0;">${escapeHtml(service || 'General Inquiry')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">Estimated Budget</td>
            <td style="padding: 8px 0; color: #e2e8f0;">${escapeHtml(budget || 'To be discussed')}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 16px; background: #0b172a; border: 1px solid #1e293b; border-radius: 12px;">
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; margin-bottom: 8px;">Message</div>
          <div style="font-size: 14px; line-height: 1.65; color: #f8fafc; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      </div>
      <div style="padding: 14px 28px; background: #040b18; border-top: 1px solid #1e293b; font-size: 12px; color: #64748b;">
        Sent from Adimire Ent Contact Form • Reply directly to respond to ${escapeHtml(name)} (${escapeHtml(email)}).
      </div>
    </div>
  `;

  const info = await transporter.sendMail({
    from: `"Adimire Ent Website" <${fromAddress}>`,
    to: HR_EMAIL,
    replyTo: email,
    subject: emailSubject,
    text: textBody,
    html: htmlBody,
  });

  return {
    sent: true,
    configured: true,
    recipient: HR_EMAIL,
    messageId: info.messageId,
  };
};

const sendCareerApplicationToHR = async ({
  name,
  email,
  phone,
  position,
  portfolioUrl,
  coverLetter,
}) => {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      configured: false,
      recipient: HR_EMAIL,
      reason: 'SMTP credentials not configured in server/.env',
    };
  }

  const transporter = createTransporter();
  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;

  const info = await transporter.sendMail({
    from: `"Adimire Ent Careers" <${fromAddress}>`,
    to: HR_EMAIL,
    replyTo: email,
    subject: `[Adimire Careers] Application for ${position} — ${name}`,
    text: [
      `Position: ${position}`,
      `Candidate: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Portfolio/GitHub: ${portfolioUrl || 'Not provided'}`,
      '',
      'Cover Note:',
      coverLetter || 'No cover note provided.',
    ].join('\n'),
  });

  return {
    sent: true,
    configured: true,
    recipient: HR_EMAIL,
    messageId: info.messageId,
  };
};

module.exports = {
  HR_EMAIL,
  isSmtpConfigured,
  sendContactEmailToHR,
  sendCareerApplicationToHR,
};
