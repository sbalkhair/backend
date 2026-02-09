import z from "zod";
import { Gender, Role } from "../generated/prisma/enums";

export const createUserSchema = z.object({
  body: z.object({
    email: z.email({ error: "email is required" }),
    password: z.string({ error: "password is required" }).min(8, { error: "password must be 8 characters or more" }),
    firstName: z.string({ error: "first name is required" }),
    lastName: z.string({ error: "last name is required" }),
    phone: z
      .string({ error: "phone is required" })
      .startsWith("05", { error: "phone must start 05" })
      .min(10, { error: "phone must be 10 digits" })
      .max(10, { error: "phone must be 10 digits" }),
    dateOfBirth: z.coerce.date().optional(),
    gender: z.enum(Gender, { error: "Gender expect MALE or FEMALE" }),
    role: z.enum(Role, { error: "Role expect ADMIN or ATTENDANT" }).optional(),
    image: z.string().optional(),
  }),
});

export const updateUserSchema = z.object({
  body: z.object({
    firstName: z.string({ error: "first name is required" }),
    lastName: z.string({ error: "last name is required" }),
    phone: z
      .string({ error: "phone is required" })
      .startsWith("05", { error: "phone must start 05" })
      .min(10, { error: "phone must be 10 digits" })
      .max(10, { error: "phone must be 10 digits" }),
    dateOfBirth: z.coerce.date().optional(),
    gender: z.enum(Gender, { error: "Gender expect MALE or FEMALE" }),
    role: z.enum(Role, { error: "Role expect ADMIN or ATTENDANT" }).optional(),
    image: z.string().optional(),
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    password: z.string({ error: "password is required" }).min(8, { error: "password must be at least 8 characters" }),
  }),
});
export const getUserSchemaById = z.object({
  params: z.object({
    id: z.cuid({ error: "Invalid user id" }),
  }),
});

export const getUsersSchema = z.object({
  query: z.object({
    page: z.coerce.number({ error: "page not number" }).int().positive(),
    limit: z.coerce.number({ error: "limit not number" }).int().positive(),
  }),
});

export type CreateUser = z.infer<typeof createUserSchema>["body"];
export type UpdateUser = z.infer<typeof updateUserSchema>["body"];
