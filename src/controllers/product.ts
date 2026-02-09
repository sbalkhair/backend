import type { NextFunction, Request, Response } from "express";
import { ProductService } from "../services/product";

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await ProductService.createProduct(req.body);
    res.status(200).send(product);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const product = await ProductService.updateProduct(id.toString(), data);
    res.status(200).send(product);
    next();
  } catch (error) {
    next(error);
  }
};

export const getProduct = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const product = await ProductService.getProduct(id.toString());
    res.status(200).send(product);
    next();
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await ProductService.getProducts();
    res.status(200).send(products);
    next();
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const product = await ProductService.deleteProduct(id.toString());
    res.status(200).send({ message: `Success delete ${product.name}` });
    next();
  } catch (error) {
    next(error);
  }
};
