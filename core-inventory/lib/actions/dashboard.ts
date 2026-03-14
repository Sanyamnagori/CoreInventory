"use server"

import prisma from "@/lib/prisma"

export async function getDashboardStats() {
  try {
    const now = new Date()

    // Retrieve all receipts and deliveries
    const activeDocs = await prisma.document.findMany({
      where: {
        type: { in: ['RECEIPT', 'DELIVERY'] }
      }
    })

    const receipts = activeDocs.filter((d: any) => d.type === 'RECEIPT')
    const deliveries = activeDocs.filter((d: any) => d.type === 'DELIVERY')

    // Helper to calculate metrics based on the wireframe logic
    const calculateMetrics = (docs: any[]) => {
      let late = 0
      let waiting = 0
      let operations = 0

      docs.forEach(doc => {
        if (doc.status === 'WAITING') waiting++
        
        if (doc.scheduledDate) {
          if (doc.scheduledDate < now) late++
          else operations++
        } else {
          // If no scheduled date, count as operation
          operations++
        }
      })

      return {
        total: docs.length,
        late,
        waiting,
        operations
      }
    }

    // Fetch Warehouse Stock Distribution
    const warehouses = await prisma.warehouse.findMany({
      include: {
        locations: {
          select: {
            stock: true
          }
        }
      }
    })

    const chartData = warehouses.map(w => ({
      name: w.name,
      value: w.locations.reduce((acc: number, loc: any) => {
        const locationTotal = loc.stock.reduce((sum: number, s: any) => sum + s.quantity, 0)
        return acc + locationTotal
      }, 0)
    }))

    return {
      receiptMetrics: calculateMetrics(receipts),
      deliveryMetrics: calculateMetrics(deliveries),
      chartData
    }

  } catch (error) {
    console.error("Dashboard stats error:", error)
    return {
      receiptMetrics: { total: 0, late: 0, waiting: 0, operations: 0 },
      deliveryMetrics: { total: 0, late: 0, waiting: 0, operations: 0 },
      chartData: []
    }
  }
}

export async function getLocations() {
  try {
    return await prisma.location.findMany({
      orderBy: {
        warehouseName: "asc",
      },
    })
  } catch (error) {
    console.error("Get locations error:", error)
    return []
  }
}
