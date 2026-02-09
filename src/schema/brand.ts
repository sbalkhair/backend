import z from "zod";

export const createBrandSchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    slug: z.string({ error: "slug is required" }),
  }),
});

export const updateBrandSchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    slug: z.string({ error: "slug is required" }),
  }),
});

export const getBrandIdSchema = z.object({
  params: z.object({
    id: z.string({ error: "brand id param is required" }),
  }),
});

export type CreateBrand = z.infer<typeof createBrandSchema>["body"];
export type UpdateBrand = z.infer<typeof updateBrandSchema>["body"];
