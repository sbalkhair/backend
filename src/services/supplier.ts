import { prisma } from "../lib/db";
import type { CreateSupplier, UpdateSupplier } from "../schema/supplier";

export const SupplierService = {
  async createSupplier(data: CreateSupplier) {
    const existsSupplier = await prisma.supplier.findUnique({ where: { phone: data.phone } });
    if (existsSupplier) {
      throw Error(`Already created supplier by ${data.phone}`);
    }

    return await prisma.supplier.create({ data });
  },

  async getSuppliers() {
    return await prisma.supplier.findMany();
  },
  async getSupplierById(id: string) {
    const supplier = await prisma.supplier.findUnique({ where: { id } });
    if (!supplier) {
      throw Error("supplier not found");
    }

    return supplier;
  },

  async updateSupplier(id: string, data: UpdateSupplier) {
    const supplier = await prisma.supplier.findUnique({ where: { id } });
    if (!supplier) {
      throw Error("supplier not found");
    }

    return await prisma.supplier.update({ where: { id }, data });
  },

  async deleteSupplier(id: string) {
    const supplier = await prisma.supplier.findUnique({ where: { id } });
    if (!supplier) {
      throw Error("supplier not found");
    }

    return await prisma.supplier.delete({ where: { id } });
  },
};
