import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import crypto from "crypto"
import { sendOTPEmail } from "@/lib/mail"

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return NextResponse.json({ error: "Email not registered" }, { status: 404 })
    }

    // Generate a 6-digit numeric OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString()
    
    // Set expiration to 15 minutes from now
    const otpExpiresAt = new Date(Date.now() + 15 * 60 * 1000)

    // Save to the database
    await prisma.user.update({
      where: { id: user.id },
      data: {
        otpCode,
        otpExpiresAt,
      }
    })

    // Send OTP via email
    const mailRes = await sendOTPEmail(email, otpCode)

    if (!mailRes.success) {
      console.error("Failed to send OTP email:", mailRes.error)
      // We still return success to the user to avoid revealing email existence, 
      // but log the error for internal debugging.
    }

    return NextResponse.json({ 
      message: "If this email is registered, an OTP will be sent.",
    })

  } catch (error) {
    console.error("Forgot password error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
