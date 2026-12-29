interface SmtpTransport {
  sendMail(options: {
    from: string;
    to: string;
    subject: string;
    text: string;
    html: string;
  }): Promise<unknown>;
}

interface NodemailerLike {
  createTransport(config: {
    host: string;
    port: number;
    secure: boolean;
    auth: { user: string; pass: string };
  }): SmtpTransport;
}

function getTransporter(): SmtpTransport | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 587);

  if (!host || !user || !pass) {
    return null;
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const nodemailer = require("nodemailer") as NodemailerLike;
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  } catch {
    console.warn(
      "[email] SMTP is configured, but 'nodemailer' is not installed. Run `npm install nodemailer` in auth-system/.",
    );
    return null;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendOtpEmail(
  toEmail: string,
  username: string,
  otp: string,
): Promise<{ delivered: boolean }> {
  const transporter = getTransporter();
  const from =
    process.env.SMTP_FROM || process.env.SMTP_USER || "no-reply@autohub.local";

  if (!transporter) {
    if (process.env.NODE_ENV === "production") {
      console.error(
        "[email] SMTP is not configured in production; OTP email could not be sent.",
      );
      return { delivered: false };
    }

    console.log(
      `\n========================================\n` +
        `[DEV PASSWORD RESET OTP]\n` +
        `To: ${toEmail} (${username})\n` +
        `OTP Code: ${otp} (expires in 10 minutes)\n` +
        `Configure SMTP_HOST, SMTP_USER, SMTP_PASS in .env to send real emails.\n` +
        `========================================\n`,
    );
    return { delivered: false };
  }

  const safeUsername = escapeHtml(username);
  const safeOtp = escapeHtml(otp);

  await transporter.sendMail({
    from,
    to: toEmail,
    subject: "AutoHub Password Reset Code",
    text: `Hello ${username},\n\nYour AutoHub password reset OTP code is: ${otp}\nThis code expires in 10 minutes.\n\nIf you did not request this, you can safely ignore this email.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; background: #111; color: #fff; border-radius: 12px;">
        <h2 style="margin-top: 0; color: #ff4444;">AutoHub Password Reset</h2>
        <p>Hello <strong>${safeUsername}</strong>,</p>
        <p>Use the verification code below to reset your password:</p>
        <div style="font-size: 32px; font-weight: bold; letter-spacing: 6px; text-align: center; padding: 16px; background: #222; border-radius: 8px; margin: 20px 0;">
          ${safeOtp}
        </div>
        <p style="color: #bbb; font-size: 13px;">This code expires in 10 minutes. If you did not request this, please ignore this email.</p>
      </div>
    `,
  });

  return { delivered: true };
}
