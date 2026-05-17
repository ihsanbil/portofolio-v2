import { NextRequest, NextResponse } from "next/server";
import { submitContact } from "@/lib/services/contactService";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await submitContact(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.message, errors: result.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    console.error("[API] POST /api/contact:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process your message" },
      { status: 500 }
    );
  }
}
