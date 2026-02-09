import { prisma } from "../lib/db";
import type { CreateProduct, UpdateProduct } from "../schema/product";
export const ProductService = {
  async createProduct(data: CreateProduct) {
    const existsProduct = await prisma.product.findUnique({ where: { slug: data.slug } });

    if (existsProduct) {
      throw Error("Product already added");
    }

    checkExistsIDs(data);

    return await prisma.product.create({ data });
  },

  async updateProduct(id: string, data: UpdateProduct) {
    const existsProduct = await prisma.product.findUnique({ where: { id } });

    if (!existsProduct) {
      throw Error("product not found");
    }

    checkExistsIDs(data);

    return await prisma.product.update({ where: { id }, data });
  },

  async getProducts() {
    return await prisma.product.findMany({
      select: {
        id: true,
        name: true,
        sku: true,
        slug: true,
        productCode: true,
        category: { select: { id: true, name: true } },
        brand: { select: { id: true, name: true } },
        supplier: { select: { id: true, name: true } },
        unit: { select: { id: true, name: true } },
      },
    });
  },

  async getProduct(id: string) {
    const existsProduct = await prisma.product.findUnique({ where: { id } });
    if (!existsProduct) {
      throw Error("product not found");
    }
    return await prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        sku: true,
        slug: true,
        productCode: true,
        category: { select: { id: true, name: true } },
        brand: { select: { id: true, name: true } },
        supplier: { select: { id: true, name: true } },
        unit: { select: { id: true, name: true } },
      },
    });
  },

  async deleteProduct(id: string) {
    const existsProduct = await prisma.product.findUnique({ where: { id } });
    if (!existsProduct) {
      throw Error("product not found");
    }

    return await prisma.product.delete({ where: { id } });
  },
};

const checkExistsIDs = async (data: CreateProduct) => {
  const existsSupplier = await prisma.supplier.findUnique({ where: { id: data.supplierId } });
  const existsBrand = await prisma.brand.findUnique({ where: { id: data.brandId } });
  const existsUnit = await prisma.unit.findUnique({ where: { id: data.unitId } });
  const existsCategory = await prisma.category.findUnique({ where: { id: data.categoryId } });

  if (!existsBrand) {
    throw Error("Brand id not found");
  }

  if (!existsSupplier) {
    throw Error("Supplier id not found");
  }

  if (!existsUnit) {
    throw Error("Unit id not found");
  }

  if (!existsCategory) {
    throw Error("Category id not found");
  }
};
