import { Mail } from "./utils";

export function processMail(mail: Mail): void {
  console.log(`Processing email from ${mail.from} to ${mail.to}`);
  console.log(`Subject: ${mail.subject}`);
  console.log(`Body: ${mail.body}`);
}

// Example usage
const email: Mail = {
  from: "worker@company.com",
  to: ["customer@email.com"],
  subject: "Support Request Response",
  body: "Thank you for contacting us. We will get back to you shortly.",
  urgent: false
};

processMail(email);
