import type { NextFunction, Request, Response } from "express";
import { ShopService } from "../services/shop";

export const createShop = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const shop = await ShopService.createShop(req.body);
    res.status(201).send(shop);
    next();
  } catch (error) {
    next(error);
  }
};

export const addAttendantToShop = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id, userId } = req.params;
    const shop = await ShopService.addAttendantToShop(id.toString(), userId.toString());
    res.status(200).send(shop);
    next();
  } catch (error) {
    next(error);
  }
};

export const removeAttendantFromShop = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id, userId } = req.params;
    const shop = await ShopService.removeAttendantFromShop(id.toString(), userId.toString());
    res.status(200).send(shop);
    next();
  } catch (error) {
    next(error);
  }
};

export const getAttendantsInShop = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const attendants = await ShopService.getAttendantsInShop(id.toString());
    res.status(200).send(attendants);
    next();
  } catch (error) {
    next(error);
  }
};
export const getShops = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const shops = await ShopService.getShops();
    res.status(200).send(shops);
    next();
  } catch (error) {
    next(error);
  }
};
export const getShopsById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const shop = await ShopService.getShopById(id.toString());
    res.status(200).send(shop);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateShopsById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const shop = await ShopService.updateShopById(id.toString(), data);
    res.status(200).send(shop);
    next();
  } catch (error) {
    next(error);
  }
};

export const DeleteShopsById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const shop = await ShopService.deleteShopById(id.toString());
    res.status(200).send({ message: `success delete shop ${shop.name}` });
    next();
  } catch (error) {
    next(error);
  }
};
