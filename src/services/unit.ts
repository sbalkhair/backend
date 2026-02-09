import { prisma } from "../lib/db";
import type { CreateUnit, UpdateUnit } from "../schema/unit";

export const UnitService = {
  async createUnit(data: CreateUnit) {
    const existsUnit = await prisma.unit.findUnique({ where: { slug: data.slug } });
    if (existsUnit) {
      throw Error("Unit already added");
    }
    return await prisma.unit.create({ data });
  },

  async updateUnit(id: string, data: UpdateUnit) {
    const existsUnit = await prisma.unit.findUnique({ where: { id } });
    if (!existsUnit) {
      throw Error("Unit not found");
    }
    return await prisma.unit.update({ where: { id }, data });
  },

  async getUnits() {
    return await prisma.unit.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        abbreviation: true,
      },
    });
  },

  async getUnit(id: string) {
    const existsUnit = await prisma.unit.findUnique({ where: { id } });
    if (!existsUnit) {
      throw Error("Unit not found");
    }
    return await prisma.unit.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        slug: true,
        abbreviation: true,
      },
    });
  },

  async deleteUnit(id: string) {
    const existsUnit = await prisma.unit.findUnique({ where: { id } });
    if (!existsUnit) {
      throw Error("Unit not found");
    }

    return await prisma.unit.delete({ where: { id } });
  },
};
