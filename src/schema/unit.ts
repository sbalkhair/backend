import z from "zod";

export const createUnitSchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    abbreviation: z.string({ error: "abbreviation is required" }),
    slug: z.string({ error: "slug is required" }),
  }),
});

export const updateUnitSchema = z.object({
  body: z.object({
    name: z.string({ error: "name is required" }),
    abbreviation: z.string({ error: "abbreviation is required" }),
    slug: z.string({ error: "slug is required" }),
  }),
});

export const getUnitIdSchema = z.object({
  params: z.object({
    id: z.string({ error: "Unit id param is required" }),
  }),
});

export type CreateUnit = z.infer<typeof createUnitSchema>["body"];
export type UpdateUnit = z.infer<typeof updateUnitSchema>["body"];
