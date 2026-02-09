import type { NextFunction, Request, Response } from "express";
import { categoryService } from "../services/category";

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = await categoryService.createCategory(req.body);
    res.status(200).send(category);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const category = await categoryService.updateCategory(id.toString(), data);
    res.status(200).send(category);
    next();
  } catch (error) {
    next(error);
  }
};

export const getCategory = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const category = await categoryService.getCategory(id.toString());
    res.status(200).send(category);
    next();
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await categoryService.getCategories();
    res.status(200).send(categories);
    next();
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const Category = await categoryService.deleteCategory(id.toString());
    res.status(200).send({ message: `Success delete ${Category.name}` });
    next();
  } catch (error) {
    next(error);
  }
};
