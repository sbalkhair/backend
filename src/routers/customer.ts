import { Router } from "express";
import {
  createCustomer,
  deleteCustomerById,
  getCustomerById,
  getCustomers,
  updateCustomer,
} from "../controllers/customer";
import { validation } from "../middlewares/validation";
import { createCustomerSchema, getCustomerIdSchema, updateCustomerSchema } from "../schema/customer";

export const customerRouter = Router();

customerRouter.get("/customers", getCustomers);
customerRouter.get("/customers/:id", validation(getCustomerIdSchema), getCustomerById);
customerRouter.post("/customers", validation(createCustomerSchema), createCustomer);
customerRouter.put("/customers/:id", validation(getCustomerIdSchema), validation(updateCustomerSchema), updateCustomer);

customerRouter.delete("/customers/:id", validation(getCustomerIdSchema), deleteCustomerById);
