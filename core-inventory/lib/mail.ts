import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async ({ to, subject, html }: { to: string; subject: string; html: string }) => {
  try {
    const info = await transporter.sendMail({
      from: `"CoreInventory" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log('Message sent: %s', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
};

export const sendApprovalEmail = async (email: string) => {
  const subject = 'CoreInventory: Account Approved';
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded-lg: 12px;">
      <h2 style="color: #4f46e5;">Welcome to CoreInventory!</h2>
      <p style="color: #334155; font-size: 16px; line-height: 1.5;">Hi there,</p>
      <p style="color: #334155; font-size: 16px; line-height: 1.5;">Your account has been <strong>approved</strong> by the administrator. You can now log in to the dashboard and start managing inventory.</p>
      <div style="margin: 30px 0;">
        <a href="${process.env.NEXTAUTH_URL}/login" style="background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold;">Login to Dashboard</a>
      </div>
      <p style="color: #64748b; font-size: 14px; margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 20px;">
        If you have any questions, please contact your manager.<br>
        &copy; ${new Date().getFullYear()} CoreInventory Team
      </p>
    </div>
  `;
  return sendEmail({ to: email, subject, html });
};

export const sendOTPEmail = async (email: string, otp: string) => {
  const subject = 'CoreInventory: Password Reset OTP';
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 40px; border: 1px solid #e2e8f0; border-radius: 24px; background-color: #ffffff; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);">
      <div style="text-align: center; margin-bottom: 30px;">
        <div style="display: inline-block; padding: 12px; background-color: #4f46e5; border-radius: 16px;">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
        </div>
        <h2 style="color: #0f172a; font-size: 24px; font-weight: 800; margin-top: 20px; letter-spacing: -0.025em;">Reset Your Password</h2>
      </div>
      
      <p style="color: #475569; font-size: 16px; line-height: 1.6; text-align: center;">You requested a password reset. Use the following dynamic code to proceed. This code is valid for <strong>15 minutes</strong>.</p>
      
      <div style="margin: 40px 0; text-align: center;">
        <div style="display: inline-block; background-color: #f8fafc; border: 2px solid #e2e8f0; border-radius: 20px; padding: 24px 48px;">
          <span style="font-family: monospace; font-size: 36px; font-weight: 900; color: #4f46e5; letter-spacing: 8px;">${otp}</span>
        </div>
      </div>
      
      <p style="color: #94a3b8; font-size: 13px; line-height: 1.5; text-align: center; margin-top: 40px; border-top: 1px solid #f1f5f9; padding-top: 24px;">
        If you didn't request this, you can safely ignore this email. Someone else probably entered your email address by mistake.<br><br>
        &copy; ${new Date().getFullYear()} CoreInventory Team
      </p>
    </div>
  `;
  return sendEmail({ to: email, subject, html });
};
