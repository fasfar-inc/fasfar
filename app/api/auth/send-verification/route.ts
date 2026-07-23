import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"
import { issueVerificationCode } from "@/lib/verification"

// POST /api/auth/send-verification
// Body: { email }
// (Re)generates a 6-digit code for the user and emails it.
export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    const user = await prisma.user.findUnique({ where: { email } })

    // Do not reveal whether an account exists.
    if (!user) {
      return NextResponse.json({ success: true })
    }

    if (user.isVerified) {
      return NextResponse.json({ success: true, alreadyVerified: true })
    }

    await issueVerificationCode({ id: user.id, email: user.email })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending verification code:", error)
    return NextResponse.json(
      { error: "Failed to send verification code" },
      { status: 500 },
    )
  }
}
