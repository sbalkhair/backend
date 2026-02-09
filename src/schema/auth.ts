import z from "zod";

export const loginSchema = z.object({
  body: z.object({
    email: z.email({ error: "enter valid email" }),
    password: z.string({ error: "password is required" }),
  }),
});
