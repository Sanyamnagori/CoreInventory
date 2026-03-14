import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import prisma from "@/lib/prisma"
import { sendEmail } from "@/lib/mail"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // Check if user already exists
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 })
    }

    // Hash password and create staff (pending approval)
    const passwordHash = await bcrypt.hash(password, 10)

    const newUser = await prisma.user.create({
      data: {
        email,
        passwordHash,
        role: "STAFF",
        approved: false,
      },
    })

    // Send Welcome/Pending Email (Server-side)
    try {
      await sendEmail({
        to: email,
        subject: 'CoreInventory: Access Request Received',
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded-lg: 12px;">
            <h2 style="color: #4f46e5;">Access Request Received</h2>
            <p style="color: #334155; font-size: 16px; line-height: 1.5;">Hi,</p>
            <p style="color: #334155; font-size: 16px; line-height: 1.5;">Thank you for registering with <strong>CoreInventory</strong>. Your request for access as Warehouse Staff is currently <strong>pending approval</strong>.</p>
            <p style="color: #334155; font-size: 16px; line-height: 1.5;">You will receive another email once your account has been verified and activated by a manager.</p>
            <p style="color: #64748b; font-size: 14px; margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 20px;">
              &copy; ${new Date().getFullYear()} CoreInventory Team
            </p>
          </div>
        `
      })
    } catch (mailError) {
      console.error("Failed to send welcome email:", mailError)
    }

    return NextResponse.json({
      message: "Account created successfully! Please wait for Manager approval before logging in.",
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
        approved: newUser.approved,
      },
    })
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
