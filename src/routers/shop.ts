import { Router } from "express";
import {
  addAttendantToShop,
  createShop,
  DeleteShopsById,
  getAttendantsInShop,
  getShops,
  getShopsById,
  removeAttendantFromShop,
  updateShopsById,
} from "../controllers/shop";
import { validation } from "../middlewares/validation";
import { createShopSchema, getAttendedSchemaById, getShopSchemaById, updateShopSchema } from "../schema/shop";

export const shopRouter = Router();

shopRouter.get("/shops", getShops);
shopRouter.post("/shops", validation(createShopSchema), createShop);
shopRouter.get("/shops/:id", validation(getShopSchemaById), getShopsById);
shopRouter.get("/shop-attendants/:id", validation(getShopSchemaById), getAttendantsInShop);
shopRouter.put("/shops/:id", validation(getShopSchemaById), validation(updateShopSchema), updateShopsById);
shopRouter.put("/shop-add-attended/:id/:userId", validation(getAttendedSchemaById), addAttendantToShop);
shopRouter.put("/shop-remove-attended/:id/:userId", validation(getAttendedSchemaById), removeAttendantFromShop);
shopRouter.delete("/shops/:id", validation(getShopSchemaById), DeleteShopsById);
