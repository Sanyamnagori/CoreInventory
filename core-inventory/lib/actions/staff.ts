"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { Role } from "@prisma/client"
import { sendApprovalEmail } from "@/lib/mail"

export async function getUsers() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        role: true,
        approved: true,
        createdAt: true,
      }
    })
    return users
  } catch (error) {
    console.error("Failed to fetch users:", error)
    return []
  }
}

export async function updateUserRole(userId: string, newRole: Role) {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role: newRole }
    })
    revalidatePath("/dashboard/staff")
    return { success: true, user: updatedUser }
  } catch (error: any) {
    console.error("Failed to update user role:", error)
    return { success: false, error: "Failed to update user role" }
  }
}

export async function toggleUserApproval(userId: string, approved: boolean) {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { approved }
    })
    revalidatePath("/dashboard/staff")
    
    // Send email if approved
    if (approved && updatedUser.email) {
      await sendApprovalEmail(updatedUser.email)
    }

    return { success: true, user: updatedUser }
  } catch (error: any) {
    console.error("Failed to toggle approval:", error)
    return { success: false, error: "Failed to update user approval status" }
  }
}
