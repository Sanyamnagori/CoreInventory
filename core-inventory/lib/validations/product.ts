import { z } from "zod"

export const ProductSchema = z.object({
  sku: z.string().min(3, "Item Code must be at least 3 characters"),
  name: z.string().min(3, "Item Name must be at least 3 characters"),
  shortName: z.string().optional(),
  categoryId: z.string().min(1, "Item Group is required"),
  hsnSac: z.string().optional(),
  uom: z.string().min(1, "UOM is required"),
  price: z.coerce.number().min(0),
  reorderLevel: z.coerce.number().min(0),
  maintainStock: z.boolean().default(true),
  isFixedAsset: z.boolean().default(false),
  status: z.enum(["ENABLED", "DISABLED"]).default("ENABLED"),
  initialStock: z.coerce.number().optional(),
  initialLocationId: z.string().optional(),
})

export type ProductFormValues = z.infer<typeof ProductSchema>
