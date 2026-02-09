import { prisma } from "../lib/db";
import type { CreateShop, updateShop } from "../schema/shop";

export const ShopService = {
  async createShop(data: CreateShop) {
    const isExists = await prisma.shop.findUnique({ where: { slug: data.slug } });
    if (isExists) {
      throw Error("Shop is already Exists");
    }

    const isExistsAdmin = await prisma.user.findUnique({ where: { id: data.adminId } });
    if (!isExistsAdmin) {
      throw Error("Admin id not found");
    }

    return await prisma.shop.create({ data });
  },

  async addAttendantToShop(id: string, userId: string) {
    const shop = await prisma.shop.findUnique({ where: { id } });
    if (!shop) {
      throw Error("Shop not found");
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw Error("User Not found");
    }

    !shop.attendantIds.includes(userId) && shop.attendantIds.push(userId);

    const shopData = { ...shop };
    return prisma.shop.update({ where: { id }, data: shopData });
  },
  async removeAttendantFromShop(id: string, userId: string) {
    const shop = await prisma.shop.findUnique({ where: { id } });
    if (!shop) {
      throw Error("Shop not found");
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw Error("User Not found");
    }
    const shopData = { ...shop, attendantIds: shop.attendantIds.filter((id) => !id.includes(userId)) };
    return prisma.shop.update({ where: { id }, data: shopData });
  },

  async getShops() {
    return await prisma.shop.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        slug: true,
        adminId: true,
        admin: { select: { firstName: true, lastName: true, email: true, phone: true } },
        attendantIds: true,
      },
    });
  },

  async getAttendantsInShop(id: string) {
    const shop = await prisma.shop.findUnique({ where: { id } });

    if (!shop) {
      throw Error("Shop not found");
    }

    return await prisma.user.findMany({
      where: { id: { in: shop.attendantIds } },
      select: { id: true, firstName: true, lastName: true, phone: true, email: true, image: true },
    });
  },

  async getShopById(id: string) {
    const shop = await prisma.shop.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        slug: true,
        adminId: true,
        admin: { select: { firstName: true, lastName: true, email: true, phone: true } },
        attendantIds: true,
      },
    });

    if (!shop) {
      throw Error("Shop not found");
    }
    return shop;
  },

  async updateShopById(id: string, data: updateShop) {
    const isExists = await prisma.shop.findUnique({ where: { id } });
    if (!isExists) {
      throw Error("Shop not found");
    }
    return await prisma.shop.update({ where: { id }, data });
  },

  async deleteShopById(id: string) {
    const isExists = await prisma.shop.findUnique({ where: { id } });
    if (!isExists) {
      throw Error("Shop not found");
    }
    return await prisma.shop.delete({ where: { id } });
  },
};
