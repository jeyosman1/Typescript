// Discriminated Union Practice
// A notification system with different types of notifications

type Notification =
  | { type: "email"; to: string; subject: string }
  | { type: "sms"; phoneNumber: string; message: string }
  | { type: "push"; deviceId: string; title: string; body: string };

// TODO: Write a function called sendNotification that:
// 1. Takes a Notification as parameter
// 2. Returns a string describing what was sent
// 3. Uses the "type" property to determine which kind of notification it is

// Example outputs:
// Email notification: "Sent email to user@example.com with subject: Hello"
// SMS notification: "Sent SMS to +1234567890: Welcome!"
// Push notification: "Sent push to device-123: New Message - You have mail"

function sendNotification(notification: Notification): string {
  // Your code here
  return "";
}

// Test cases
const emailNotif: Notification = {
  type: "email",
  to: "alice@example.com",
  subject: "Welcome to TypeScript!",
};

const smsNotif: Notification = {
  type: "sms",
  phoneNumber: "+1234567890",
  message: "Your code is 123456",
};

const pushNotif: Notification = {
  type: "push",
  deviceId: "device-abc-123",
  title: "New Message",
  body: "You have 3 unread messages",
};

// Uncomment these to test:
// console.log(sendNotification(emailNotif));
// console.log(sendNotification(smsNotif));
// console.log(sendNotification(pushNotif));
