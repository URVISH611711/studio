/**
 * @fileoverview Email sending service using SendGrid.
 */
import sgMail from '@sendgrid/mail';

interface EmailOptions {
  to: string;
  subject: string;
  body: string;
}

/**
 * Sends an email using SendGrid.
 * @param options The email options.
 */
export async function sendEmail(options: EmailOptions): Promise<void> {
  const apiKey = process.env.SENDGRID_API_KEY;

  if (!apiKey) {
    console.error("SENDGRID_API_KEY is not set. Email will be logged to console instead.");
    // Fallback to logging if API key is not available
    logEmailToConsole(options);
    return;
  }

  sgMail.setApiKey(apiKey);
  
  const fromEmail = "baraiyaurvish611@gmail.com";

  const msg = {
    to: options.to,
    from: fromEmail, 
    subject: options.subject,
    html: options.body,
  };

  try {
    await sgMail.send(msg);
    console.log(`Email sent successfully to ${options.to}`);
  } catch (error) {
    console.error("Error sending email with SendGrid:", error);
    if (error.response) {
      console.error(error.response.body)
    }
    // Optionally, you could add a fallback here to log the email if sending fails
    // logEmailToConsole(options);
  }
}

/**
 * Logs email to the console as a fallback.
 * @param options The email options.
 */
function logEmailToConsole(options: EmailOptions): void {
  const fromEmail = "baraiyaurvish611@gmail.com";
  console.log("--- [FALLBACK] Logging Email ---");
  console.log(`From: ${fromEmail}`);
  console.log(`To: ${options.to}`);
  console.log(`Subject: ${options.subject}`);
  console.log(`Body:\n${options.body}`);
  console.log("--------------------------------");
}
