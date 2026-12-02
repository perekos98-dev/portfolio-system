// Texts, types and checks of the contact form. Shared by the Server Action (the real check)
// and by the form component (field names, texts of the status messages).

export const MESSAGE_MAX_LENGTH = 1000;

export const contactTexts = {
  nameEmpty: "Enter your name",
  emailEmpty: "Enter your email address",
  emailInvalid: "Enter an email address like name@example.com",
  messageEmpty: "Tell me a little about your project or vacancy",
  messageTooLong: "Message must be 1000 characters or fewer",
  summaryTitle: "Check the form",
  sending: "Sending…",
  success: "Thank you! Your request has been sent. I'll reply within one working day.",
  failure: "Your request was not sent. Try again or email me at perekos98@gmail.com",
} as const;

// Neutral name of the honeypot field: it does not look like any contact field.
export const HONEYPOT_NAME = "ref_code";

export type ContactValues = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export type ContactState = {
  status: "idle" | "invalid" | "success" | "failed";
  values: ContactValues;
  errors: ContactErrors;
};

export const initialContactState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function read(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function readContactValues(formData: FormData): ContactValues {
  return {
    name: read(formData, "name"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };
}

export function validateContact({ name, email, message }: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!name) errors.name = contactTexts.nameEmpty;
  if (!email) errors.email = contactTexts.emailEmpty;
  else if (!EMAIL_PATTERN.test(email)) errors.email = contactTexts.emailInvalid;
  if (!message) errors.message = contactTexts.messageEmpty;
  else if (message.length > MESSAGE_MAX_LENGTH) errors.message = contactTexts.messageTooLong;
  return errors;
}
