import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader?.split(" ")[1];

  if (!token) {
    return res.status(401).send({ message: "you need to login to your account" });
  }

  jwt.verify(token, process.env.SECURE_KEY as string, (err, user) => {
    if (err) {
      return res.status(403).send({ message: "token not valid try login again" });
    }
    next();
  });
};
