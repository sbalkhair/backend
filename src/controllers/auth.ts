import type { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/auth";

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  try {
    const { accessToken, refreshToken } = await AuthService.login(email, password);
    res.status(200).send({ accessToken });
    next();
  } catch (error) {
    next(error);
  }
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
  const data = req.body;
  try {
    const user = await AuthService.register(data);
    res.status(200).send(user);
    next();
  } catch (error) {
    next(error);
  }
};
