"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { DocType, DocStatus } from "@prisma/client"

interface MoveStockParams {
  productId: string
  quantity: number
  type: DocType
  fromLocationId?: string
  toLocationId?: string
  userId: string
  status?: DocStatus
}

/**
 * Atomic stock movement function.
 * Ensures Stock Balance and Ledger (Transaction) are updated together.
 */
export async function moveStock({
  productId,
  quantity,
  type,
  fromLocationId,
  toLocationId,
  userId,
  status = DocStatus.DONE,
}: MoveStockParams) {
  try {
    return await prisma.$transaction(async (tx: any) => {
    // 0. Ensure user exists (workaround for mocked frontend user)
    let validUserId = userId
    let userRole = "STAFF"
    const user = await tx.user.findUnique({ where: { id: userId } })
    if (!user) {
      const admin = await tx.user.findFirst({ where: { role: "MANAGER" } })
      if (!admin) throw new Error("No valid user found to record transaction")
      validUserId = admin.id
      userRole = admin.role
    } else {
      userRole = user.role
    }

    // Role Validation: Staff cannot perform receipts or deliveries
    if (userRole === "STAFF" && (type === DocType.RECEIPT || type === DocType.DELIVERY)) {
      throw new Error("Unauthorized: Staff members can only perform internal transfers, pickups and stock adjustments.")
    }

    // 1. Create the Document
    const document = await tx.document.create({
      data: {
        type,
        status: status, 
        userId: validUserId,
      }
    })

    // 2. Create the Ledger Entry
    const transaction = await tx.transaction.create({
      data: {
        productId,
        documentId: document.id,
        fromLocationId,
        toLocationId,
        quantity,
      }
    })

    // 3. Update Stock Balances
    
    // Decrease from source
    if (fromLocationId) {
      const sourceStock = await tx.stock.findUnique({
        where: { productId_locationId: { productId, locationId: fromLocationId } }
      })

      if (!sourceStock || sourceStock.quantity < quantity) {
        throw new Error("Insufficient stock in source location")
      }

      await tx.stock.update({
        where: { productId_locationId: { productId, locationId: fromLocationId } },
        data: { quantity: { decrement: quantity } }
      })
    }

    // Increase in destination
    if (toLocationId) {
      await tx.stock.upsert({
        where: { productId_locationId: { productId, locationId: toLocationId } },
        update: { quantity: { increment: quantity } },
        create: { productId, locationId: toLocationId, quantity }
      })
    }

    revalidatePath("/dashboard")
    revalidatePath("/dashboard/products")
    revalidatePath("/dashboard/history")
    revalidatePath("/dashboard/operations")

    return { success: true, transactionId: transaction.id }
  })
  } catch (error: any) {
    console.error("MoveStock Error:", error)
    return { success: false, error: error.message || "Failed to move stock" }
  }
}

export async function adjustStock({
  productId,
  locationId,
  countedQuantity,
  userId,
}: {
  productId: string
  locationId: string
  countedQuantity: number
  userId: string
}) {
  try {
    return await prisma.$transaction(async (tx: any) => {
    // 1. Get current stock
    const currentStock = await tx.stock.findUnique({
      where: { productId_locationId: { productId, locationId } }
    })

    const currentQty = currentStock?.quantity || 0
    const difference = countedQuantity - currentQty

    // If no change, just return
    if (difference === 0) {
      return { success: true, message: "No adjustment needed" }
    }

    // Ensure user exists (workaround for mocked frontend user)
    let validUserId = userId
    const user = await tx.user.findUnique({ where: { id: userId } })
    if (!user) {
      const admin = await tx.user.findFirst({ where: { role: "MANAGER" } })
      if (!admin) throw new Error("No valid user found to record transaction")
      validUserId = admin.id
    }

    // 2. Create the Document
    const document = await tx.document.create({
      data: {
        type: DocType.ADJUSTMENT,
        status: DocStatus.DONE,
        userId: validUserId,
      }
    })

    // 3. Create Ledger Entry
    const transaction = await tx.transaction.create({
      data: {
        productId,
        documentId: document.id,
        // If difference > 0, we treat it as received into the location
        toLocationId: difference > 0 ? locationId : undefined,
        // If difference < 0, we treat it as removed from the location
        fromLocationId: difference < 0 ? locationId : undefined,
        quantity: Math.abs(difference),
      }
    })

    // 4. Update Stock Balance
    await tx.stock.upsert({
      where: { productId_locationId: { productId, locationId } },
      update: { quantity: countedQuantity },
      create: { productId, locationId, quantity: countedQuantity }
    })

    revalidatePath("/")
    revalidatePath("/products")
    revalidatePath("/history")
    revalidatePath("/operations")

    return { success: true, transactionId: transaction.id, difference }
  })
  } catch (error: any) {
    console.error("AdjustStock Error:", error)
    return { success: false, error: error.message || "Failed to adjust stock" }
  }
}

export async function getPendingDeliveries() {
  try {
    return await prisma.document.findMany({
      where: {
        type: DocType.DELIVERY,
        status: DocStatus.WAITING,
      },
      include: {
        transactions: {
          include: {
            product: true,
            fromLocation: true,
            toLocation: true,
          }
        },
        createdBy: true,
      },
      orderBy: { timestamp: 'desc' },
    })
  } catch (err) {
    console.error("Failed to fetch pending deliveries:", err)
    return []
  }
}

export async function confirmPickup(documentId: string) {
  try {
    await prisma.document.update({
      where: { id: documentId },
      data: { status: DocStatus.DONE }
    })
    
    revalidatePath("/dashboard/operations")
    revalidatePath("/dashboard/history")
    
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
