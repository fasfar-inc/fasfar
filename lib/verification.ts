import bcrypt from "bcryptjs"

import { prisma } from "@/lib/prisma"
import { sendEmail } from "@/lib/email"

// How long a verification code stays valid.
export const VERIFICATION_CODE_TTL_MINUTES = 10

/** Generate a random 6-digit numeric code as a zero-padded string. */
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

function verificationEmailHtml(code: string): string {
  return `
  <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; color: #0f172a;">
    <h1 style="font-size: 22px; margin: 0 0 8px;">Verify your email</h1>
    <p style="color: #475569; margin: 0 0 24px;">Use the code below to finish creating your Fasfar account.</p>
    <div style="font-size: 34px; font-weight: 700; letter-spacing: 10px; text-align: center; background: #eff6ff; color: #1d4ed8; border-radius: 12px; padding: 20px 0;">
      ${code}
    </div>
    <p style="color: #64748b; font-size: 14px; margin: 24px 0 0;">
      This code expires in ${VERIFICATION_CODE_TTL_MINUTES} minutes. If you didn't request it, you can safely ignore this email.
    </p>
  </div>`
}

type MinimalUser = { id: number; email: string }

/**
 * Generate a fresh verification code for the user, store it hashed with an
 * expiry, and email it. Throws if the email fails to send.
 */
export async function issueVerificationCode(user: MinimalUser): Promise<void> {
  const code = generateVerificationCode()
  const hashedCode = await bcrypt.hash(code, 10)
  const expiresAt = new Date(Date.now() + VERIFICATION_CODE_TTL_MINUTES * 60 * 1000)

  await prisma.user.update({
    where: { id: user.id },
    data: {
      verificationCode: hashedCode,
      verificationCodeExpiresAt: expiresAt,
    },
  })

  await sendEmail({
    to: user.email,
    subject: "Your Fasfar verification code",
    html: verificationEmailHtml(code),
    text: `Your Fasfar verification code is ${code}. It expires in ${VERIFICATION_CODE_TTL_MINUTES} minutes.`,
  })
}

export type VerifyResult = "verified" | "already_verified" | "invalid" | "expired" | "not_found"

/**
 * Check a submitted code against the stored hash and mark the user verified.
 */
export async function checkVerificationCode(email: string, code: string): Promise<VerifyResult> {
  const user = await prisma.user.findUnique({ where: { email } })

  if (!user) return "not_found"
  if (user.isVerified) return "already_verified"
  if (!user.verificationCode || !user.verificationCodeExpiresAt) return "invalid"
  if (user.verificationCodeExpiresAt.getTime() < Date.now()) return "expired"

  const matches = await bcrypt.compare(code, user.verificationCode)
  if (!matches) return "invalid"

  await prisma.user.update({
    where: { id: user.id },
    data: {
      isVerified: true,
      verificationCode: null,
      verificationCodeExpiresAt: null,
    },
  })

  return "verified"
}
