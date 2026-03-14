require("dotenv").config()
const { PrismaClient } = require("@prisma/client")
const bcrypt = require("bcryptjs")

async function main() {
  const url = process.env.DATABASE_URL
  console.log("DB URL:", url ? url.substring(0, 30) + "..." : "NOT SET")

  const prisma = new PrismaClient({
    datasources: {
      db: {
        url: url,
      },
    },
  })

  console.log("Seeding database...")

  const adminHash = await bcrypt.hash("admin123", 10)
  const admin = await prisma.user.upsert({
    where: { email: "admin@coreinv.com" },
    update: {},
    create: {
      email: "admin@coreinv.com",
      passwordHash: adminHash,
      role: "MANAGER",
      approved: true,
    },
  })
  console.log("Admin user created:", admin.email)

  const categories = ["Raw Materials", "Finished Goods", "Packaging", "Spare Parts"]
  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    })
  }
  console.log("Categories created:", categories.length)

  const locations = [
    { name: "Rack A-01", warehouseName: "Stores" },
    { name: "Rack B-02", warehouseName: "Stores" },
    { name: "Bay 1", warehouseName: "Work-in-Progress" },
    { name: "Shelf C-03", warehouseName: "Finished Goods" },
    { name: "Dock 1", warehouseName: "Main Warehouse" },
  ]
  for (const loc of locations) {
    const existing = await prisma.location.findFirst({
      where: { name: loc.name, warehouseName: loc.warehouseName },
    })
    if (!existing) {
      await prisma.location.create({ data: loc })
    }
  }
  console.log("Locations created:", locations.length)

  const rawMat = await prisma.category.findUnique({ where: { name: "Raw Materials" } })
  const finGoods = await prisma.category.findUnique({ where: { name: "Finished Goods" } })

  if (rawMat && finGoods) {
    const products = [
      { sku: "RM-STL-001", name: "Steel Rod 12mm", categoryId: rawMat.id, uom: "Kg", price: 85.5, reorderLevel: 100 },
      { sku: "RM-ALU-002", name: "Aluminum Sheet 3mm", categoryId: rawMat.id, uom: "Kg", price: 210.0, reorderLevel: 50 },
      { sku: "FG-BLT-001", name: "M10 Hex Bolt", categoryId: finGoods.id, uom: "Nos", price: 12.5, reorderLevel: 500 },
      { sku: "FG-NUT-002", name: "M10 Hex Nut", categoryId: finGoods.id, uom: "Nos", price: 8.0, reorderLevel: 500 },
      { sku: "RM-COP-003", name: "Copper Wire 2.5mm", categoryId: rawMat.id, uom: "Mtr", price: 45.0, reorderLevel: 200 },
    ]
    for (const product of products) {
      await prisma.product.upsert({
        where: { sku: product.sku },
        update: {},
        create: product,
      })
    }
    console.log("Products created:", products.length)

    // Seed Initial Stock
    console.log("Seeding initial stock...")
    const warehouse = await prisma.location.findFirst({ where: { warehouseName: "Main Warehouse" } })
    const stores = await prisma.location.findFirst({ where: { warehouseName: "Stores" } })
    const allProducts = await prisma.product.findMany()

    if (warehouse && stores) {
      for (const p of allProducts) {
        // Add some stock to Main Warehouse
        await prisma.stock.upsert({
          where: { productId_locationId: { productId: p.id, locationId: warehouse.id } },
          update: { quantity: 100 },
          create: { productId: p.id, locationId: warehouse.id, quantity: 100 }
        })
        // Add some stock to Stores
        await prisma.stock.upsert({
          where: { productId_locationId: { productId: p.id, locationId: stores.id } },
          update: { quantity: 50 },
          create: { productId: p.id, locationId: stores.id, quantity: 50 }
        })
      }
      console.log("Initial stock seeded.")
    }
  }

  console.log("Database seeded successfully!")
  await prisma.$disconnect()
}

main().catch((e) => {
  console.error("Seed error:", e)
  process.exit(1)
})
