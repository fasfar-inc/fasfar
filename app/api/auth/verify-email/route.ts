import { NextResponse } from "next/server"

import { checkVerificationCode } from "@/lib/verification"

// POST /api/auth/verify-email
// Body: { email, code }
// Validates the 6-digit code and marks the account verified.
export async function POST(request: Request) {
  try {
    const { email, code } = await request.json()

    if (!email || !code) {
      return NextResponse.json(
        { error: "Email and code are required" },
        { status: 400 },
      )
    }

    const result = await checkVerificationCode(email, String(code).trim())

    switch (result) {
      case "verified":
      case "already_verified":
        return NextResponse.json({ success: true })
      case "expired":
        return NextResponse.json(
          { error: "This code has expired. Please request a new one." },
          { status: 400 },
        )
      case "not_found":
      case "invalid":
      default:
        return NextResponse.json(
          { error: "Invalid verification code." },
          { status: 400 },
        )
    }
  } catch (error) {
    console.error("Error verifying email:", error)
    return NextResponse.json(
      { error: "Failed to verify email" },
      { status: 500 },
    )
  }
}
