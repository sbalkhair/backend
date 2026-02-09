import { Router } from "express";
import {
  createSupplier,
  deleteSupplierById,
  getSupplierById,
  getSuppliers,
  updateSupplier,
} from "../controllers/supplier";
import { validation } from "../middlewares/validation";
import { createSupplierSchema, getSupplierByIdSchema, updateSupplierSchema } from "../schema/supplier";

export const supplierRouter = Router();

supplierRouter.get("/suppliers", getSuppliers);
supplierRouter.post("/suppliers", validation(createSupplierSchema), createSupplier);
supplierRouter.get("/suppliers/:id", validation(getSupplierByIdSchema), getSupplierById);
supplierRouter.delete("/suppliers/:id", validation(getSupplierByIdSchema), deleteSupplierById);
supplierRouter.put(
  "/suppliers/:id",
  validation(getSupplierByIdSchema),
  validation(updateSupplierSchema),
  updateSupplier,
);
