import type { NextFunction, Request, Response } from "express";
import { userService } from "../services/user";

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).send(user);
    next();
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.getUsers();
    res.status(200).send(users);
    next();
  } catch (error) {
    next(error);
  }
};

export const getUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const user = await userService.getUser(id.toString());
    res.status(200).send(user);
    next();
  } catch (error) {
    next(error);
  }
};

export const getAttendants = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.getAttendants();
    res.status(200).send(users);
    next();
  } catch (error) {
    next(error);
  }
};

export const updateUserById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const data = req.body;
    const user = await userService.updateUserById(id.toString(), data);
    res.status(200).send(user);
    next();
  } catch (error) {
    next(error);
  }
};

export const changeUserPasswordById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;

  try {
    const user = await userService.changeUserPassword(id.toString(), req.body.password);
    res.status(200).send(user);
    next();
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const user = await userService.deleteUser(id.toString());
    res.status(200).send({ message: `Success Delete User who email ${user.email}` });
    next;
  } catch (error) {
    next(error);
  }
};
