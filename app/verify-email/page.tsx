"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Footer } from "@/components/footer"

const RESEND_COOLDOWN_SECONDS = 60

export default function VerifyEmailPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [isVerifying, setIsVerifying] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS)

  // Read the email from the query string on mount.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setEmail(params.get("email") || "")
  }, [])

  // Countdown for the "resend" cooldown.
  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft])

  const formatTime = (total: number) => {
    const m = Math.floor(total / 60)
      .toString()
      .padStart(2, "0")
    const s = (total % 60).toString().padStart(2, "0")
    return `${m}:${s}`
  }

  const handleVerify = async () => {
    if (code.length !== 6 || isVerifying) return
    setIsVerifying(true)
    setError(null)
    setInfo(null)

    try {
      const response = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Invalid verification code.")
      }

      router.push("/login?verified=1")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
      setCode("")
    } finally {
      setIsVerifying(false)
    }
  }

  const handleResend = async () => {
    if (secondsLeft > 0 || isResending) return
    setIsResending(true)
    setError(null)
    setInfo(null)

    try {
      const response = await fetch("/api/auth/send-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Couldn't resend the code.")
      }

      setInfo("A new code has been sent to your email.")
      setSecondsLeft(RESEND_COOLDOWN_SECONDS)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="fasfar" width={100} height={100} />
          </Link>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Back to login
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-12">
        <div className="w-full max-w-md mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8 text-center">
            <div className="mx-auto mb-6 relative h-20 w-20">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-50">
                <Mail className="h-9 w-9 text-rose-500" />
              </div>
              <span className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500 text-white ring-4 ring-white">
                <Check className="h-4 w-4" />
              </span>
            </div>

            <h1 className="text-2xl font-bold">Verify your email</h1>
            <p className="text-gray-500 mt-2">
              We&apos;ve sent a 6-digit code to
              <br />
              <span className="font-semibold text-rose-500 break-all">
                {email || "your email"}
              </span>
            </p>

            <div className="my-8 flex justify-center">
              <InputOTP
                maxLength={6}
                value={code}
                onChange={setCode}
                onComplete={handleVerify}
                disabled={isVerifying}
              >
                <InputOTPGroup className="gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <InputOTPSlot
                      key={i}
                      index={i}
                      className="h-14 w-12 rounded-md border-l text-xl font-semibold"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>

            <div className="text-sm text-gray-500 mb-6">
              {secondsLeft > 0 ? (
                <span>
                  Resend code in{" "}
                  <span className="font-semibold text-rose-500">{formatTime(secondsLeft)}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={isResending}
                  className="font-semibold text-rose-500 hover:underline disabled:opacity-50"
                >
                  {isResending ? "Sending..." : "Resend code"}
                </button>
              )}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
            {info && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
                <p className="text-green-700 text-sm">{info}</p>
              </div>
            )}

            <Button
              onClick={handleVerify}
              className="w-full bg-rose-500 hover:bg-rose-600"
              disabled={code.length !== 6 || isVerifying}
            >
              {isVerifying ? "Verifying..." : "Verify & Continue"}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
