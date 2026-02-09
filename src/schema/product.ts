import z from "zod";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    slug: z.string({ error: "slug is required" }),
    alertQty: z.int32({ error: "alert quantity is required" }),
    tax: z.int32().optional(),
    stockQty: z.int32({ error: "stock quantity is required" }),
    cost: z.float32({ error: "cost is required" }),
    price: z.float32({ error: "price is required" }),
    description: z.string().optional(),
    batchNumber: z.string().optional(),
    barCode: z.string().optional(),
    image: z.string().optional(),
    productCode: z.string({ error: "productCode is required" }),
    sku: z.string({ error: "sku is required" }),
    unitId: z.string({ error: "unitId is required" }),
    brandId: z.string({ error: "brandId is required" }),
    categoryId: z.string({ error: "categoryId is required" }),
    supplierId: z.string({ error: "supplierId is required" }),
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    slug: z.string({ error: "slug is required" }),
    alertQty: z.int32({ error: "alert quantity is required" }),
    tax: z.int32().optional(),
    stockQty: z.int32({ error: "stock quantity is required" }),
    cost: z.float32({ error: "cost is required" }),
    price: z.float32({ error: "price is required" }),
    description: z.string().optional(),
    batchNumber: z.string().optional(),
    barCode: z.string().optional(),
    image: z.string().optional(),
    productCode: z.string({ error: "productCode is required" }),
    sku: z.string({ error: "sku is required" }),
    unitId: z.string({ error: "unitId is required" }),
    brandId: z.string({ error: "brandId is required" }),
    categoryId: z.string({ error: "categoryId is required" }),
    supplierId: z.string({ error: "supplierId is required" }),
  }),
});

export const getProductSchema = z.object({
  params: z.object({
    id: z.string({ error: "product id param is required" }),
  }),
});

export type CreateProduct = z.infer<typeof createProductSchema>["body"];
export type UpdateProduct = z.infer<typeof updateProductSchema>["body"];
