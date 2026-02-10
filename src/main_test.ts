import { processMail } from "./processMail";

const email = {
  from: "worker@company.com",
  to: ["customer@example.com"],
  subject: "Your Support Ticket",
  body: "We received your request and will respond soon.",
  urgent: false
};

processMail(email);
