import type { NextFunction, Request, Response } from "express";
import { SupplierService } from "../services/supplier";

export const createSupplier = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const supplier = await SupplierService.createSupplier(req.body);
    res.status(201).send(supplier);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateSupplier = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const body = req.body;
  try {
    const supplier = await SupplierService.updateSupplier(id.toString(), body);
    res.status(200).send(supplier);
    next();
  } catch (error) {
    next(error);
  }
};

export const getSuppliers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const suppliers = await SupplierService.getSuppliers();
    res.status(200).send(suppliers);
    next();
  } catch (error) {
    next(error);
  }
};

export const getSupplierById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const supplier = await SupplierService.getSupplierById(id.toString());
    res.status(200).send(supplier);
    next();
  } catch (error) {
    next(error);
  }
};

export const deleteSupplierById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const supplier = await SupplierService.deleteSupplier(id.toString());
    res.status(200).send({ message: `success delete ${supplier.name}` });
    next();
  } catch (error) {
    next(error);
  }
};
