import z from "zod";
import { SupplierType } from "../generated/prisma/enums";

export const createSupplierSchema = z.object({
  body: z.object({
    supplierType: z.enum(SupplierType),
    name: z.string({ error: "name is required" }),
    contactPerson: z.string({ error: "contact person is required" }),
    phone: z.string({ error: "phone is required" }),
    location: z.string({ error: "location is required" }),
    country: z.string({ error: "country is required" }),
    email: z.email({ error: "email not valid" }).optional(),
    website: z.url({ error: "website not valid url" }).optional(),
    taxPin: z.string().optional(),
    bankAccountNumber: z.string().optional(),
    bankName: z.string().optional(),
    paymentTerms: z.string().optional(),
    logo: z.string().optional(),
    notes: z.string().optional(),
    rating: z.float32().optional(),
  }),
});

export const updateSupplierSchema = z.object({
  body: z.object({
    supplierType: z.enum(SupplierType, {
      error: "SupplierType must be MANUFACTURER or DISTRIBUTOR or WHOLESALER or. RETAILER or OTHER",
    }),
    name: z.string({ error: "name is required" }),
    contactPerson: z.string({ error: "contact person is required" }),
    phone: z.string({ error: "phone is required" }),
    location: z.string({ error: "location is required" }),
    country: z.string({ error: "country is required" }),
    email: z.email({ error: "email not valid" }).optional(),
    website: z.url({ error: "website not valid url" }).optional(),
    taxPin: z.string().optional(),
    bankAccountNumber: z.string().optional(),
    bankName: z.string().optional(),
    paymentTerms: z.string().optional(),
    logo: z.string().optional(),
    notes: z.string().optional(),
    rating: z.float32().optional(),
  }),
});

export const getSupplierByIdSchema = z.object({
  params: z.object({
    id: z.string({ error: "supplier id  params is required" }),
  }),
});

export type CreateSupplier = z.infer<typeof createSupplierSchema>["body"];
export type UpdateSupplier = z.infer<typeof updateSupplierSchema>["body"];
