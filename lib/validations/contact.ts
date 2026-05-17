const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 100;
const MAX_SUBJECT = 200;
const MAX_MESSAGE = 2000;

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<"name" | "email" | "subject" | "message", string>>;
}

export function validateContactPayload(body: unknown): ContactValidationResult {
  const errors: ContactValidationResult["errors"] = {};
  const obj = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : null;

  if (!obj) {
    return { valid: false, errors: { name: "Invalid request body" } };
  }

  const name = typeof obj.name === "string" ? obj.name.trim() : "";
  const email = typeof obj.email === "string" ? obj.email.trim() : "";
  const subject = typeof obj.subject === "string" ? obj.subject.trim() : "";
  const message = typeof obj.message === "string" ? obj.message.trim() : "";

  if (!name || name.length > MAX_NAME) {
    errors.name = name ? `Name must be at most ${MAX_NAME} characters` : "Name is required";
  }

  if (!email) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!subject || subject.length > MAX_SUBJECT) {
    errors.subject = subject
      ? `Subject must be at most ${MAX_SUBJECT} characters`
      : "Subject is required";
  }

  if (!message || message.length > MAX_MESSAGE) {
    errors.message = message
      ? `Message must be at most ${MAX_MESSAGE} characters`
      : "Message is required";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sanitizeString(value: string, maxLength: number): string {
  return value
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, "");
}
