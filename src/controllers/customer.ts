import type { NextFunction, Request, Response } from "express";
import { CustomerService } from "../services/customer";

export const createCustomer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const customer = await CustomerService.createCustomer(req.body);
    res.status(200).send(customer);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateCustomer = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const customer = await CustomerService.updateCustomer(id.toString(), data);
    res.status(200).send(customer);
    next();
  } catch (error) {
    next(error);
  }
};

export const getCustomers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const customers = await CustomerService.getCustomers();
    res.status(200).send(customers);
    next();
  } catch (error) {
    next(error);
  }
};

export const getCustomerById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const customer = await CustomerService.getCustomerById(id.toString());
    res.status(200).send(customer);
    next();
  } catch (error) {
    next(error);
  }
};

export const deleteCustomerById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const customer = await CustomerService.deleteCustomerById(id.toString());
    res.status(200).send({ message: `success delete customer ${customer.firstName} ${customer.lastName}` });
    next();
  } catch (error) {
    next(error);
  }
};
