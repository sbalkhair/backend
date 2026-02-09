import { Router } from "express";
import { createUnit, deleteUnit, getUnit, getUnits, updateUnit } from "../controllers/unit";
import { validation } from "../middlewares/validation";
import { createUnitSchema, getUnitIdSchema, updateUnitSchema } from "../schema/unit";

export const unitRouter = Router();

unitRouter.get("/units", getUnits);
unitRouter.get("/units/:id", validation(getUnitIdSchema), getUnit);
unitRouter.post("/units", validation(createUnitSchema), createUnit);
unitRouter.put("/units/:id", validation(getUnitIdSchema), validation(updateUnitSchema), updateUnit);
unitRouter.delete("/units/:id", validation(getUnitIdSchema), deleteUnit);
