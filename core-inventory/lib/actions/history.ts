"use server"

import prisma from "@/lib/prisma"

export async function getTransactions() {
  try {
    return await prisma.transaction.findMany({
      include: {
        product: true,
        document: {
          include: {
            createdBy: true
          }
        },
        fromLocation: true,
        toLocation: true,
      },
      orderBy: {
        timestamp: 'desc'
      },
      take: 100 // Limit to recent 100 for performance
    })
  } catch (error) {
    console.error("Failed to fetch transactions:", error)
    return []
  }
}
