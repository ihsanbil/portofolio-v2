import {
  validateContactPayload,
  sanitizeString,
} from "@/lib/validations/contact";
import type { ContactPayload } from "@/lib/types";
import { prisma } from "@/lib/prisma";

const MAX_NAME = 100;
const MAX_SUBJECT = 200;
const MAX_MESSAGE = 2000;

export interface ContactServiceResult {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export async function submitContact(payload: unknown): Promise<ContactServiceResult> {
  const validation = validateContactPayload(payload);
  if (!validation.valid) {
    return {
      success: false,
      message: "Validation failed",
      errors: validation.errors as Record<string, string>,
    };
  }

  const body = payload as Record<string, string>;
  const sanitized: ContactPayload = {
    name: sanitizeString(body.name, MAX_NAME),
    email: sanitizeString(body.email, 254),
    subject: sanitizeString(body.subject, MAX_SUBJECT),
    message: sanitizeString(body.message, MAX_MESSAGE),
  };

  // Save to database
  try {
    await prisma.contactMessage.create({
      data: {
        name: sanitized.name,
        email: sanitized.email,
        subject: sanitized.subject,
        message: sanitized.message,
      },
    });

    return {
      success: true,
      message: "Thank you. Your message has been sent.",
    };
  } catch (error) {
    console.error("[Contact] Database error:", error);
    return {
      success: false,
      message: "Failed to save message to database.",
    };
  }
}
