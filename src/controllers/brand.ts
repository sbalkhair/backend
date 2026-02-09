import type { NextFunction, Request, Response } from "express";
import { BrandService } from "../services/brand";

export const createBrand = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const Brand = await BrandService.createBrand(req.body);
    res.status(200).send(Brand);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateBrand = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const Brand = await BrandService.updateBrand(id.toString(), data);
    res.status(200).send(Brand);
    next();
  } catch (error) {
    next(error);
  }
};

export const getBrand = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const Brand = await BrandService.getBrand(id.toString());
    res.status(200).send(Brand);
    next();
  } catch (error) {
    next(error);
  }
};

export const getBrands = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const brands = await BrandService.getBrands();
    res.status(200).send(brands);
    next();
  } catch (error) {
    next(error);
  }
};

export const deleteBrand = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const Brand = await BrandService.deleteBrand(id.toString());
    res.status(200).send({ message: `Success delete ${Brand.name}` });
    next();
  } catch (error) {
    next(error);
  }
};
