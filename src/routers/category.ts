import { Router } from "express";

import { createCategory, deleteCategory, getCategories, getCategory, updateCategory } from "../controllers/category";
import { authenticateToken } from "../middlewares/authenticate-token";
import { validation } from "../middlewares/validation";
import { createCategorySchema, getCategoryIdSchema, updateCategorySchema } from "../schema/category";

export const categoryRouter = Router();

categoryRouter.get("/categories", authenticateToken, getCategories);
categoryRouter.get("/categories/:id", validation(getCategoryIdSchema), getCategory);
categoryRouter.post("/categories", validation(createCategorySchema), createCategory);
categoryRouter.put(
  "/categories/:id",
  validation(getCategoryIdSchema),
  validation(updateCategorySchema),
  updateCategory,
);
categoryRouter.delete("/categories/:id", validation(getCategoryIdSchema), deleteCategory);
