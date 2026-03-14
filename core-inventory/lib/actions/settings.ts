"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function createWarehouse(data: { name: string; shortCode: string; address?: string }) {
  try {
    const warehouse = await prisma.warehouse.create({
      data: {
        name: data.name,
        shortCode: data.shortCode,
        address: data.address,
      }
    })

    revalidatePath("/dashboard/settings/locations")
    return { success: true, warehouse }
  } catch (error: any) {
    console.error("Failed to create warehouse:", error)
    return { success: false, error: "Failed to create warehouse" }
  }
}

export async function getWarehouses() {
  try {
    return await prisma.warehouse.findMany({
      orderBy: { name: "asc" }
    })
  } catch (error) {
    console.error("Get warehouses error:", error)
    return []
  }
}

export async function createLocation(data: { name: string; shortCode: string; warehouseId: string }) {
  try {
    const location = await prisma.location.create({
      data: {
        name: data.name,
        shortCode: data.shortCode,
        warehouseId: data.warehouseId,
        warehouseName: "Legacy", // Keep to satisfy old non-null constraint
      }
    })

    revalidatePath("/dashboard/settings/locations")
    revalidatePath("/dashboard/operations")
    revalidatePath("/dashboard")
    
    return { success: true, location }
  } catch (error: any) {
    console.error("Failed to create location:", error)
    return { success: false, error: "Failed to create location" }
  }
}

export async function getLocations() {
  try {
    return await prisma.location.findMany({
      include: {
        warehouse: true
      },
      orderBy: {
        name: "asc",
      },
    })
  } catch (error) {
    console.error("Get locations error:", error)
    return []
  }
}
