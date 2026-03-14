import "dotenv/config"
import { PrismaClient } from "../node_modules/.prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding Database with Tech Hardware Sample Data...")

  // 1. Clear existing data (be careful in production!)
  await prisma.transaction.deleteMany()
  await prisma.stock.deleteMany()
  await prisma.document.deleteMany()
  await prisma.location.deleteMany()
  await prisma.warehouse.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  // Keep users for easy login, but ensure admin exists
  
  // Create / Ensure admin user
  const adminHash = await bcrypt.hash("admin123", 10)
  const admin = await prisma.user.upsert({
    where: { email: "admin@coreinv.com" },
    update: { role: "MANAGER", approved: true },
    create: {
      email: "admin@coreinv.com",
      passwordHash: adminHash,
      role: "MANAGER",
      approved: true,
    },
  })
  
  // Ensure a generic staff user exists
  const staffHash = await bcrypt.hash("staff123", 10)
  const staff = await prisma.user.upsert({
    where: { email: "staff@coreinv.com" },
    update: { role: "STAFF", approved: true },
    create: {
      email: "staff@coreinv.com",
      passwordHash: staffHash,
      role: "STAFF",
      approved: true,
    },
  })
  console.log(`Users verified: ${admin.email}, ${staff.email}`)

  // 2. Warehouses
  const whMain = await prisma.warehouse.create({
    data: { name: "Silicon Valley HQ", shortCode: "SV-01", address: "1 Hacker Way" }
  })
  const whEu = await prisma.warehouse.create({
    data: { name: "Euro Distribution Engine", shortCode: "EU-02", address: "Berlin Tech Hub" }
  })
  console.log("Warehouses generated.")

  // 3. Locations
  const locs = {
    svReceiving: await prisma.location.create({ data: { name: "Receiving Dock SV", shortCode: "RCV-SV", warehouseName: whMain.name, warehouseId: whMain.id } }),
    svStorageA: await prisma.location.create({ data: { name: "High-Value Vault", shortCode: "HV-A1", warehouseName: whMain.name, warehouseId: whMain.id } }),
    svStorageB: await prisma.location.create({ data: { name: "General Components", shortCode: "GEN-B1", warehouseName: whMain.name, warehouseId: whMain.id } }),
    euReceiving: await prisma.location.create({ data: { name: "Inbound Checkpoint", shortCode: "IN-EU", warehouseName: whEu.name, warehouseId: whEu.id } }),
    euStorage: await prisma.location.create({ data: { name: "Main European Rack", shortCode: "RACK-E1", warehouseName: whEu.name, warehouseId: whEu.id } }),
  }
  console.log("Locations generated.")

  // 4. Categories
  const catCPU = await prisma.category.create({ data: { name: "Processors (CPU)" } })
  const catGPU = await prisma.category.create({ data: { name: "Graphics Cards (GPU)" } })
  const catRAM = await prisma.category.create({ data: { name: "Memory (RAM)" } })
  const catBoard = await prisma.category.create({ data: { name: "Motherboards" } })
  const catCases = await prisma.category.create({ data: { name: "Chassis & Cases" } })
  
  // 5. Products
  const productsData = [
    { sku: "CPU-X9-9900", name: "Core i9-14900K Processor", shortName: "i9-14900K", categoryId: catCPU.id, price: 589.99, reorderLevel: 50 },
    { sku: "CPU-R9-7950", name: "Ryzen 9 7950X3D", shortName: "R9-7950", categoryId: catCPU.id, price: 649.00, reorderLevel: 30 },
    { sku: "GPU-NV-4090", name: "RTX 4090 24GB GDDR6X", shortName: "RTX-4090", categoryId: catGPU.id, price: 1599.00, reorderLevel: 15 },
    { sku: "GPU-NV-4070", name: "RTX 4070 SUPER 12GB", shortName: "RTX-4070S", categoryId: catGPU.id, price: 599.00, reorderLevel: 100 },
    { sku: "RAM-DR5-32G", name: "32GB (2x16GB) DDR5 6000MHz", shortName: "32GB-D5", categoryId: catRAM.id, price: 115.00, reorderLevel: 200 },
    { sku: "RAM-DR4-16G", name: "16GB (2x8GB) DDR4 3200MHz", shortName: "16GB-D4", categoryId: catRAM.id, price: 45.00, reorderLevel: 500 },
    { sku: "MB-Z790-WIF", name: "Z790 ATX Motherboard WiFi 7", shortName: "Z790-ATX", categoryId: catBoard.id, price: 299.99, reorderLevel: 40 },
    { sku: "MB-B650-MIT", name: "B650 Mini-ITX Board", shortName: "B650-ITX", categoryId: catBoard.id, price: 219.00, reorderLevel: 25 },
    { sku: "CAS-MID-BLK", name: "Mid-Tower TG Case Black", shortName: "MidT-Blk", categoryId: catCases.id, price: 99.00, reorderLevel: 60 },
    { sku: "CAS-SFF-WHT", name: "SFF Mini-ITX Case White", shortName: "SFF-Wht", categoryId: catCases.id, price: 149.00, reorderLevel: 30 },
  ]

  const createdProducts: any[] = []
  for (const p of productsData) {
    createdProducts.push(await prisma.product.create({ data: p }))
  }
  console.log("Products generated.")

  // Helper function to create operations
  const createOperation = async (
    type: "RECEIPT" | "DELIVERY" | "INTERNAL" | "ADJUSTMENT",
    status: "DRAFT" | "WAITING" | "READY" | "DONE",
    ref: string,
    contact: string | null,
    daysAgo: number,
    lines: { productSku: string; qty: number; from?: string; to?: string }[]
  ) => {
    const docDate = new Date()
    docDate.setDate(docDate.getDate() - daysAgo)

    const doc = await prisma.document.create({
      data: {
        type,
        status,
        reference: ref,
        contactName: contact,
        scheduledDate: docDate,
        timestamp: docDate,
        userId: type === 'DELIVERY' ? staff.id : admin.id,
      }
    })

    if (status === 'DONE') {
      for (const line of lines) {
        const prod = createdProducts.find(p => p.sku === line.productSku)
        if (!prod) continue

        // Create transaction
        await prisma.transaction.create({
          data: {
            productId: prod.id,
            documentId: doc.id,
            fromLocationId: line.from || null,
            toLocationId: line.to || null,
            quantity: line.qty,
            timestamp: docDate
          }
        })

        // Update Stock
        if (line.to) {
          const stockTo = await prisma.stock.findUnique({
            where: { productId_locationId: { productId: prod.id, locationId: line.to } }
          })
          if (stockTo) {
            await prisma.stock.update({
              where: { id: stockTo.id },
              data: { quantity: stockTo.quantity + line.qty }
            })
          } else {
            await prisma.stock.create({
              data: { productId: prod.id, locationId: line.to, quantity: line.qty }
            })
          }
        }

        if (line.from) {
          const stockFrom = await prisma.stock.findUnique({
             where: { productId_locationId: { productId: prod.id, locationId: line.from } }
          })
          if (stockFrom) {
            await prisma.stock.update({
              where: { id: stockFrom.id },
              data: { quantity: Math.max(0, stockFrom.quantity - line.qty) } // prevent negative just in case
            })
          }
        }
      }
    }
  }

  console.log("Generating Operations History...")
  
  // Initial massive receipt to HQ
  await createOperation("RECEIPT", "DONE", "PO-NVIDIA-001", "Nvidia Corp", 30, [
    { productSku: "GPU-NV-4090", qty: 50, to: locs.svStorageA.id },
    { productSku: "GPU-NV-4070", qty: 200, to: locs.svStorageB.id },
  ])

  await createOperation("RECEIPT", "DONE", "PO-INTEL-002", "Intel Distribution", 28, [
    { productSku: "CPU-X9-9900", qty: 150, to: locs.svStorageA.id },
  ])

  await createOperation("RECEIPT", "DONE", "PO-AMD-003", "AMD Direct", 25, [
    { productSku: "CPU-R9-7950", qty: 100, to: locs.svStorageB.id },
  ])

  await createOperation("RECEIPT", "DONE", "PO-CORSAIR-004", "Corsair Memory", 20, [
    { productSku: "RAM-DR5-32G", qty: 500, to: locs.svStorageB.id },
    { productSku: "CAS-MID-BLK", qty: 200, to: locs.svReceiving.id }, // Left in receiving
  ])

  // Internal Transfers HQ to EU
  await createOperation("INTERNAL", "DONE", "TRF-SV-EU-1", "Internal Logistics", 15, [
    { productSku: "GPU-NV-4090", qty: 10, from: locs.svStorageA.id, to: locs.euStorage.id },
    { productSku: "RAM-DR5-32G", qty: 150, from: locs.svStorageB.id, to: locs.euStorage.id },
    { productSku: "CPU-X9-9900", qty: 40, from: locs.svStorageA.id, to: locs.euStorage.id },
  ])

  // Deliveries to Customers
  await createOperation("DELIVERY", "DONE", "SO-MICRO-991", "MicroCenter Retail", 10, [
    { productSku: "GPU-NV-4070", qty: 30, from: locs.svStorageB.id },
    { productSku: "CPU-X9-9900", qty: 20, from: locs.svStorageA.id },
    { productSku: "RAM-DR5-32G", qty: 100, from: locs.svStorageB.id },
  ])

  await createOperation("DELIVERY", "DONE", "SO-EU-AMAZON", "Amazon EU Sarl", 5, [
    { productSku: "GPU-NV-4090", qty: 2, from: locs.euStorage.id },
    { productSku: "CPU-X9-9900", qty: 15, from: locs.euStorage.id },
  ])

  // Some pending operations to populate the dashboard 'waiting' metrics
  await createOperation("RECEIPT", "WAITING", "PO-ASUS-005", "ASUS Global", 2, []) // Scheduled 2 days ago (Late)
  await createOperation("DELIVERY", "READY", "SO-NEWEGG-112", "Newegg Inc", -2, []) // Scheduled 2 days in future
  await createOperation("DELIVERY", "DRAFT", "SO-BESTBUY-113", "BestBuy Local", -5, [])

  console.log("Database Seed Complete!")
}

main()
  .catch((e) => {
    console.error("Seed error:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
