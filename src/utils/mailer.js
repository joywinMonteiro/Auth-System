 
import { createTestAccount, createTransport, getTestMessageUrl } from 'nodemailer';

let transporter = null;

const initMailer = async () => {
  if (transporter) return transporter;

  // If SMTP creds not provided, create Ethereal test account
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    const testAccount = await createTestAccount();
    transporter = createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    console.log('Using Ethereal email account. Preview messages at the returned URL.');
  } else {
    transporter = createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  return transporter;
};

const sendMail = async ({ to, subject, html, text }) => {
  const t = await initMailer();
  const info = await t.sendMail({
    from: `"Auth System" <no-reply@authsystem.local>`,
    to,
    subject,
    text,
    html
  });

  // If using Ethereal, log preview URL
  if (getTestMessageUrl(info)) {
    console.log('Preview URL:', getTestMessageUrl(info));
  }

  return info;
};

export  { sendMail };
