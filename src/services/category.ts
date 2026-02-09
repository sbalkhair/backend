import { prisma } from "../lib/db";
import type { CreateCategory, UpdateCategory } from "../schema/category";

export const categoryService = {
  async createCategory(data: CreateCategory) {
    const existsCategory = await prisma.category.findUnique({ where: { slug: data.slug } });
    if (existsCategory) {
      throw Error("category already added");
    }
    return await prisma.category.create({ data });
  },

  async updateCategory(id: string, data: UpdateCategory) {
    const existsCategory = await prisma.category.findUnique({ where: { slug: data.slug } });
    if (!existsCategory) {
      throw Error("category not found");
    }
    return await prisma.category.update({ where: { id }, data });
  },

  async getCategories() {
    return await prisma.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
    });
  },

  async getCategory(id: string) {
    const existsCategory = await prisma.category.findUnique({ where: { id } });
    if (!existsCategory) {
      throw Error("category not found");
    }
    return await prisma.category.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        slug: true,
      },
    });
  },

  async deleteCategory(id: string) {
    const existsCategory = await prisma.category.findUnique({ where: { id } });
    if (!existsCategory) {
      throw Error("category not found");
    }

    return await prisma.category.delete({ where: { id } });
  },
};
