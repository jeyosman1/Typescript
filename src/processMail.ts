import { Mail } from "./utils";

export function processMail(mail: Mail) {
  console.log(`From: ${mail.from}`);
  console.log(`To: ${mail.to}`);
  console.log(`Subject: ${mail.subject}`);
  console.log(`Body: ${mail.body}`);
}