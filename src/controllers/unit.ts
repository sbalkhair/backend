import type { NextFunction, Request, Response } from "express";
import { UnitService } from "../services/unit";

export const createUnit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const Unit = await UnitService.createUnit(req.body);
    res.status(200).send(Unit);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateUnit = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const Unit = await UnitService.updateUnit(id.toString(), data);
    res.status(200).send(Unit);
    next();
  } catch (error) {
    next(error);
  }
};

export const getUnit = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const Unit = await UnitService.getUnit(id.toString());
    res.status(200).send(Unit);
    next();
  } catch (error) {
    next(error);
  }
};

export const getUnits = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const units = await UnitService.getUnits();
    res.status(200).send(units);
    next();
  } catch (error) {
    next(error);
  }
};

export const deleteUnit = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const Unit = await UnitService.deleteUnit(id.toString());
    res.status(200).send({ message: `Success delete ${Unit.name}` });
    next();
  } catch (error) {
    next(error);
  }
};
