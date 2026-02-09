import { prisma } from "../lib/db";
import type { CreateBrand, UpdateBrand } from "../schema/brand";

export const BrandService = {
  async createBrand(data: CreateBrand) {
    const existsBrand = await prisma.brand.findUnique({ where: { slug: data.slug } });
    if (existsBrand) {
      throw Error("Brand already added");
    }
    return await prisma.brand.create({ data });
  },

  async updateBrand(id: string, data: UpdateBrand) {
    const existsBrand = await prisma.brand.findUnique({ where: { id } });
    if (!existsBrand) {
      throw Error("Brand not found");
    }
    return await prisma.brand.update({ where: { id }, data });
  },

  async getBrands() {
    return await prisma.brand.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
    });
  },

  async getBrand(id: string) {
    const existsBrand = await prisma.brand.findUnique({ where: { id } });
    if (!existsBrand) {
      throw Error("Brand not found");
    }
    return await prisma.brand.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        slug: true,
      },
    });
  },

  async deleteBrand(id: string) {
    const existsBrand = await prisma.brand.findUnique({ where: { id } });
    if (!existsBrand) {
      throw Error("Brand not found");
    }

    return await prisma.brand.delete({ where: { id } });
  },
};
