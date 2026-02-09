import { Router } from "express";
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "../controllers/product";
import { validation } from "../middlewares/validation";
import { createProductSchema, getProductSchema, updateProductSchema } from "../schema/product";

export const productRouter = Router();

productRouter.get("/products", getProducts);
productRouter.get("/products/:id", validation(getProductSchema), getProduct);
productRouter.post("/products", validation(createProductSchema), createProduct);
productRouter.put("/products/:id", validation(getProductSchema), validation(updateProductSchema), updateProduct);
productRouter.delete("/products/:id", validation(getProductSchema), deleteProduct);
