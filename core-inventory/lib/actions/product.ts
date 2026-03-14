"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { ProductSchema, type ProductFormValues } from "@/lib/validations/product"

export async function createProduct(data: ProductFormValues) {
  const validated = ProductSchema.parse(data)

  try {
    const product = await prisma.$transaction(async (tx: any) => {
      const p = await tx.product.create({
        data: {
          sku: validated.sku,
          name: validated.name,
          shortName: validated.shortName,
          categoryId: validated.categoryId,
          hsnSac: validated.hsnSac,
          uom: validated.uom,
          price: validated.price,
          reorderLevel: validated.reorderLevel,
          maintainStock: validated.maintainStock,
          isFixedAsset: validated.isFixedAsset,
          status: validated.status,
        }
      })

      if (validated.initialStock && validated.initialStock > 0 && validated.initialLocationId) {
        // Find an admin user to attach the document to (simple workaround for now)
        const adminUser = await tx.user.findFirst({ where: { role: "MANAGER" } })
        
        await tx.stock.create({
          data: {
            productId: p.id,
            locationId: validated.initialLocationId,
            quantity: validated.initialStock
          }
        })

        if (adminUser) {
          const doc = await tx.document.create({
            data: { type: "RECEIPT", status: "DONE", userId: adminUser.id }
          })
          await tx.transaction.create({
            data: {
              productId: p.id,
              documentId: doc.id,
              toLocationId: validated.initialLocationId,
              quantity: validated.initialStock
            }
          })
        }
      }
      return p
    })

    revalidatePath("/dashboard/products")
    revalidatePath("/dashboard")
    return { success: true, product }
  } catch (error) {
    console.error("Failed to create product:", error)
    return { success: false, error: "Failed to create product. SKU might already exist." }
  }
}

export async function getProducts() {
  try {
    return await prisma.product.findMany({
      include: {
        category: true,
        stock: {
          include: {
            location: {
              include: {
                warehouse: true
              }
            }
          }
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })
  } catch (error) {
    console.error("Get products error:", error)
    return []
  }
}

export async function getCategories() {
  try {
    return await prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    })
  } catch (error) {
    console.error("Get categories error:", error)
    return []
  }
}
