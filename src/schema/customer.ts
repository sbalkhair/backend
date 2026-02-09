import z from "zod";
import { CustomerType, Gender } from "../generated/prisma/enums";

export const createCustomerSchema = z.object({
  body: z.object({
    firstName: z.string({ error: "first name is required" }),
    lastName: z.string({ error: "last name is required" }),
    country: z.string({ error: "country is required" }),
    location: z.string({ error: "location is required" }),
    maxCreditDay: z.int32({ error: "max credit day required" }).positive({ error: "max credit day must be positive" }),
    phone: z
      .string({ error: "phone required" })
      .min(10, { error: "phone must be 10 digits" })
      .max(10, { error: "phone must be 10 digits" }),
    maxCreditLimit: z
      .float32({ error: "max credit limit required" })
      .positive({ error: "max credit limit must be positive" }),

    gender: z.enum(Gender, { error: "gender expect MALE or FEMALE" }),
    customerType: z.enum(CustomerType, { error: "customer type expect RETAIL or WHOLESALE or DISTRIBUTOR or OTHER" }),
    taxPin: z.string().optional(),
    dateOfBirth: z.date().optional(),
    email: z.email({ error: "email not valid" }).optional(),
    nationalId: z.string().optional(),
  }),
});
export const updateCustomerSchema = z.object({
  body: z.object({
    firstName: z.string({ error: "first name is required" }),
    lastName: z.string({ error: "last name is required" }),
    country: z.string({ error: "country is required" }),
    location: z.string({ error: "location is required" }),
    maxCreditDay: z.int32({ error: "max credit day required" }).positive({ error: "max credit day must be positive" }),
    phone: z
      .string({ error: "phone required" })
      .min(10, { error: "phone must be 10 digits" })
      .max(10, { error: "phone must be 10 digits" }),
    maxCreditLimit: z
      .float32({ error: "max credit limit required" })
      .positive({ error: "max credit limit must be positive" }),

    gender: z.enum(Gender, { error: "gender expect MALE or FEMALE" }),
    customerType: z.enum(CustomerType, { error: "customer type expect RETAIL or WHOLESALE or DISTRIBUTOR or OTHER" }),
    taxPin: z.string().optional(),
    dateOfBirth: z.date().optional(),
    email: z.email({ error: "email not valid" }).optional(),
    nationalId: z.string().optional(),
  }),
});

export const getCustomerIdSchema = z.object({
  params: z.object({
    id: z.string({ error: "customer is is required" }),
  }),
});

export type CreateCustomer = z.infer<typeof createCustomerSchema>["body"];
export type UpdateCustomer = z.infer<typeof updateCustomerSchema>["body"];
