import z from "zod";

export const createShopSchema = z.object({
  body: z.object({
    name: z.string({ error: "shop name is required" }),
    slug: z.string({ error: "slug is required" }),
    location: z.string({ error: "location is required" }),
    adminId: z.string({ error: "adminId is required" }),
  }),
});

export const getShopSchemaById = z.object({
  params: z.object({
    id: z.string({ error: "Params id is required" }),
  }),
});

export const getAttendedSchemaById = z.object({
  params: z.object({
    id: z.string({ error: "Params id is required" }),
    userId: z.string({ error: "Params user id is required" }),
  }),
});

export const updateShopSchema = z.object({
  body: z.object({
    name: z.string({ error: "shop name is required" }),
    slug: z.string({ error: "slug is required" }),
    location: z.string({ error: "location is required" }),
    adminId: z.string({ error: "adminId is required" }),
  }),
});

export type CreateShop = z.infer<typeof createShopSchema>["body"];
export type updateShop = z.infer<typeof updateShopSchema>["body"];
