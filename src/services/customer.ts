import { prisma } from "../lib/db";
import type { CreateCustomer } from "../schema/customer";

export const CustomerService = {
  async createCustomer(data: CreateCustomer) {
    const customerExists = await prisma.customer.findUnique({ where: { phone: data.phone } });
    if (customerExists) {
      throw Error("Customer is Already Created");
    }

    return await prisma.customer.create({ data });
  },

  async updateCustomer(id: string, data: CreateCustomer) {
    const customerExists = await prisma.customer.findUnique({ where: { id } });
    if (!customerExists) {
      throw Error("Customer is not found");
    }
    return await prisma.customer.update({ where: { id }, data });
  },

  async getCustomers() {
    return await prisma.customer.findMany({ orderBy: { createdAt: "desc" } });
  },

  async getCustomerById(id: string) {
    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) {
      throw Error("Customer nof found");
    }
    return customer;
  },

  async deleteCustomerById(id: string) {
    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) {
      throw Error("Customer nof found");
    }
    return await prisma.customer.delete({ where: { id } });
  },
};
