import { z } from "zod"

export const ReceiptSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  toLocationId: z.string().min(1, "Destination warehouse is required"),
  quantity: z.coerce.number().min(0.01, "Quantity must be greater than 0"),
})

export type ReceiptFormValues = z.infer<typeof ReceiptSchema>

export const DeliverySchema = z.object({
  productId: z.string().min(1, "Product is required"),
  fromLocationId: z.string().min(1, "Source warehouse is required"),
  quantity: z.coerce.number().min(0.01, "Quantity must be greater than 0"),
})

export type DeliveryFormValues = z.infer<typeof DeliverySchema>

export const TransferSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  fromLocationId: z.string().min(1, "Source warehouse is required"),
  toLocationId: z.string().min(1, "Destination warehouse is required"),
  quantity: z.coerce.number().min(0.01, "Quantity must be greater than 0"),
}).refine(data => data.fromLocationId !== data.toLocationId, {
  message: "Source and destination cannot be the same",
  path: ["toLocationId"]
})

export type TransferFormValues = z.infer<typeof TransferSchema>

export const AdjustmentSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  locationId: z.string().min(1, "Warehouse is required"),
  quantity: z.coerce.number().min(0, "Counted quantity cannot be negative"),
})

export type AdjustmentFormValues = z.infer<typeof AdjustmentSchema>
