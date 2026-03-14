const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient({
  datasourceUrl: "postgresql://postgres:12345678@localhost:5432/Inventory?schema=public",
})

async function main() {
  console.log("Testing connection...")
  const count = await prisma.user.count()
  console.log("User count:", count)
  await prisma.$disconnect()
  console.log("OK!")
}

main().catch((e) => {
  console.error("ERROR:", e.message)
  process.exit(1)
})
