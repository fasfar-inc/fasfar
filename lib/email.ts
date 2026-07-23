import axios from "axios"

/**
 * Simple, provider-agnostic email sender.
 *
 * Configure ONE of the following in your environment:
 *  - RESEND_API_KEY      -> sends through the Resend REST API (recommended, no extra deps)
 *  - SENDGRID_API_KEY    -> sends through the SendGrid REST API
 *
 * In both cases set EMAIL_FROM (e.g. "Fasfar <no-reply@yourdomain.com>") to a
 * sender address that is verified with your provider.
 *
 * If no provider is configured we fall back to logging the email to the server
 * console in non-production so the flow can still be tested locally. In
 * production a missing configuration throws so the failure is visible.
 */

export type SendEmailOptions = {
  to: string
  subject: string
  html: string
  text?: string
}

const DEFAULT_FROM = "Fasfar <onboarding@resend.dev>"

function getFrom(): string {
  return process.env.EMAIL_FROM || process.env.SMTP_FROM || DEFAULT_FROM
}

async function sendWithResend(options: SendEmailOptions): Promise<void> {
  await axios.post(
    "https://api.resend.com/emails",
    {
      from: getFrom(),
      to: [options.to],
      subject: options.subject,
      html: options.html,
      text: options.text,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      timeout: 15000,
    },
  )
}

async function sendWithSendgrid(options: SendEmailOptions): Promise<void> {
  await axios.post(
    "https://api.sendgrid.com/v3/mail/send",
    {
      personalizations: [{ to: [{ email: options.to }] }],
      from: { email: parseAddress(getFrom()) },
      subject: options.subject,
      content: [
        ...(options.text ? [{ type: "text/plain", value: options.text }] : []),
        { type: "text/html", value: options.html },
      ],
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
        "Content-Type": "application/json",
      },
      timeout: 15000,
    },
  )
}

// Extract the bare email address out of a "Name <email>" string.
function parseAddress(from: string): string {
  const match = from.match(/<([^>]+)>/)
  return match ? match[1] : from
}

export async function sendEmail(options: SendEmailOptions): Promise<void> {
  try {
    if (process.env.RESEND_API_KEY) {
      await sendWithResend(options)
      return
    }

    if (process.env.SENDGRID_API_KEY) {
      await sendWithSendgrid(options)
      return
    }

    // No provider configured.
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "No email provider configured. Set RESEND_API_KEY or SENDGRID_API_KEY.",
      )
    }

    // Local/dev fallback: log so the flow is testable without a provider.
    console.warn(
      `[email] No email provider configured — logging instead of sending.\n` +
        `  To: ${options.to}\n  Subject: ${options.subject}\n  ${options.text ?? ""}`,
    )
  } catch (error) {
    // Surface provider errors with a clear message but never leak the API key.
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      const data = error.response?.data
      console.error("[email] Provider request failed:", status, data)
      throw new Error(`Email provider request failed (status ${status ?? "unknown"})`)
    }
    throw error
  }
}
