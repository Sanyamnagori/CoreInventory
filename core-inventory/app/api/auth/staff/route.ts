import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET - List all staff users (for manager to see)
export async function GET() {
  const staff = await prisma.user.findMany({
    where: { role: "STAFF" },
    select: {
      id: true,
      email: true,
      approved: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json({ staff })
}

// PATCH - Approve or reject a staff user
export async function PATCH(request: NextRequest) {
  try {
    const { staffId, action } = await request.json()

    const staff = await prisma.user.findUnique({ where: { id: staffId } })
    if (!staff) {
      return NextResponse.json({ error: "Staff member not found" }, { status: 404 })
    }

    if (action === "approve") {
      await prisma.user.update({
        where: { id: staffId },
        data: { approved: true },
      })
      return NextResponse.json({ message: `${staff.email} has been approved` })
    } else if (action === "reject") {
      await prisma.user.delete({ where: { id: staffId } })
      return NextResponse.json({ message: `${staff.email} has been rejected and removed` })
    }

    return NextResponse.json({ error: "Invalid action. Use 'approve' or 'reject'" }, { status: 400 })
  } catch (error) {
    console.error("Staff management error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
