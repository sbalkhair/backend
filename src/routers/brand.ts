import { Router } from "express";
import { createBrand, deleteBrand, getBrand, getBrands, updateBrand } from "../controllers/brand";
import { validation } from "../middlewares/validation";
import { createBrandSchema, getBrandIdSchema, updateBrandSchema } from "../schema/brand";

export const brandRouter = Router();

brandRouter.get("/brands", getBrands);
brandRouter.get("/brands/:id", validation(getBrandIdSchema), getBrand);
brandRouter.post("/brands", validation(createBrandSchema), createBrand);
brandRouter.put("/brands/:id", validation(getBrandIdSchema), validation(updateBrandSchema), updateBrand);
brandRouter.delete("/brands/:id", validation(getBrandIdSchema), deleteBrand);
