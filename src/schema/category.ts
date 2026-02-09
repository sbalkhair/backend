import z from "zod";

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    slug: z.string({ error: "slug is required" }),
  }),
});

export const updateCategorySchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    slug: z.string({ error: "slug is required" }),
  }),
});

export const getCategoryIdSchema = z.object({
  params: z.object({
    id: z.string({ error: "category id param is required" }),
  }),
});

export type CreateCategory = z.infer<typeof createCategorySchema>["body"];
export type UpdateCategory = z.infer<typeof updateCategorySchema>["body"];
