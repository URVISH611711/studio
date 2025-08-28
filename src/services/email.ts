/**
 * @fileoverview A mock email sending service.
 * In a real application, this would be replaced with a proper email service
 * like SendGrid, Mailgun, or AWS SES.
 */

interface EmailOptions {
  to: string;
  subject: string;
  body: string;
}

/**
 * Sends an email.
 * This is a mock implementation that logs the email to the console.
 * @param options The email options.
 */
export async function sendEmail(options: EmailOptions): Promise<void> {
  const fromEmail = "baraiyaurvish611@gmail.com";
  console.log("--- Sending Email ---");
  console.log(`From: ${fromEmail}`);
  console.log(`To: ${options.to}`);
  console.log(`Subject: ${options.subject}`);
  console.log(`Body:\n${options.body}`);
  console.log("---------------------");
  
  // In a real implementation, you would add your email sending logic here.
  // For example, using a library like `nodemailer` or an API client for your email provider.
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  console.log("Email sent successfully (simulated).");
}
